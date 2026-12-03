import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import test from "node:test";
import { dependencyInventory, HOST } from "../dependency-inventory.mjs";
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
  assert.deepEqual(fs.readdirSync(checkout), before);
});
