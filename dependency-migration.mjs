import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { spawnSync } from "node:child_process";
import { createRequire } from "node:module";
import { pathToFileURL } from "node:url";
import {
  EXACT_VERSION, HOST, fileIfPresent, globalVirtualStore, inside, inspectHost, liveDependencyInventory, readJson,
} from "./dependency-inventory.mjs";
import { npmLockConfiguration, projectLockDocument, verifyImportedLock, workspaceOverrides } from "./dependency-lock.mjs";

const WORKSPACE = "pnpm-workspace.yaml";
const PNPM_LOCK = "pnpm-lock.yaml";
const NPM_LOCK = "package-lock.json";
const MANIFEST = "package.json";
const INSTALL_HOOKS = ["preinstall", "install", "postinstall", "prepublish", "preprepare", "prepare", "postprepare"];

function run(program, args, { cwd, timeout = 30_000, env } = {}) {
  const result = spawnSync(program, args, { cwd, env, timeout, encoding: "utf8", maxBuffer: 32 * 1024 * 1024 });
  if (result.error || result.status !== 0) {
    const detail = result.error?.message || (result.stderr || result.stdout).trim().split("\n").slice(-4).join("\n");
    throw new Error(`${program} ${args[0]} failed: ${detail || result.signal || result.status}`);
  }
  return result.stdout.trim();
}

const EXCHANGE = String.raw`
import ctypes, os, sys
libc = ctypes.CDLL(None, use_errno=True)
if sys.platform == "darwin":
    exchange, cwd, swap = libc.renameatx_np, -2, 2
elif sys.platform.startswith("linux"):
    exchange, cwd, swap = libc.renameat2, -100, 2
else:
    raise RuntimeError("Atomic directory exchange is unavailable")
exchange.argtypes = [ctypes.c_int, ctypes.c_char_p, ctypes.c_int, ctypes.c_char_p, ctypes.c_uint]
if exchange(cwd, os.fsencode(sys.argv[1]), cwd, os.fsencode(sys.argv[2]), swap):
    code = ctypes.get_errno()
    raise OSError(code, os.strerror(code))
`;

function exchangeDirectories(first, second) {
  run("python3", ["-c", EXCHANGE, first, second], { timeout: 10_000 });
}

function assertIdle(owner) {
  const root = owner.checkout;
  const runtime = owner.runtimePath;
  const paths = [root];
  if (runtime && runtime !== root && fileIfPresent(runtime) && fs.realpathSync(runtime) === root) paths.push(runtime);
  const entries = run("ps", ["-axo", "pid=,ppid=,command="]).split("\n").flatMap((line) => {
    const match = line.match(/^\s*(\d+)\s+(\d+)\s+(.*)$/);
    return match ? [{ pid: Number(match[1]), ppid: Number(match[2]), command: match[3] }] : [];
  });
  const ancestors = new Set([process.pid]);
  for (let current = process.pid; current > 1;) {
    current = entries.find(({ pid }) => pid === current)?.ppid;
    if (current) ancestors.add(current);
  }
  const busy = new Set(entries
    .filter(({ pid, command }) => !ancestors.has(pid) && paths.some((directory) =>
      command.split(directory).slice(1).some((suffix) => /^(?:$|[\s/'"])/.test(suffix))))
    .map(({ pid }) => pid));
  let pid;
  const open = run("lsof", ["-nP", "-a", "-u", String(os.userInfo().uid), "-Fpn"]);
  for (const line of open.split("\n")) {
    if (line.startsWith("p")) pid = Number(line.slice(1));
    if (!line.startsWith("n") || !pid || pid === process.pid) continue;
    const file = line.slice(1);
    if (paths.some((directory) => file === directory || inside(directory, file))) busy.add(pid);
  }
  if (busy.size) throw new Error(`Checkout is in use by PID(s) ${[...busy].sort((a, b) => a - b).join(", ")}`);
}

function regularFile(file) {
  if (!fileIfPresent(file)?.isFile()) throw new Error(`Expected a regular file: ${file}`);
  return fs.readFileSync(file);
}

function installedTree(root) {
  const tree = path.join(root, "node_modules");
  const stat = fileIfPresent(tree);
  if (!stat?.isDirectory()) throw new Error("Expected an existing regular node_modules directory");
  return { path: tree, dev: stat.dev, ino: stat.ino, mtime: stat.mtimeMs, ctime: stat.ctimeMs };
}

function sameDirectory(file, original) {
  const current = fileIfPresent(file);
  return current?.isDirectory() && current.dev === original.dev && current.ino === original.ino;
}

function assertUnchanged(root, snapshot) {
  const { manifest, npmLock, tree } = snapshot;
  const now = installedTree(root);
  if (!regularFile(path.join(root, MANIFEST)).equals(manifest)
      || !regularFile(path.join(root, NPM_LOCK)).equals(npmLock)
      || ["dev", "ino", "mtime", "ctime"].some((field) => now[field] !== tree[field])
      || fileIfPresent(path.join(root, PNPM_LOCK)) || fileIfPresent(path.join(root, WORKSPACE))) {
    throw new Error("Checkout dependencies changed during staging; retry from the latest owner state");
  }
}

const CHECK_RUNTIME = `
  import { createRequire } from "node:module";
  import { realpathSync } from "node:fs";
  import path from "node:path";
  await import("total-recall-brain/src/core/ensure-dependencies.mjs");
  const host = realpathSync(path.join(process.cwd(), "node_modules", "total-recall-brain"));
  const load = createRequire(path.join(host, "package.json"));
  const database = new (load("better-sqlite3"))(":memory:");
  try {
    if (database.prepare("SELECT 1").pluck().get() !== 1) throw new Error("SQLite probe failed");
    if (!load("bcrypt").compareSync("probe", load("bcrypt").hashSync("probe", 4))) throw new Error("bcrypt probe failed");
  } finally {
    database.close();
  }
`;

function verifyRuntime(root, store, expected, version) {
  const actual = inspectHost(root, store);
  if (actual.layout !== "shared-store" || !actual.symlink || actual.realpath !== expected || actual.version !== version) {
    throw new Error(`Frozen install did not resolve the approved ${HOST}@${version} target (got ${actual.realpath ?? actual.layout})`);
  }
  const env = { ...process.env };
  delete env.NODE_PATH;
  delete env.NODE_OPTIONS;
  run(process.execPath, ["--input-type=module", "-e", CHECK_RUNTIME], { cwd: root, env });
  const cli = path.join(root, "node_modules", ".bin", "total-recall");
  const output = run(cli, ["--version"], { cwd: root, env });
  if (output !== `total-recall v${version}`) throw new Error(`Unexpected shared CLI version: ${output}`);
  return actual;
}

function verifyWorkspaceScope(root) {
  // The staged standalone project must inherit the same workspace boundaries
  // as the checkout. Replacing a member would bypass its workspace lock.
  for (let parent = path.dirname(root);;) {
    if (fileIfPresent(path.join(parent, WORKSPACE))) throw new Error(`Owner is inside a pnpm workspace: ${parent}`);
    const parentManifest = path.join(parent, MANIFEST);
    if (fileIfPresent(parentManifest) && readJson(parentManifest).workspaces) {
      throw new Error(`Owner is inside an npm workspace: ${parent}`);
    }
    if (parent === path.dirname(parent)) break;
    parent = path.dirname(parent);
  }
}

export async function migrateDependency(owner, { apply, quiesced, sharedHost }) {
  const root = owner.checkout;
  const version = owner.exactVersion;
  if (!root || !version || owner.status !== "current" || !/^[a-z][a-z0-9-]{1,63}$/.test(owner.id)) {
    throw new Error("An installed owner with matching exact declared and installed host versions is required");
  }
  if (!apply) return { status: "preview", owner, changes: [MANIFEST, WORKSPACE, PNPM_LOCK, "node_modules"] };
  if (!quiesced) throw new Error("Apply requires --quiesced after stopping checkout users and installers");
  if (!sharedHost || !path.isAbsolute(sharedHost)) throw new Error("Apply requires --shared-host with the proven absolute package realpath");
  verifyWorkspaceScope(root);
  const store = globalVirtualStore(path.dirname(root));
  const expected = fs.realpathSync(sharedHost);
  if (expected !== sharedHost || !inside(store, expected)) throw new Error(`Approved host must be a canonical package directory under ${store}`);
  const approved = readJson(path.join(expected, MANIFEST));
  if (approved.name !== HOST || approved.version !== version) throw new Error(`Approved shared package must be ${HOST}@${version}`);
  const yaml = createRequire(path.join(expected, MANIFEST))("yaml");

  const manifestFile = path.join(root, MANIFEST);
  const manifest = regularFile(manifestFile);
  const pkg = JSON.parse(manifest);
  if (owner.installed.realpath === expected && pkg.packageManager?.startsWith("pnpm@")) {
    const config = yaml.parse(regularFile(path.join(root, WORKSPACE)).toString());
    if (config?.nodeLinker !== "isolated" || config?.virtualStoreType !== "global" || config?.packageImportMethod !== "hardlink"
        || !EXACT_VERSION.test(pkg.packageManager.slice("pnpm@".length)) || !fileIfPresent(path.join(root, PNPM_LOCK))?.isFile()) {
      throw new Error("Shared host is linked but checkout settings do not persist the shared layout");
    }
    verifyRuntime(root, store, expected, version);
    return { status: "already-shared", owner, sharedHost: expected };
  }
  if (owner.installed.layout !== "checkout-copy" || owner.installed.symlink
      || (pkg.packageManager && !pkg.packageManager.startsWith("npm@"))
      || pkg.workspaces || INSTALL_HOOKS.some((hook) => pkg.scripts?.[hook])) {
    throw new Error("Migration requires a standalone npm checkout with a regular host tree and no root install hooks");
  }
  for (const file of [WORKSPACE, PNPM_LOCK, "npm-shrinkwrap.json", "yarn.lock", ".npmrc", ".pnpmfile.cjs", "pnpmfile.cjs"]) {
    if (fileIfPresent(path.join(root, file))) throw new Error(`Migration would conflict with existing ${file}`);
  }
  const npmLock = regularFile(path.join(root, NPM_LOCK));
  const lock = JSON.parse(npmLock);
  const builds = npmLockConfiguration(pkg, lock);
  const overrides = workspaceOverrides(pkg.overrides);
  const snapshot = { manifest, npmLock, tree: installedTree(root) };
  if (snapshot.tree.dev !== fs.statSync(expected).dev) throw new Error("Checkout and shared store must be on the same filesystem");
  if (lock.packages[`node_modules/${HOST}`]?.version !== version) throw new Error("Host pin disagrees with the npm lockfile");

  const pnpm = run("pnpm", ["--version"], { cwd: path.dirname(root) });
  if (!EXACT_VERSION.test(pnpm)) throw new Error("An exact pnpm executable version is required");
  const { acquireBrainUpdateLock, brainUpdateLockPath } = await import(
    pathToFileURL(path.join(expected, "src/core/brain-updates.mjs")).href
  );
  const updateLock = brainUpdateLockPath(root);
  const lockFd = acquireBrainUpdateLock(updateLock, { waitMs: 0 });
  const sharedLock = brainUpdateLockPath(path.join(store, HOST, version));
  let sharedLockFd;
  let stage;
  let retain = false;
  try {
    sharedLockFd = acquireBrainUpdateLock(sharedLock, { waitMs: 0 });
    const inventory = liveDependencyInventory();
    const sameOwner = inventory.owners.some((entry) => entry.checkout === root && entry.id === owner.id);
    if (!sameOwner) throw new Error("The selected checkout is no longer an unambiguous installed plugin owner");
    const sharedTargets = inventory.groups.find((group) => group.version === version)?.targets ?? [];
    if (sharedTargets.some(({ realpath }) => inside(store, realpath) && realpath !== expected)) {
      throw new Error("An installed owner already uses a different shared target for this version");
    }
    assertIdle(owner);
    assertUnchanged(root, snapshot);
    stage = fs.mkdtempSync(path.join(path.dirname(root), `.tr-dependency-rollback-${owner.id}-`));
    const fileMode = fs.statSync(manifestFile).mode & 0o777;
    const originalManifest = path.join(stage, "package.json.before");
    fs.writeFileSync(originalManifest, manifest, { mode: fileMode });
    fs.writeFileSync(path.join(stage, NPM_LOCK), npmLock);
    const indent = /\n([ \t]+)"/.exec(manifest.toString())?.[1] ?? "  ";
    const candidate = JSON.stringify({ ...pkg, packageManager: `pnpm@${pnpm}` }, null, indent) + "\n";
    fs.writeFileSync(path.join(stage, MANIFEST), candidate, { mode: fileMode });
    const allowBuilds = builds.length ? `\nallowBuilds:\n${builds.map((name) => `  ${JSON.stringify(name)}: true`).join("\n")}` : "";
    const configuredOverrides = Object.entries(overrides).map(([name, spec]) => `  ${JSON.stringify(name)}: ${JSON.stringify(spec)}`);
    const overrideConfig = configuredOverrides.length ? `\noverrides:\n${configuredOverrides.join("\n")}` : "";
    fs.writeFileSync(path.join(stage, WORKSPACE), `nodeLinker: isolated\nvirtualStoreType: global\npackageImportMethod: hardlink${allowBuilds}${overrideConfig}\n`);
    run("pnpm", ["import"], { cwd: stage, timeout: 180_000 });
    const stagedLock = path.join(stage, PNPM_LOCK);
    const frozen = regularFile(stagedLock);
    const documents = yaml.parseAllDocuments(frozen.toString()).map((document) => {
      if (document.errors.length) throw document.errors[0];
      return document.toJS();
    });
    const verifiedLockResolutions = verifyImportedLock(lock, projectLockDocument(documents));
    run("pnpm", ["install", "--frozen-lockfile", "--prod=false"], { cwd: stage, timeout: 300_000 });
    if (!regularFile(stagedLock).equals(frozen)) throw new Error("Frozen install changed the staged lockfile");
    verifyRuntime(stage, store, expected, version);
    assertIdle(owner);
    assertUnchanged(root, snapshot);

    const written = [];
    const stagedTree = path.join(stage, "node_modules");
    try {
      for (const file of [PNPM_LOCK, WORKSPACE]) {
        const dest = path.join(root, file);
        fs.linkSync(path.join(stage, file), dest);
        written.push(dest);
      }
      fs.renameSync(path.join(stage, MANIFEST), manifestFile);
      written.push(manifestFile);
      exchangeDirectories(stagedTree, snapshot.tree.path);
      const installed = verifyRuntime(root, store, expected, version);
      retain = true;
      return { status: "migrated", id: owner.id, checkout: root, sharedHost: installed.realpath, version,
        packageManager: `pnpm@${pnpm}`, verifiedLockResolutions, rollback: stage };
    } catch (error) {
      try {
        // The native call can succeed even if its process dies before reporting
        // success. Inspect the original inode before cleaning any staged tree.
        if (sameDirectory(stagedTree, snapshot.tree)) exchangeDirectories(stagedTree, snapshot.tree.path);
        if (!sameDirectory(snapshot.tree.path, snapshot.tree)) throw new Error("Original dependency tree could not be confirmed");
        for (const dest of written.reverse()) {
          if (dest === manifestFile) fs.renameSync(originalManifest, manifestFile);
          else fs.unlinkSync(dest);
        }
      } catch (restoreError) {
        retain = true;
        throw new Error(`${error.message}. Automatic restore failed: ${restoreError.message}. Recovery files retained at ${stage}`);
      }
      throw error;
    }
  } finally {
    try {
      if (stage && !retain && !sameDirectory(path.join(stage, "node_modules"), snapshot.tree)) {
        fs.rmSync(stage, { recursive: true, force: true });
      }
    } finally {
      try {
        if (sharedLockFd !== undefined) {
          fs.closeSync(sharedLockFd);
          fs.unlinkSync(sharedLock);
        }
      } finally {
        fs.closeSync(lockFd);
        fs.unlinkSync(updateLock);
      }
    }
  }
}
