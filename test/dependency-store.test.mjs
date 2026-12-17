import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { spawnSync } from "node:child_process";
import { fileURLToPath, pathToFileURL } from "node:url";
import test from "node:test";
import { dependencyInventory, globalVirtualStore, nativeOwnerInventory, HOST } from "../dependency-inventory.mjs";
import { npmLockConfiguration, projectLockDocument, verifyImportedLock, workspaceOverrides } from "../dependency-lock.mjs";
import { migrateDependency } from "../dependency-migration.mjs";

const hostVersion = "3.52.19";

function writeJson(file, value) {
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, JSON.stringify(value));
}

function fixtures(t) {
  const temp = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "plugin-dependencies-test-")));
  t.after(() => fs.rmSync(temp, { recursive: true, force: true }));
  const store = path.join(temp, "store", "links");
  function host(directory, version) {
    writeJson(path.join(directory, "package.json"), { name: HOST, version });
  }
  function repo(folder, id, version = hostVersion, installedVersion = version) {
    const root = path.join(temp, folder);
    fs.mkdirSync(path.join(root, ".git"), { recursive: true });
    writeJson(path.join(root, "plugin.json"), { id });
    writeJson(path.join(root, "package.json"), { devDependencies: { [HOST]: version } });
    if (installedVersion) host(path.join(root, "node_modules", HOST), installedVersion);
    return root;
  }
  function project(root) {
    return { path: root, kind: "project", exists: true };
  }
  return { temp, store, host, repo, project };
}

test("inventory uses installed provenance, registered owners and canonical paths", (t) => {
  const { temp, store, repo, project } = fixtures(t);
  const linked = repo("owner-linked", "linked");
  const other = repo("registered-other", "linked");
  const alias = path.join(temp, "linked-runtime");
  fs.symlinkSync(linked, alias);
  const bundled = repo("bundled-owner", "bundled");
  const worktree = repo("disposable-worktree", "bundled");
  fs.rmdirSync(path.join(worktree, ".git"));
  fs.writeFileSync(path.join(worktree, ".git"), "gitdir: /elsewhere");
  const ambiguous = [repo("first", "ambiguous"), repo("second", "ambiguous")];
  const report = dependencyInventory([
    { id: "linked", linked: true, dir: alias, source: { kind: "link", ref: linked } },
    { id: "bundled", source: { kind: "bundled", ref: "bundled" } },
    { id: "ambiguous", source: { kind: "git", ref: "https://example.com/owner.git" } },
    { id: "unowned" },
  ], [other, bundled, worktree, ...ambiguous].map(project), store);
  assert.equal(report.checkoutCount, 2);
  assert.equal(report.owners[0].checkout, linked);
  assert.equal(report.owners[1].checkout, bundled);
  assert.deepEqual(report.owners[2].candidates, ambiguous);
  assert.equal(report.owners[3].status, "no-owner-checkout");
  assert.equal(report.groups[0].duplicated, true);
  assert.equal(report.groups[0].targets.length, 2);
});

test("inventory separates shared realpaths from copies, version drift and missing packages", (t) => {
  const { store, host, repo, project } = fixtures(t);
  const shared = path.join(store, "approved", "node_modules", HOST);
  host(shared, hostVersion);
  function linkedRepo(id) {
    const root = repo(id, id, hostVersion, null);
    fs.mkdirSync(path.join(root, "node_modules"));
    fs.symlinkSync(shared, path.join(root, "node_modules", HOST));
    return root;
  }
  const roots = [linkedRepo("first"), linkedRepo("second"), repo("copy", "copy"),
    repo("drift", "drift", hostVersion, "3.52.16"), repo("missing", "missing", hostVersion, null),
    repo("range", "range", "^3.52.19", hostVersion)];
  const report = dependencyInventory(roots.map((root) => ({ id: path.basename(root) })), roots.map(project), store);
  assert.deepEqual(report.owners.map(({ status }) => status), ["current", "current", "current", "version-drift", "missing", "not-exact"]);
  assert.deepEqual(report.owners.map(({ installed }) => installed.layout), ["shared-store", "shared-store", "checkout-copy", "checkout-copy", "missing", "checkout-copy"]);
  const group = report.groups.find(({ version }) => version === hostVersion);
  assert.equal(group.duplicated, true);
  assert.deepEqual(group.targets.find(({ realpath }) => realpath === shared), { realpath: shared, shared: true, checkouts: roots.slice(0, 2) });
});

test("configured external pnpm store is explicitly selected; mismatched stores fail closed", t => {
  const {temp} = fixtures(t);
  const configured = path.join(temp,"external");
  fs.mkdirSync(configured);
  const versioned = path.join(configured,"v11");
  const read = args => {
    assert.deepEqual(args,["update","--dependency-storage","--json"]);
    return {configured:true,pnpm:configured};
  };
  const execute = (program,args) => {
    assert.equal(program,"pnpm");
    assert.deepEqual(args,["--store-dir",configured,"store","path"]);
    return versioned+"\n";
  };
  assert.equal(globalVirtualStore(temp,{read,execute}),path.join(versioned,"links"));
  assert.throws(()=>globalVirtualStore(temp,{read,execute:()=>"/unapproved/v11"}),/outside configured/);
  assert.throws(()=>globalVirtualStore(temp,{read:()=>({configured:true,pnpm:"relative"}),execute}),/Invalid configured/);
});

test("native inventory uses host provenance and skips expensive hashes and brain counts", t => {
  const {temp} = fixtures(t);
  const root = path.join(temp,"host");
  writeJson(path.join(root,"package.json"),{name:HOST,version:hostVersion,type:"module"});
  const core=path.join(root,"src","core");
  fs.mkdirSync(core,{recursive:true});
  fs.writeFileSync(path.join(core,"plugin-store.mjs"),'export function listInstalledPlugins(cwd, options) { if (options.includeCurrentHash !== false) throw Error("hash requested"); return [{id:"fixture",dir:cwd}]; }');
  fs.writeFileSync(path.join(core,"brain-registry.mjs"),'export function readRegisteredProjects() { return [{path:'+JSON.stringify(temp)+'}]; }');
  const result=nativeOwnerInventory(root);
  assert.equal(result.installed[0].id,"fixture");
  assert.equal(result.projects[0].kind,"project");
  assert.equal(result.projects[0].exists,true);
  assert.throws(()=>nativeOwnerInventory("relative"),/Verified Total Recall/);
});

function locks() {
  function npmArtifact(name, version, rest = {}) {
    return { version, integrity: `sha512-${name}-${version}`, resolved: `https://registry.npmjs.org/${name}/-/${name}-${version}.tgz`, ...rest };
  }
  const manifest = { devDependencies: { [HOST]: hostVersion }, dependencies: { "display-name": "npm:renderer@1.0.0" } };
  const npm = { lockfileVersion: 3, packages: {
    "": manifest,
    [`node_modules/${HOST}`]: npmArtifact(HOST, hostVersion, { dependencies: { "host-lib": "1.0.0" } }),
    "node_modules/host-lib": npmArtifact("host-lib", "1.0.0", { peerDependencies: { "display-name": "*" }, hasInstallScript: true }),
    "node_modules/display-name": npmArtifact("renderer", "1.0.0", { name: "renderer" }),
  } };
  const pnpm = {
    lockfileVersion: "9.0",
    importers: { ".": {
      dependencies: { "display-name": { specifier: "npm:renderer@1.0.0", version: "renderer@1.0.0" } },
      devDependencies: { [HOST]: { specifier: hostVersion, version: hostVersion } },
    } },
    packages: {
      [`${HOST}@${hostVersion}`]: { resolution: { integrity: `sha512-${HOST}-${hostVersion}` } },
      "host-lib@1.0.0": { resolution: { integrity: "sha512-host-lib-1.0.0" } },
      "renderer@1.0.0": { resolution: { integrity: "sha512-renderer-1.0.0" } },
    },
    snapshots: {
      [`${HOST}@${hostVersion}`]: { dependencies: { "host-lib": "1.0.0(display-name@renderer@1.0.0)" } },
      "host-lib@1.0.0(display-name@renderer@1.0.0)": { dependencies: { "display-name": "renderer@1.0.0" } },
      "renderer@1.0.0": {},
    },
  };
  return { manifest, npm, pnpm };
}

test("lock verification follows aliases and peers across different layouts", () => {
  const { manifest, npm, pnpm } = locks();
  assert.deepEqual(npmLockConfiguration(manifest, npm), ["host-lib"]);
  assert.equal(verifyImportedLock(npm, pnpm), 3);
  assert.deepEqual(workspaceOverrides({ "@ssss/cli": "npm:@gregiteen/ssss-cli@0.14.8" }),
    { "@ssss/cli": "npm:@gregiteen/ssss-cli@0.14.8" });
  assert.throws(() => workspaceOverrides({ host: { child: "1.0.0" } }), /Cannot safely translate/);
});

test("lock verification selects the dependency graph after pnpm's package-manager document", () => {
  const { pnpm } = locks();
  const tools = { importers: { ".": { packageManagerDependencies: { pnpm: { specifier: "12.4.1" } } } } };
  assert.equal(projectLockDocument([tools, pnpm]), pnpm);
  assert.throws(() => projectLockDocument([tools]), /Expected one project/);
});

test("lock verification rejects changes to pins, transitive integrity and peer placement", () => {
  const { manifest, npm, pnpm } = locks();
  assert.throws(() => npmLockConfiguration({ ...manifest, devDependencies: { [HOST]: "3.52.20" } }, npm), /disagree/);
  const changed = structuredClone(pnpm);
  changed.packages["host-lib@1.0.0"].resolution.integrity = "sha512-changed";
  assert.throws(() => verifyImportedLock(npm, changed), /Lock resolution changed.*host-lib/);
  delete pnpm.snapshots["host-lib@1.0.0(display-name@renderer@1.0.0)"].dependencies["display-name"];
  assert.throws(() => verifyImportedLock(npm, pnpm), /peer changed.*display-name/);
});

test("migration preview is read-only and apply requires confirmed quiescence", async (t) => {
  const { repo, project, store } = fixtures(t);
  const checkout = repo("first", "first");
  const [owner] = dependencyInventory([{ id: "first" }], [project(checkout)], store).owners;
  const before = fs.readdirSync(checkout);
  const result = await migrateDependency(owner, {});
  assert.equal(result.status, "preview");
  assert.deepEqual(fs.readdirSync(checkout), before);
  await assert.rejects(migrateDependency(owner, { apply: true }), /requires --quiesced/);
  await assert.rejects(migrateDependency(owner, { apply: true, provisionFirst: true }), /requires --quiesced/);
  await assert.rejects(migrateDependency(owner, { apply: true, quiesced: true }), /requires --shared-host/);
  await assert.rejects(migrateDependency(owner, { provisionFirst: true, sharedHost: "/store/host" }), /Choose one/);
  assert.deepEqual(fs.readdirSync(checkout), before);
});

// Run with TR_DEPENDENCY_FIXTURE_ROOT pointing to the parent of the Maps and
// Translator owner checkouts. The source manifests and locks are read only.
const fixtureRoot = process.env.TR_DEPENDENCY_FIXTURE_ROOT;

test("first provision, compatible migration and scoped finalization through Total Recall", {
  skip: !fixtureRoot && "requires the real Maps and Translator fixture locks",
  timeout: 900_000,
}, async (t) => {
  const { temp } = fixtures(t);
  const agent = path.join(temp, "agent");
  const plugins = path.join(agent, "skills", "total-recall", "plugins");
  const store = path.join(temp, "isolated-store");
  const env = { ...process.env, AGENT_DIR: agent, TR_RUNTIME_PLUGINS_DIR: plugins, XDG_CONFIG_HOME: path.join(temp, "config"), pnpm_config_store_dir: store };
  fs.mkdirSync(plugins, { recursive: true });
  fs.symlinkSync(fileURLToPath(new URL("..", import.meta.url)), path.join(plugins, "plugin-manager"));

  function command(program, args, cwd = temp) {
    const result = spawnSync(program, args, { cwd, env, encoding: "utf8", timeout: 600_000, maxBuffer: 8 * 1024 * 1024 });
    assert.ifError(result.error);
    return result;
  }

  function succeeds(program, args, cwd) {
    const result = command(program, args, cwd);
    assert.equal(result.status, 0, `${result.stdout}\n${result.stderr}`);
    return result.stdout.trim();
  }

  function projection(id, source = path.join(fixtureRoot, `tr-plugin-${id}`)) {
    const root = path.join(temp, id);
    fs.mkdirSync(path.join(root, ".git"), { recursive: true });
    for (const file of ["package.json", "package-lock.json"]) fs.copyFileSync(path.join(source, file), path.join(root, file));
    writeJson(path.join(root, "plugin.json"), { id, name: id, version: "1.0.0", description: "Dependency migration fixture" });
    succeeds("npm", ["ci", "--prefer-offline", "--ignore-scripts", "--no-audit", "--no-fund"], root);
    fs.symlinkSync(root, path.join(plugins, id));
    return root;
  }

  function args(operation, id, ...flags) {
    return ["plugin-manager", operation, "--plugin", id, "--checkout", path.join(temp, id), ...flags, "--json"];
  }

  function rejected(operation, id, pattern, ...flags) {
    const result = command("total-recall", args(operation, id, ...flags));
    assert.notEqual(result.status, 0, result.stdout);
    assert.match(result.stdout + result.stderr, pattern);
  }

  function migrate(id, ...flags) {
    return JSON.parse(succeeds("total-recall", args("dependency-migrate", id, ...apply, ...flags)));
  }

  const apply = ["--apply", "--quiesced"];
  const first = projection("maps");
  const second = projection("translator");
  const oldTree = fs.statSync(path.join(first, "node_modules")).ino;
  const oldManifest = fs.readFileSync(path.join(first, "package.json"));
  const oldLock = fs.readFileSync(path.join(first, "package-lock.json"));
  const version = JSON.parse(oldManifest).devDependencies[HOST];
  const physicalStore = succeeds("pnpm", ["store", "path"]);
  assert.equal(fs.existsSync(path.join(physicalStore, "links")), false);

  const core = await import(pathToFileURL(path.join(first, "node_modules", HOST, "src/core/brain-updates.mjs")).href);
  const lock = core.brainUpdateLockPath(path.join(physicalStore, "links", HOST, version));
  const fd = core.acquireBrainUpdateLock(lock, { waitMs: 0 });
  try {
    rejected("dependency-migrate", "maps", /Another update.*still holds/, ...apply, "--provision-first");
  } finally {
    fs.closeSync(fd);
    fs.unlinkSync(lock);
  }
  assert.equal(fs.statSync(path.join(first, "node_modules")).ino, oldTree);
  assert.deepEqual(fs.readFileSync(path.join(first, "package.json")), oldManifest);

  const seeded = migrate("maps", "--provision-first");
  assert.equal(seeded.status, "migrated");
  assert.equal(seeded.version, version);
  assert.ok(seeded.verifiedLockResolutions > 0);
  assert.ok(seeded.sharedHost.startsWith(path.join(physicalStore, "links") + path.sep));
  assert.equal(fs.realpathSync(path.join(first, "node_modules", HOST)), seeded.sharedHost);
  assert.equal(fs.statSync(path.join(seeded.rollback, "node_modules")).ino, oldTree);
  assert.deepEqual(fs.readFileSync(path.join(seeded.rollback, "package.json.before")), oldManifest);
  assert.deepEqual(fs.readFileSync(path.join(first, "package-lock.json")), oldLock);
  const registrations = path.join(physicalStore, "projects");
  assert.deepEqual(fs.readdirSync(registrations).map((entry) => fs.realpathSync(path.join(registrations, entry))), [first]);
  assert.ok(physicalStore.startsWith(store + path.sep));
  succeeds("pnpm", ["store", "prune"]);
  assert.equal(fs.realpathSync(path.join(first, "node_modules", HOST)), seeded.sharedHost);
  rejected("dependency-migrate", "translator", /already uses a shared target/, ...apply, "--provision-first");

  const reused = migrate("translator", "--shared-host", seeded.sharedHost);
  assert.equal(reused.sharedHost, seeded.sharedHost);
  assert.equal(fs.realpathSync(path.join(second, "node_modules", HOST)), seeded.sharedHost);
  assert.equal(migrate("translator", "--shared-host", seeded.sharedHost).status, "already-shared");
  succeeds("pnpm", ["install", "--frozen-lockfile", "--prod=false", "--offline"], first);
  assert.equal(fs.realpathSync(path.join(first, "node_modules", HOST)), seeded.sharedHost);

  rejected("dependency-finalize", "maps", /requires --apply/, "--rollback", seeded.rollback);
  rejected("dependency-finalize", "maps", /same-parent rollback/, ...apply, "--rollback", reused.rollback);
  const impostor = path.join(temp, ".tr-dependency-rollback-maps-unrecorded");
  fs.mkdirSync(impostor);
  fs.copyFileSync(path.join(seeded.rollback, "migration.json"), path.join(impostor, "migration.json"));
  rejected("dependency-finalize", "maps", /Rollback does not match/, ...apply, "--rollback", impostor);

  const activeHost = path.join(first, "node_modules", HOST);
  const originalLink = fs.readlinkSync(activeHost);
  const alternate = path.join(physicalStore, "links", "alternate", "node_modules", HOST);
  writeJson(path.join(alternate, "package.json"), { name: HOST, version });
  fs.unlinkSync(activeHost);
  fs.symlinkSync(alternate, activeHost);
  rejected("dependency-finalize", "maps", /Rollback does not match/, ...apply, "--rollback", seeded.rollback);
  fs.unlinkSync(activeHost);
  fs.symlinkSync(originalLink, activeHost);
  const activeLock = path.join(first, "pnpm-lock.yaml");
  const originalLock = fs.readFileSync(activeLock);
  fs.unlinkSync(activeLock);
  fs.writeFileSync(activeLock, Buffer.concat([originalLock, Buffer.from("\n# changed\n")]));
  rejected("dependency-finalize", "maps", /graph or workspace settings changed/, ...apply, "--rollback", seeded.rollback);
  fs.writeFileSync(activeLock, originalLock);

  const final = JSON.parse(succeeds("total-recall", args("dependency-finalize", "maps", ...apply, "--rollback", seeded.rollback)));
  assert.equal(final.status, "finalized");
  assert.equal(fs.existsSync(seeded.rollback), false);
  assert.equal(fs.realpathSync(activeHost), seeded.sharedHost);
  assert.equal(fs.existsSync(reused.rollback), true);
  assert.equal(fs.existsSync(impostor), true);
});
