import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { spawnSync } from 'node:child_process';

// Run explicitly against the matching Core revision. An optional Project Manager
// source override tests the owner; by default bootstrap from the bundled defaults.
// Isolated registry, no real GitHub, no globally installed fixture.
const core = process.env.TR_CREATOR_CORE_ROOT;
const pm = process.env.TR_CREATOR_PM_ROOT;
test('managed creator provisions actual owner contracts in an isolated local repository', {
  skip: !core ? 'requires explicit Core source root' : false,
}, async t => {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'tr-managed-creator-'));
  t.after(() => fs.rmSync(tmp, { recursive: true, force: true }));
  let runtimeRoot = core;
  if (process.env.TR_CREATOR_PACKED === '1') {
    assert.equal(pm, undefined, 'packed verification must not override a bundled owner');
    const metadata = JSON.parse(fs.readFileSync(path.join(core, 'package.json'), 'utf8'));
    const packed = spawnSync('npm', ['pack', '--ignore-scripts', '--pack-destination', tmp], {
      cwd: core, encoding: 'utf8', timeout: 60000,
    });
    assert.equal(packed.status, 0, packed.error?.message || packed.stderr);
    const archive = path.join(tmp, metadata.name + '-' + metadata.version + '.tgz');
    assert.ok(fs.existsSync(archive), 'expected package archive not created');
    const extract = spawnSync('tar', ['-xzf', archive, '-C', tmp], { encoding: 'utf8', timeout: 30000 });
    assert.equal(extract.status, 0, extract.error?.message || extract.stderr);
    runtimeRoot = path.join(tmp, 'package');
    if (process.env.TR_CREATOR_FRESH_DEPS === '1') {
      // A clean runtime-only install of the packed payload, with its own
      // exact-version native script approvals. Never modify the live tree.
      // npm pack does not ship package-lock.json. Use the exact release
      // checkout lock for reproducible acceptance rather than re-resolving
      // omitted development dependencies against registry metadata.
      const lock = path.join(core, 'package-lock.json');
      assert.ok(fs.existsSync(lock), 'Core release lockfile required');
      fs.copyFileSync(lock, path.join(runtimeRoot, 'package-lock.json'));
      const install = spawnSync('npm', ['ci', '--omit=dev', '--omit=optional', '--prefer-offline', '--no-audit', '--no-fund', '--workspaces=false'], {
        cwd: runtimeRoot, encoding: 'utf8', timeout: 180000,
      });
      assert.equal(install.status, 0, install.error?.message || install.stderr || install.stdout);
      assert.equal(fs.lstatSync(path.join(runtimeRoot, 'node_modules')).isSymbolicLink(), false);
      const { createRequire } = await import('node:module');
      const require = createRequire(path.join(runtimeRoot, 'package.json'));
      const Database = require('better-sqlite3');
      const db = new Database(':memory:');
      try { assert.equal(db.prepare('SELECT 1 AS ready').get().ready, 1); } finally { db.close(); }
      const bcrypt = require('bcrypt');
      assert.equal(bcrypt.compareSync('fixture', bcrypt.hashSync('fixture', 4)), true);
      console.log('Fresh runtime dependencies: SQLite and bcrypt native bindings verified.');
    } else {
      // Verify shipped payload with existing dependencies, not a fresh install.
      fs.symlinkSync(path.join(core, 'node_modules'), path.join(runtimeRoot, 'node_modules'), 'dir');
    }
  }
  const agent = path.join(tmp, 'agent');
  const brain = path.join(agent, 'skills', 'total-recall');
  const pluginDir = path.join(brain, 'plugins');
  fs.mkdirSync(pluginDir, { recursive: true });
  // Dependency provisioning can modify a plugin installation. Copy the public
  // runtime into this disposable brain instead of linking an owner or scaffold.
  if (pm) {
  const source = fs.realpathSync(pm);
  const destination = path.join(pluginDir, 'project-manager');
  fs.mkdirSync(destination);
  for (const entry of fs.readdirSync(source, { withFileTypes: true })) {
    if (entry.isFile() && (/\.mjs$/.test(entry.name) || ['plugin.json', 'package.json', 'package-lock.json', 'README.md', 'DESIGN.md', 'LICENSE'].includes(entry.name))) {
      fs.copyFileSync(path.join(source, entry.name), path.join(destination, entry.name));
    } else if (entry.isDirectory() && ['skills', 'ui'].includes(entry.name)) {
      fs.cpSync(path.join(source, entry.name), path.join(destination, entry.name), { recursive: true });
    }
  }
  } else {
    assert.deepEqual(fs.readdirSync(pluginDir), []);
  }
  const previous = Object.fromEntries(['AGENT_DIR', '_TR_TEST_AGENT_DIR', 'TR_PACKAGE_ROOT'].map(k => [k, process.env[k]]));
  process.env.AGENT_DIR = agent;
  process.env._TR_TEST_AGENT_DIR = agent;
  t.after(() => {
    for (const [k, v] of Object.entries(previous)) if (v === undefined) delete process.env[k]; else process.env[k] = v;
  });
  const load = rel => import(pathToFileURL(path.join(runtimeRoot, rel)).href);
  const { createPlugin } = await load('src/cli/plugin/create.mjs');
  const { readRegisteredProjects } = await load('src/core/brain-registry.mjs');
  const { inspectRequiredPlugins } = await load('src/core/required-plugins.mjs');
  const repo = path.join(tmp, 'tr-plugin-creator-fixture');
  await createPlugin(['creator-fixture', '--repo-dir', repo, '--managed-lifecycle', '--no-install']);
  for (const id of ['project-manager', 'plugin-manager', 'code-quality', 'ssss', 'auth']) {
    const installed = path.join(pluginDir, id);
    assert.equal(fs.lstatSync(installed).isSymbolicLink(), false);
    assert.equal(JSON.parse(fs.readFileSync(path.join(installed, 'plugin.json'), 'utf8')).id, id);
  }
  assert.equal(fs.existsSync(path.join(repo, '.agent/skills/total-recall/plugins')), false);
  const record = readRegisteredProjects(brain).find(row => row.path === repo);
  assert.ok(record?.project_id);
  assert.equal(inspectRequiredPlugins(record.brainDir, { sharedBrainDir: brain }).status, 'ready');
  const suite = path.join(repo, 'docs/projects/in-progress/CREATOR_FIXTURE');
  assert.equal(fs.readdirSync(suite).length, 5);
  assert.match(fs.readFileSync(path.join(suite, 'CREATOR_FIXTURE_AUDIT.md'), 'utf8'), /In progress/);
  const gates = JSON.parse(fs.readFileSync(path.join(repo, '.agent/skills/code-quality/config.json'), 'utf8'));
  assert.ok(gates.checks.length > 0);
  const manifest = JSON.parse(fs.readFileSync(path.join(repo, 'plugin.json'), 'utf8'));
  assert.equal(manifest.cli.command, 'creator-fixture');
  assert.equal(manifest.scaffold, true);
  assert.equal(fs.existsSync(path.join(pluginDir, 'creator-fixture')), false);

  // Exercise the actual CLI runner and the installed Plugin Manager delegation.
  // PATH is isolated so the delegate cannot accidentally invoke an older global Core.
  const binDir = path.join(tmp, 'bin');
  fs.mkdirSync(binDir);
  const bin = path.join(runtimeRoot, 'bin', 'total-recall.mjs');
  fs.symlinkSync(bin, path.join(binDir, 'total-recall'));
  const delegatedRepo = path.join(tmp, 'tr-plugin-delegated-fixture');
  const run = spawnSync(process.execPath, [bin, 'plugin-manager', 'create', 'delegated-fixture', '--repo-dir', delegatedRepo, '--local-only', '--no-install'], {
    cwd: tmp, encoding: 'utf8', timeout: 60000,
    env: { ...process.env, HOME: tmp, PATH: binDir + path.delimiter + process.env.PATH, TR_REPOSITORIES_ROOT: tmp },
  });
  assert.equal(run.status, 0, run.error?.message || run.stderr || run.stdout);
  assert.ok(readRegisteredProjects(brain).some(row => row.path === delegatedRepo && row.project_id));
  assert.equal(fs.readdirSync(path.join(delegatedRepo, 'docs/projects/in-progress/DELEGATED_FIXTURE')).length, 5);
  assert.equal(fs.existsSync(path.join(pluginDir, 'delegated-fixture')), false);
});
