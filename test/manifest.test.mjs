import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const manifest = JSON.parse(fs.readFileSync(path.join(root, 'plugin.json'), 'utf8'));

test('manifest identifies the plugin', () => {
  assert.equal(manifest.id, "plugin-manager");
  assert.match(manifest.version, /^\d+\.\d+\.\d+/);
  assert.equal(manifest.license, 'MIT');
});

test('release metadata agrees with the package and root lock', () => {
  const pkg = JSON.parse(fs.readFileSync(path.join(root, 'package.json'), 'utf8'));
  const lock = JSON.parse(fs.readFileSync(path.join(root, 'package-lock.json'), 'utf8'));
  assert.equal(manifest.version, pkg.version);
  assert.equal(lock.version, pkg.version);
  assert.equal(lock.packages[''].version, pkg.version);
});

test('every file the manifest references exists', () => {
  const refs = [manifest.cli?.handler, manifest.compile?.generator, manifest.ui?.design_tokens, ...(manifest.skills || []).map((s) => s.path), ...(manifest.ui?.elements || []).map((e) => e.module)].filter(Boolean);
  for (const ref of refs) assert.ok(fs.existsSync(path.join(root, ref)), `missing ${ref}`);
});

test('create declares its multi-stage provisioning deadline instead of inheriting the quick-operation default', () => {
  const create = manifest.cli.subcommands.find(command => command.name === 'create');
  assert.equal(create.effect, 'write');
  assert.equal(create.timeout_ms, 600000);
  for (const name of ['install', 'update']) {
    const operation = manifest.cli.subcommands.find(command => command.name === name);
    assert.equal(operation.effect, 'write');
    assert.equal(operation.timeout_ms, 600000, `${name} must cover dependency hydration and inventory rebuild`);
  }
  assert.equal(manifest.cli.subcommands.find(command => command.name === 'list').timeout_ms, undefined);
});
