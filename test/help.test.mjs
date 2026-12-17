import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { run } from '../cli.mjs';

const manifest = JSON.parse(fs.readFileSync(new URL('../plugin.json', import.meta.url), 'utf8'));

test('every declared command answers help before any delegate or operation', async t => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'pm-help-'));
  const saved = { PATH: process.env.PATH, HOME: process.env.HOME, exitCode: process.exitCode };
  const output = [];
  t.mock.method(console, 'log', (...args) => output.push(args.join(' ')));
  try {
    process.env.PATH = root;
    process.env.HOME = root;
    for (const { name } of manifest.cli.subcommands) {
      for (const flag of ['--help', '-h']) {
        output.length = 0;
        process.exitCode = 0;
        await run(['node', 'total-recall', 'plugin-manager', name, flag]);
        assert.equal(process.exitCode, 0, name);
        assert.ok(output.join('\n').includes('Usage: total-recall plugin-manager ' + name), name);
      }
    }
    assert.deepEqual(fs.readdirSync(root), []);
  } finally {
    if (saved.PATH === undefined) delete process.env.PATH; else process.env.PATH = saved.PATH;
    if (saved.HOME === undefined) delete process.env.HOME; else process.env.HOME = saved.HOME;
    process.exitCode = saved.exitCode;
    fs.rmSync(root, { recursive: true, force: true });
  }
});
