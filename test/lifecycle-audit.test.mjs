import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import {
  SSSS_CLI,
  auditLifecycleCheckout as auditWithOwnerProbes,
  compareSemver,
  formatLifecycleReport,
  isValidPluginId,
  parseSemver,
  redactGitUrl,
  resolvePluginCheckout,
  safeStat,
} from "../lifecycle-audit.mjs";
import { run } from "../cli.mjs";

const REPO_ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const EXPECTED = {
  [SSSS_CLI]: "0.14.8",
  "total-recall-brain": "3.52.22",
};

function auditLifecycleCheckout(options) {
  return auditWithOwnerProbes({
    probe: args => args[0] === "ssss"
      ? { ok: true, skill: { ok: true }, scaffold: { ok: true } }
      : { ok: true, items: [{ id: "test" }] },
    ...options,
  });
}

function writeProjectDocs(dir, {
  state = "in-progress",
  project = "DEMO_PROJECT",
  omit = [],
  includeActionLog = true,
} = {}) {
  const projectDir = path.join(dir, "docs", "projects", state, project);
  fs.mkdirSync(projectDir, { recursive: true });
  const docs = {
    [`${project}_AUDIT.md`]: `# ${project} — Audit\n\nBaseline audit.\n`,
    [`${project}_PRD.md`]: `# ${project} — PRD\n\nRequirements.\n`,
    [`${project}_ARCHITECTURE.md`]: `# ${project} — Architecture\n\nArchitecture.\n`,
    [`${project}_DEVELOPMENT_PLAN.md`]: `# ${project} — Development Plan\n\nPlan.\n`,
    [`${project}_PROJECT_TRACKER.md`]: includeActionLog
      ? `# ${project} — Project Tracker\n\n## Action Log\n\n- 2026-12-14: Initialized.\n`
      : `# ${project} — Project Tracker\n\nNo log section.\n`,
  };
  for (const [name, content] of Object.entries(docs)) {
    if (omit.includes(name)) continue;
    fs.writeFileSync(path.join(projectDir, name), content);
  }
  return projectDir;
}

function makeFixture(t, overrides = {}) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "pm-lifecycle-audit-"));
  t.after(() => fs.rmSync(dir, { recursive: true, force: true }));

  if (overrides.packageJson !== null) {
    const pkg = overrides.packageJson ?? {
      name: "tr-plugin-demo",
      version: "0.1.0",
      dependencies: { [SSSS_CLI]: "0.14.8" },
      devDependencies: { "total-recall-brain": "3.52.22" },
    };
    fs.writeFileSync(path.join(dir, "package.json"), JSON.stringify(pkg, null, 2));
  }

  if (overrides.pluginJson !== null) {
    const manifest = overrides.pluginJson ?? {
      id: "demo",
      name: "Demo Plugin",
      version: "0.1.0",
      ui: {
        home: "home",
        design_tokens: "DESIGN.md",
        elements: [{ id: "home", kind: "panel", tag: "tr-demo-home", module: "ui/home.js" }],
      },
      skills: [{ id: "demo", path: "./skills/demo/SKILL.md", description: "Demo skill" }],
    };
    fs.writeFileSync(path.join(dir, "plugin.json"), JSON.stringify(manifest, null, 2));
  }

  if (overrides.skillFile !== false) {
    fs.mkdirSync(path.join(dir, "skills", "demo"), { recursive: true });
    fs.writeFileSync(path.join(dir, "skills", "demo", "SKILL.md"), "---\nname: demo\n---\n# Demo\n");
  }

  if (overrides.brainDir !== false) {
    fs.mkdirSync(path.join(dir, ".agent", "skills", "total-recall", "memory-vault"), { recursive: true });
    fs.writeFileSync(path.join(dir, ".agent", "skills", "total-recall", "SKILL.md"), "# Total Recall\n");
    fs.mkdirSync(path.join(dir, ".agent", "skills", "ssss"), { recursive: true });
  }

  if (overrides.projectDocs !== false) {
    writeProjectDocs(dir, typeof overrides.projectDocs === "object" ? overrides.projectDocs : {});
  }

  if (overrides.homeJs !== false) {
    fs.mkdirSync(path.join(dir, "ui"), { recursive: true });
    fs.writeFileSync(path.join(dir, "ui", "home.js"), "export default class DemoHome extends HTMLElement {}\n");
  }

  if (overrides.designMd !== false) {
    fs.writeFileSync(path.join(dir, "DESIGN.md"), "# Demo Design\n");
  }

  return fs.realpathSync(dir);
}

function initGitRepo(dir, { remote = "https://github.com/example/tr-plugin-demo.git", dirty = false } = {}) {
  const git = (args) => execFileSync("git", ["-C", dir, ...args], { stdio: "ignore" });
  git(["init", "-q"]);
  git(["config", "user.email", "test@example.com"]);
  git(["config", "user.name", "Test User"]);
  if (remote) git(["remote", "add", "origin", remote]);
  git(["add", "."]);
  git(["commit", "-q", "-m", "initial"]);
  if (dirty) {
    fs.writeFileSync(path.join(dir, "untracked.txt"), "dirty\n");
  }
}

test("semver parsing and comparison handle exact and ranged versions", () => {
  assert.equal(parseSemver("^0.14.8")?.raw, "0.14.8");
  assert.equal(parseSemver(">=3.52.22")?.raw, "3.52.22");
  assert.equal(parseSemver("not-a-version"), null);
  assert.ok(compareSemver("3.52.22", "3.52.22") === 0);
  assert.ok(compareSemver("3.53.0", "3.52.22") > 0);
  assert.ok(compareSemver("0.14.7", "0.14.8") < 0);
});

test("safeStat handles regular files, valid symlinks, broken symlinks, and missing paths", (t) => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "pm-safe-stat-"));
  t.after(() => fs.rmSync(dir, { recursive: true, force: true }));

  const target = path.join(dir, "real.txt");
  const validLink = path.join(dir, "valid-link.txt");
  const brokenLink = path.join(dir, "broken-link.txt");
  fs.writeFileSync(target, "ok\n");
  fs.symlinkSync(target, validLink);
  fs.symlinkSync(path.join(dir, "does-not-exist.txt"), brokenLink);

  assert.equal(safeStat(target)?.isFile(), true);
  assert.equal(safeStat(validLink)?.isFile(), true);
  assert.equal(safeStat(brokenLink), null);
  assert.equal(safeStat(path.join(dir, "missing.txt")), null);
  assert.equal(safeStat(""), null);
});

test("auditLifecycleCheckout passes for a fully compliant plugin checkout", (t) => {
  const dir = makeFixture(t);
  initGitRepo(dir);

  const report = auditLifecycleCheckout({
    pathArg: dir,
    expectedVersions: EXPECTED,
    registeredBrains: [{ kind: "project", path: dir, exists: true }],
  });

  assert.equal(report.ok, true);
  assert.equal(report.pluginId, "demo");
  assert.equal(report.checkout, dir);
  assert.deepEqual(report.failedChecks, []);
  assert.equal(report.checks.package.ok, true);
  assert.equal(report.checks.skills.ok, true);
  assert.equal(report.checks.brainAndSsss.ok, true);
  assert.equal(report.checks.brainAndSsss.brainRegistered, true);
  assert.equal(report.checks.projectDocs.ok, true);
  assert.deepEqual(report.checks.projectDocs.completeProjects, ["in-progress/DEMO_PROJECT"]);
  assert.equal(report.checks.homeUi.ok, true);
  assert.equal(report.checks.gitRemote.ok, true);
  assert.equal(report.checks.gitRemote.url, "https://github.com/example/tr-plugin-demo.git");
  assert.equal(report.checks.gitStatus.ok, true);
  assert.equal(report.checks.gitStatus.clean, true);

  const lines = formatLifecycleReport(report);
  assert.match(lines[0], /PASS/);
});

test("auditLifecycleCheckout detects outdated or missing core package versions", (t) => {
  const dir = makeFixture(t, {
    packageJson: {
      name: "tr-plugin-old",
      dependencies: { [SSSS_CLI]: "0.14.0" },
      devDependencies: {},
    },
  });
  initGitRepo(dir);

  const report = auditLifecycleCheckout({
    pathArg: dir,
    expectedVersions: EXPECTED,
    registeredBrains: [{ kind: "project", path: dir, exists: true }],
  });

  assert.equal(report.ok, false);
  assert.deepEqual(report.failedChecks, ["package"]);
  assert.ok(report.checks.package.issues.some((m) => m.includes("@gregiteen/ssss-cli")));
  assert.ok(report.checks.package.issues.some((m) => m.includes("total-recall-brain")));
});

test("auditLifecycleCheckout detects missing manifest.skills and SKILL.md", (t) => {
  const dir = makeFixture(t, {
    pluginJson: {
      id: "no-skills",
      version: "0.1.0",
      ui: {
        home: "home",
        elements: [{ id: "home", kind: "panel", module: "ui/home.js" }],
      },
      skills: [{ id: "no-skills", path: "./skills/no-skills/SKILL.md" }],
    },
    skillFile: false,
  });
  initGitRepo(dir);

  const report = auditLifecycleCheckout({
    pathArg: dir,
    expectedVersions: EXPECTED,
    registeredBrains: [{ kind: "project", path: dir, exists: true }],
  });

  assert.equal(report.ok, false);
  assert.equal(report.checks.skills.ok, false);
  assert.deepEqual(report.checks.skills.missingSkillFiles, ["./skills/no-skills/SKILL.md"]);
});

test("checkSkills enforces symlink realpath confinement inside checkout and handles broken symlinks", (t) => {
  const outsideDir = fs.mkdtempSync(path.join(os.tmpdir(), "pm-outside-skill-"));
  t.after(() => fs.rmSync(outsideDir, { recursive: true, force: true }));
  const outsideFile = path.join(outsideDir, "SECRET.md");
  fs.writeFileSync(outsideFile, "# External secret\n");

  const escapeDir = makeFixture(t, { skillFile: false });
  fs.mkdirSync(path.join(escapeDir, "skills", "demo"), { recursive: true });
  fs.symlinkSync(outsideFile, path.join(escapeDir, "skills", "demo", "SKILL.md"));
  initGitRepo(escapeDir);

  const escapeReport = auditLifecycleCheckout({
    pathArg: escapeDir,
    expectedVersions: EXPECTED,
    registeredBrains: [{ kind: "project", path: escapeDir, exists: true }],
  });
  assert.equal(escapeReport.ok, false);
  assert.equal(escapeReport.checks.skills.ok, false);
  assert.ok(escapeReport.checks.skills.issues.some((m) => m.includes("escapes checkout")));

  const internalLinkDir = makeFixture(t, { skillFile: false });
  fs.mkdirSync(path.join(internalLinkDir, "skills", "demo"), { recursive: true });
  const internalTarget = path.join(internalLinkDir, "skills", "REAL_SKILL.md");
  fs.writeFileSync(internalTarget, "---\nname: demo\n---\n# Internal\n");
  fs.symlinkSync(internalTarget, path.join(internalLinkDir, "skills", "demo", "SKILL.md"));
  initGitRepo(internalLinkDir);

  const internalReport = auditLifecycleCheckout({
    pathArg: internalLinkDir,
    expectedVersions: EXPECTED,
    registeredBrains: [{ kind: "project", path: internalLinkDir, exists: true }],
  });
  assert.equal(internalReport.ok, true);
  assert.equal(internalReport.checks.skills.ok, true);

  const brokenLinkDir = makeFixture(t, { skillFile: false });
  fs.mkdirSync(path.join(brokenLinkDir, "skills", "demo"), { recursive: true });
  fs.symlinkSync(path.join(brokenLinkDir, "skills", "nonexistent.md"), path.join(brokenLinkDir, "skills", "demo", "SKILL.md"));
  initGitRepo(brokenLinkDir);

  const brokenReport = auditLifecycleCheckout({
    pathArg: brokenLinkDir,
    expectedVersions: EXPECTED,
    registeredBrains: [{ kind: "project", path: brokenLinkDir, exists: true }],
  });
  assert.equal(brokenReport.ok, false);
  assert.equal(brokenReport.checks.skills.ok, false);
});

test("auditLifecycleCheckout detects missing .agent/skills/total-recall, unregistered brain, and fails closed when brain list fails", (t) => {
  const dir = makeFixture(t, { brainDir: false });
  initGitRepo(dir);

  const report = auditLifecycleCheckout({
    pathArg: dir,
    expectedVersions: EXPECTED,
    registeredBrains: [],
  });

  assert.equal(report.ok, false);
  assert.equal(report.checks.brainAndSsss.ok, false);
  assert.equal(report.checks.brainAndSsss.hasTotalRecallDir, false);
  assert.equal(report.checks.brainAndSsss.brainRegistered, false);

  const okDir = makeFixture(t);
  initGitRepo(okDir);
  const failClosedReport = auditLifecycleCheckout({
    pathArg: okDir,
    expectedVersions: EXPECTED,
    registeredBrains: null,
  });

  assert.equal(failClosedReport.ok, false);
  assert.deepEqual(failClosedReport.failedChecks, ["brainAndSsss"]);
  assert.equal(failClosedReport.checks.brainAndSsss.ok, false);
  assert.equal(failClosedReport.checks.brainAndSsss.brainRegistryChecked, false);
  assert.equal(failClosedReport.checks.brainAndSsss.brainRegistered, false);
  assert.ok(failClosedReport.checks.brainAndSsss.issues.some((m) => m.includes("brain list")));
});

test("lifecycle audit names the owner's SSSS failure reason in the issue", (t) => {
  const dir = makeFixture(t);
  initGitRepo(dir);
  const report = auditLifecycleCheckout({
    pathArg: dir, expectedVersions: EXPECTED,
    registeredBrains: [{ kind: "project", path: dir, exists: true }],
    probe: (args) => args[0] === "ssss"
      ? { ok: false, skill: { ok: false, error: "SSSS portable core is stale: core/SKILL.md" }, scaffold: { ok: false, error: "SSSS scaffold receipt is stale or invalid" } }
      : { ok: true, items: [{ id: "test" }] },
  });
  assert.equal(report.checks.brainAndSsss.ssssVerified, false);
  assert.ok(report.checks.brainAndSsss.issues.some((message) =>
    message.includes("canonical SSSS installation not verified") &&
    message.includes("SSSS portable core is stale: core/SKILL.md") &&
    message.includes("SSSS scaffold receipt is stale or invalid")));
});

test("owner checks reject missing SSSS payload and missing or empty quality gates", (t) => {
  const dir = makeFixture(t);
  initGitRepo(dir);
  for (const gateReport of [null, { ok: true, items: [] }, { ok: false, items: [{ id: "test" }] }]) {
    const report = auditLifecycleCheckout({
      pathArg: dir, expectedVersions: EXPECTED,
      registeredBrains: [{ kind: "project", path: dir, exists: true }],
      probe: (args, cwd) => {
        assert.equal(cwd, dir);
        return args[0] === "ssss"
          ? { ok: true, skill: { ok: true }, scaffold: { ok: false } }
          : gateReport;
      },
    });
    assert.equal(report.checks.brainAndSsss.ssssVerified, false);
    assert.equal(report.checks.qualityGates.ok, false);
    assert.equal(report.ok, false);
  }
});

test("auditLifecycleCheckout verifies per-repo Project Manager 5-doc sets under docs/projects/", (t) => {
  const missingDocsDir = makeFixture(t, { projectDocs: false });
  initGitRepo(missingDocsDir);
  const missingReport = auditLifecycleCheckout({
    pathArg: missingDocsDir,
    expectedVersions: EXPECTED,
    registeredBrains: [{ kind: "project", path: missingDocsDir, exists: true }],
  });
  assert.equal(missingReport.ok, false);
  assert.deepEqual(missingReport.failedChecks, ["projectDocs"]);
  assert.equal(missingReport.checks.projectDocs.hasDocsProjectsDir, false);

  const incompleteDocsDir = makeFixture(t, {
    projectDocs: { omit: ["DEMO_PROJECT_ARCHITECTURE.md"], includeActionLog: false },
  });
  initGitRepo(incompleteDocsDir);
  const incompleteReport = auditLifecycleCheckout({
    pathArg: incompleteDocsDir,
    expectedVersions: EXPECTED,
    registeredBrains: [{ kind: "project", path: incompleteDocsDir, exists: true }],
  });
  assert.equal(incompleteReport.ok, false);
  assert.deepEqual(incompleteReport.failedChecks, ["projectDocs"]);
  assert.equal(incompleteReport.checks.projectDocs.hasDocsProjectsDir, true);
  assert.deepEqual(incompleteReport.checks.projectDocs.completeProjects, []);
  assert.ok(incompleteReport.checks.projectDocs.issues.some((m) => m.includes("DEMO_PROJECT_ARCHITECTURE.md")));
  assert.ok(incompleteReport.checks.projectDocs.issues.some((m) => m.includes("Action Log")));
});

test("lifecycle docs follow Project Manager plain names, normalized prefixes and selection precedence", (t) => {
  const dir = makeFixture(t, { projectDocs: false });
  const folder = writeProjectDocs(dir, { project: "Media-Mix" });
  for (const file of fs.readdirSync(folder)) {
    fs.renameSync(path.join(folder, file), path.join(folder, file.replace("Media-Mix_", "")));
  }
  initGitRepo(dir);
  const check = () => auditLifecycleCheckout({
    pathArg: dir, expectedVersions: EXPECTED,
    registeredBrains: [{ kind: "project", path: dir, exists: true }],
  }).checks.projectDocs;
  assert.equal(check().ok, true);
  fs.renameSync(path.join(folder, "ARCHITECTURE.md"), path.join(folder, "MEDIA_MIX_ARCHITECTURE.md"));
  fs.renameSync(path.join(folder, "DEVELOPMENT_PLAN.md"), path.join(folder, "DEV_PLAN.md"));
  fs.renameSync(path.join(folder, "PROJECT_TRACKER.md"), path.join(folder, "TRACKER.md"));
  assert.equal(check().ok, true);
  fs.writeFileSync(path.join(folder, "MEDIA_MIX_PROJECT_TRACKER.md"), "");
  assert.equal(check().ok, false);
  fs.unlinkSync(path.join(folder, "MEDIA_MIX_PROJECT_TRACKER.md"));
  fs.unlinkSync(path.join(folder, "MEDIA_MIX_ARCHITECTURE.md"));
  assert.equal(check().ok, false);
});

test("auditLifecycleCheckout enforces ui/home.js, ui.home element matching, and exempts bricks", (t) => {
  const missingUiDir = makeFixture(t, {
    pluginJson: {
      id: "no-ui",
      version: "0.1.0",
      skills: [{ id: "no-ui", path: "./skills/demo/SKILL.md" }],
    },
    homeJs: false,
  });
  initGitRepo(missingUiDir);

  const missingUiReport = auditLifecycleCheckout({
    pathArg: missingUiDir,
    expectedVersions: EXPECTED,
    registeredBrains: [{ kind: "project", path: missingUiDir, exists: true }],
  });
  assert.equal(missingUiReport.ok, false);
  assert.equal(missingUiReport.checks.homeUi.ok, false);
  assert.equal(missingUiReport.checks.homeUi.declaresUiHome, false);
  assert.equal(missingUiReport.checks.homeUi.hasHomeJs, false);

  const danglingHomeDir = makeFixture(t, {
    pluginJson: {
      id: "dangling-home",
      version: "0.1.0",
      ui: {
        home: "missing-panel",
        elements: [{ id: "other", kind: "panel", module: "ui/home.js" }],
      },
      skills: [{ id: "dangling-home", path: "./skills/demo/SKILL.md" }],
    },
  });
  initGitRepo(danglingHomeDir);

  const danglingReport = auditLifecycleCheckout({
    pathArg: danglingHomeDir,
    expectedVersions: EXPECTED,
    registeredBrains: [{ kind: "project", path: danglingHomeDir, exists: true }],
  });
  assert.equal(danglingReport.ok, false);
  assert.deepEqual(danglingReport.failedChecks, ["homeUi"]);
  assert.ok(danglingReport.checks.homeUi.issues.some((m) => m.includes("no matching element")));

  const brickDir = makeFixture(t, {
    pluginJson: {
      id: "pure-brick",
      version: "0.1.0",
      brick: true,
      skills: [{ id: "pure-brick", path: "./skills/demo/SKILL.md" }],
    },
    homeJs: false,
    designMd: false,
  });
  initGitRepo(brickDir);

  const brickReport = auditLifecycleCheckout({
    pathArg: brickDir,
    expectedVersions: EXPECTED,
    registeredBrains: [{ kind: "project", path: brickDir, exists: true }],
  });
  assert.equal(brickReport.ok, true);
  assert.equal(brickReport.checks.homeUi.ok, true);
  assert.equal(brickReport.checks.homeUi.isBrick, true);
});

test("auditLifecycleCheckout verifies git toplevel match, detects missing origin/dirty tree, and redacts credentials", (t) => {
  assert.equal(
    redactGitUrl("https://user:ghp_secret123@github.com/example/tr-plugin-demo.git"),
    "https://github.com/example/tr-plugin-demo.git"
  );
  assert.equal(
    redactGitUrl("https://ghp_onlytoken@github.com/example/tr-plugin-demo.git"),
    "https://github.com/example/tr-plugin-demo.git"
  );
  assert.equal(
    redactGitUrl("ssh://git:secret@github.com/example/tr-plugin-demo.git"),
    "ssh://git@github.com/example/tr-plugin-demo.git"
  );
  assert.equal(
    redactGitUrl("git@github.com:example/tr-plugin-demo.git"),
    "git@github.com:example/tr-plugin-demo.git"
  );

  const dirtyDir = makeFixture(t);
  initGitRepo(dirtyDir, { remote: null, dirty: true });

  const dirtyReport = auditLifecycleCheckout({
    pathArg: dirtyDir,
    expectedVersions: EXPECTED,
    registeredBrains: [{ kind: "project", path: dirtyDir, exists: true }],
  });
  assert.equal(dirtyReport.ok, false);
  assert.equal(dirtyReport.checks.gitRemote.ok, false);
  assert.equal(dirtyReport.checks.gitStatus.ok, false);
  assert.equal(dirtyReport.checks.gitStatus.clean, false);
  assert.ok(dirtyReport.checks.gitStatus.dirtyEntries.length >= 1);

  const credDir = makeFixture(t);
  initGitRepo(credDir, { remote: "https://x-access-token:supersecret@github.com/example/tr-plugin-demo.git" });
  const credReport = auditLifecycleCheckout({
    pathArg: credDir,
    expectedVersions: EXPECTED,
    registeredBrains: [{ kind: "project", path: credDir, exists: true }],
  });
  assert.equal(credReport.ok, true);
  assert.equal(credReport.checks.gitRemote.url, "https://github.com/example/tr-plugin-demo.git");
  assert.ok(!credReport.checks.gitRemote.url.includes("supersecret"));

  // Subdirectory inside a parent git repo must fail git toplevel match
  const parentRepo = fs.mkdtempSync(path.join(os.tmpdir(), "pm-parent-git-"));
  t.after(() => fs.rmSync(parentRepo, { recursive: true, force: true }));
  const subCheckout = path.join(parentRepo, "nested-plugin");
  fs.mkdirSync(subCheckout, { recursive: true });
  fs.writeFileSync(path.join(subCheckout, "package.json"), JSON.stringify({
    name: "tr-plugin-nested",
    dependencies: { [SSSS_CLI]: "0.14.8", "total-recall-brain": "3.52.22" },
  }));
  fs.writeFileSync(path.join(subCheckout, "plugin.json"), JSON.stringify({
    id: "nested",
    brick: true,
    skills: [{ id: "nested", path: "./skills/nested/SKILL.md" }],
  }));
  fs.mkdirSync(path.join(subCheckout, "skills", "nested"), { recursive: true });
  fs.writeFileSync(path.join(subCheckout, "skills", "nested", "SKILL.md"), "# Nested\n");
  fs.mkdirSync(path.join(subCheckout, ".agent", "skills", "total-recall", "memory-vault"), { recursive: true });
  writeProjectDocs(subCheckout);
  initGitRepo(parentRepo);

  const subReal = fs.realpathSync(subCheckout);
  const subReport = auditLifecycleCheckout({
    pathArg: subReal,
    expectedVersions: EXPECTED,
    registeredBrains: [{ kind: "project", path: subReal, exists: true }],
  });
  assert.equal(subReport.ok, false);
  assert.equal(subReport.checks.gitRemote.ok, false);
  assert.equal(subReport.checks.gitStatus.ok, false);
  assert.ok(subReport.checks.gitRemote.issues.some((m) => m.includes("not a git repository root")));
  assert.ok(subReport.checks.gitStatus.issues.some((m) => m.includes("not a git repository root")));
});

test("resolvePluginCheckout validates --plugin ID, rejects empty/conflicting flags, and enforces precedence without cwd-relative refs", (t) => {
  assert.equal(isValidPluginId("plugin-manager"), true);
  assert.equal(isValidPluginId("../escape"), false);
  assert.equal(isValidPluginId("a/b"), false);
  assert.equal(isValidPluginId(".."), false);
  assert.equal(isValidPluginId(""), false);

  const sourceCheckout = makeFixture(t);
  const copiedDir = makeFixture(t);
  const wrongManifestDir = makeFixture(t, {
    pluginJson: { id: "different-plugin", version: "0.1.0", brick: true, skills: [] },
  });

  // Relative source.ref must NOT be resolved against cwd; should fall through to registeredBrains
  const parentOfRelative = path.dirname(copiedDir);
  const relName = path.basename(copiedDir);
  const resolvedFromBrain = resolvePluginCheckout({
    pluginId: "demo",
    cwd: parentOfRelative,
    pluginsDir: path.join(sourceCheckout, "nonexistent-plugins-dir"),
    installedPlugins: [{ id: "demo", source: { kind: "bundled", ref: relName }, dir: copiedDir, linked: false }],
    registeredBrains: [{ kind: "project", path: sourceCheckout, exists: true }],
  });
  assert.equal(resolvedFromBrain, sourceCheckout);

  // Explicit linked source.ref takes precedence over registeredBrains
  const resolvedFromSource = resolvePluginCheckout({
    pluginId: "demo",
    pluginsDir: path.join(sourceCheckout, "nonexistent-plugins-dir"),
    installedPlugins: [{ id: "demo", source: { kind: "link", ref: sourceCheckout }, dir: copiedDir, linked: true }],
    registeredBrains: [{ kind: "project", path: copiedDir, exists: true }],
  });
  assert.equal(resolvedFromSource, sourceCheckout);

  // pluginsDir fallback must verify manifest.id matches --plugin
  const fakePluginsDir = fs.mkdtempSync(path.join(os.tmpdir(), "pm-plugins-dir-"));
  t.after(() => fs.rmSync(fakePluginsDir, { recursive: true, force: true }));
  fs.symlinkSync(wrongManifestDir, path.join(fakePluginsDir, "demo"));
  assert.throws(
    () => resolvePluginCheckout({
      pluginId: "demo",
      pluginsDir: fakePluginsDir,
      installedPlugins: [],
      registeredBrains: [],
    }),
    /Could not resolve checkout/
  );

  // Reject unsafe plugin IDs, empty flags, and conflicting flags
  assert.throws(() => resolvePluginCheckout({ pluginId: "../demo" }), /Invalid --plugin ID/);
  assert.throws(() => resolvePluginCheckout({ pluginId: "a/b" }), /Invalid --plugin ID/);
  assert.throws(() => resolvePluginCheckout({ pluginId: "   " }), /non-empty plugin ID/);
  assert.throws(() => resolvePluginCheckout({ pathArg: "   " }), /non-empty path/);
  assert.throws(
    () => resolvePluginCheckout({ pathArg: sourceCheckout, pluginId: "demo" }),
    /either --path or --plugin/
  );
});

test("CLI audit-lifecycle subcommand is declared in plugin.json, emits JSON, and rejects empty flags", async (t) => {
  const manifest = JSON.parse(fs.readFileSync(path.join(REPO_ROOT, "plugin.json"), "utf8"));
  const sub = manifest.cli.subcommands.find((s) => s.name === "audit-lifecycle");
  assert.ok(sub, "plugin.json must declare audit-lifecycle subcommand");
  assert.equal(sub.effect, "read");
  assert.equal(sub.output, "json");

  const dir = makeFixture(t, { brainDir: false, projectDocs: false });
  initGitRepo(dir, { remote: null, dirty: true });

  const captureRun = async (argv) => {
    const logs = [];
    const origLog = console.log;
    const origExit = process.exitCode;
    console.log = (...args) => logs.push(args.join(" "));
    try {
      process.exitCode = 0;
      await run(argv);
      return { exitCode: process.exitCode, output: logs.join("\n") };
    } finally {
      console.log = origLog;
      process.exitCode = origExit;
    }
  };

  const auditRes = await captureRun(["node", "total-recall", "plugin-manager", "audit-lifecycle", "--path", dir, "--json"]);
  assert.equal(auditRes.exitCode, 1);
  const parsed = JSON.parse(auditRes.output);
  assert.equal(parsed.ok, false);
  assert.equal(parsed.pluginId, "demo");
  assert.ok(parsed.failedChecks.includes("brainAndSsss"));
  assert.ok(parsed.failedChecks.includes("projectDocs"));
  assert.ok(parsed.failedChecks.includes("gitRemote"));
  assert.ok(parsed.failedChecks.includes("gitStatus"));

  const emptyPathRes = await captureRun(["node", "total-recall", "plugin-manager", "audit-lifecycle", "--path", "   ", "--json"]);
  assert.equal(emptyPathRes.exitCode, 1);
  const emptyPathJson = JSON.parse(emptyPathRes.output);
  assert.equal(emptyPathJson.ok, false);
  assert.match(emptyPathJson.error, /--path must be a non-empty path/);

  const emptyPluginRes = await captureRun(["node", "total-recall", "plugin-manager", "audit-lifecycle", "--plugin", "", "--json"]);
  assert.equal(emptyPluginRes.exitCode, 1);
  const emptyPluginJson = JSON.parse(emptyPluginRes.output);
  assert.equal(emptyPluginJson.ok, false);
  assert.match(emptyPluginJson.error, /--plugin must be a non-empty plugin ID/);
});


test("Home audit accepts manifest-declared .mjs and rejects missing or escaping modules", (t) => {
  const dir = makeFixture(t);
  const manifestPath = path.join(dir, "plugin.json");
  const manifest = JSON.parse(fs.readFileSync(manifestPath, "utf8"));
  fs.renameSync(path.join(dir, "ui/home.js"), path.join(dir, "ui/home.mjs"));
  manifest.ui.elements[0].module = "ui/home.mjs";
  fs.writeFileSync(manifestPath, JSON.stringify(manifest));
  initGitRepo(dir);
  const audit = () => auditLifecycleCheckout({ pathArg: dir, expectedVersions: EXPECTED,
    registeredBrains: [{ kind: "project", path: dir, exists: true }] }).checks.homeUi;
  assert.equal(audit().ok, true);
  assert.equal(audit().hasHomeJs, false);
  assert.equal(audit().hasHomeModule, true);
  assert.equal(audit().homeModule, "ui/home.mjs");
  fs.unlinkSync(path.join(dir, "ui/home.mjs"));
  assert.equal(audit().ok, false);
  const outside = fs.mkdtempSync(path.join(os.tmpdir(), "pm-home-outside-"));
  t.after(() => fs.rmSync(outside, {recursive:true,force:true}));
  fs.writeFileSync(path.join(outside, "home.mjs"), "export default {};");
  fs.symlinkSync(path.join(outside, "home.mjs"), path.join(dir, "ui/home.mjs"));
  assert.equal(audit().ok, false);
  assert.ok(audit().issues.some(m => m.includes("escapes checkout")));
});

test("lifecycle audit distinguishes configured gates from exact recorded release evidence",t=>{
  const dir=makeFixture(t);initGitRepo(dir);
  const id="cq-11111111-2222-3333-4444-555555555555";
  const binding={schema:1,ok:true,recorded:true,releaseQualified:true,provenance:"local-cloudroom-receipt",
    receiptId:id,revision:"a".repeat(40),tree:"b".repeat(40),receiptSha256:"c".repeat(64),
    configDigest:"d".repeat(64),expectedChecks:["test"]};
  const calls=[];
  const audit=(payload,releaseReceipt=id)=>auditLifecycleCheckout({
    pathArg:dir,expectedVersions:EXPECTED,registeredBrains:[{kind:"project",path:dir,exists:true}],
    releaseReceipt,probe:(args,cwd)=>{
      assert.equal(cwd,dir);calls.push(args);
      if(args[0]==="ssss")return {ok:true,skill:{ok:true},scaffold:{ok:true}};
      if(args[1]==="gate")return {ok:true,items:[{id:"test"}]};
      assert.deepEqual(args,["code-quality","report","--release-receipt",id,"--json"]);
      return payload;
    }
  });
  const good=audit(binding);
  assert.equal(good.ok,true);assert.equal(good.releaseEvidenceVerified,true);
  assert.deepEqual(good.checks.releaseEvidence.receipt,binding);
  for(const payload of [null,{...binding,recorded:false},{...binding,releaseQualified:false},
    {...binding,receiptId:"wrong"},{...binding,expectedChecks:[]},{...binding,expectedChecks:["other"]}]){
    const result=audit(payload);
    assert.equal(result.ok,false);assert.equal(result.releaseEvidenceVerified,false);
    assert.ok(result.failedChecks.includes("releaseEvidence"));
  }
  assert.equal(audit(binding,"../invalid").ok,false);
  const ordinary=auditLifecycleCheckout({pathArg:dir,expectedVersions:EXPECTED,
    registeredBrains:[{kind:"project",path:dir,exists:true}]});
  assert.equal(ordinary.ok,true);assert.equal(ordinary.releaseEvidenceVerified,false);
});
