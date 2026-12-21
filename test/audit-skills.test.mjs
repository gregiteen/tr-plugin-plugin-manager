import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { run } from '../cli.mjs';

function writeFixture(root, id, manifest, skillFiles = {}) {
  const dir = path.join(root, '.agent', 'skills', 'total-recall', 'plugins', id);
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, 'plugin.json'), JSON.stringify({ id, ...manifest }, null, 2));
  for (const [rel, content] of Object.entries(skillFiles)) {
    const file = path.join(dir, rel);
    fs.mkdirSync(path.dirname(file), { recursive: true });
    fs.writeFileSync(file, content);
  }
  return dir;
}

async function audit(t, fixtures) {
  const home = fs.mkdtempSync(path.join(os.tmpdir(), 'pm-audit-skills-'));
  const saved = { HOME: process.env.HOME, exitCode: process.exitCode };
  const output = [];
  t.mock.method(console, 'log', (...args) => output.push(args.join(' ')));
  try {
    process.env.HOME = home;
    for (const [id, { manifest = {}, skillFiles = {} }] of Object.entries(fixtures)) {
      writeFixture(home, id, manifest, skillFiles);
    }
    output.length = 0;
    process.exitCode = 0;
    await run(['node', 'total-recall', 'plugin-manager', 'audit-skills', '--json']);
    return { report: JSON.parse(output.join('\n')), exitCode: process.exitCode };
  } finally {
    if (saved.HOME === undefined) delete process.env.HOME; else process.env.HOME = saved.HOME;
    process.exitCode = saved.exitCode;
    fs.rmSync(home, { recursive: true, force: true });
  }
}

test('audit-skills passes a plugin whose declared skill file exists', async (t) => {
  const { report, exitCode } = await audit(t, {
    demo: {
      manifest: { skills: [{ id: 'demo', path: './skills/demo/SKILL.md' }] },
      skillFiles: { 'skills/demo/SKILL.md': '---\nname: demo\n---\n# Demo\n' },
    },
  });
  assert.equal(report.ok, true);
  assert.equal(report.total, 1);
  assert.equal(report.compliant, 1);
  assert.deepEqual(report.missing, []);
  assert.equal(exitCode, 0);
});

test('audit-skills fails a plugin with no manifest.skills', async (t) => {
  const { report, exitCode } = await audit(t, {
    bare: { manifest: {}, skillFiles: { 'skills/bare/SKILL.md': '# Bare\n' } },
  });
  assert.equal(report.ok, false);
  assert.deepEqual(report.missing.map((m) => m.id), ['bare']);
  assert.equal(report.missing[0].hasSkillsArr, false);
  assert.equal(report.missing[0].hasSkillFile, false);
  assert.equal(exitCode, 1);
});

test('audit-skills fails when a declared skill path is missing on disk', async (t) => {
  const { report, exitCode } = await audit(t, {
    dangling: {
      manifest: { skills: [{ id: 'dangling', path: './skills/dangling/SKILL.md' }] },
    },
  });
  assert.equal(report.ok, false);
  const item = report.missing[0];
  assert.equal(item.id, 'dangling');
  assert.equal(item.hasSkillsArr, true);
  assert.equal(item.hasSkillFile, false);
  assert.deepEqual(item.missingSkillFiles, ['dangling']);
  assert.equal(exitCode, 1);
});

test('audit-skills ignores a stray root SKILL.md when manifest.skills is absent', async (t) => {
  const { report } = await audit(t, {
    rootonly: { manifest: {}, skillFiles: { 'SKILL.md': '# Root\n' } },
  });
  assert.equal(report.ok, false);
  assert.equal(report.missing[0].id, 'rootonly');
  assert.equal(report.missing[0].hasSkillsArr, false);
});
