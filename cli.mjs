#!/usr/bin/env node
/**
 * Plugin Manager CLI Handler
 * Executed via: npx total-recall plugin-manager <subcommand>
 */
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { execFileSync } from "node:child_process";

const DELEGATED = [
  "list", "library", "chunks", "refresh", "info", "available", "peers",
  "search", "update", "create", "install", "remove", "share", "unshare",
  "publish", "monetize", "license", "on", "off", "on-use",
  "vendor", "bricks", "copies", "replacements"
];

function delegateToCorePlugin(sub, rest) {
  try {
    execFileSync("total-recall", ["plugin", sub, ...rest], { stdio: "inherit" });
  } catch (err) {
    process.exitCode = typeof err?.status === "number" ? err.status : 1;
  }
}

function auditSkills(args) {
  const json = args.includes("--json");
  const pluginsDir = path.join(os.homedir(), ".agent", "skills", "total-recall", "plugins");
  const missing = [];
  let total = 0;

  if (fs.existsSync(pluginsDir)) {
    for (const name of fs.readdirSync(pluginsDir).filter((n) => !n.startsWith(".")).sort()) {
      const full = path.join(pluginsDir, name);
      if (!fs.statSync(full).isDirectory()) continue;
      const manifestPath = path.join(full, "plugin.json");
      if (!fs.existsSync(manifestPath)) continue;
      total++;
      const manifest = JSON.parse(fs.readFileSync(manifestPath, "utf8"));
      const hasSkillsArr = Array.isArray(manifest.skills) && manifest.skills.length > 0;
      const hasSkillFile = fs.existsSync(path.join(full, "SKILL.md")) ||
        (hasSkillsArr && manifest.skills.some((s) =>
          fs.existsSync(path.join(full, s.path || "", "SKILL.md")) ||
          fs.existsSync(path.join(full, s.path || ""))
        ));
      if (!hasSkillsArr || !hasSkillFile) {
        missing.push({ id: manifest.id || name, hasSkillsArr, hasSkillFile });
      }
    }
  }

  const report = { ok: missing.length === 0, total, compliant: total - missing.length, missing };
  if (json) {
    console.log(JSON.stringify(report, null, 2));
  } else {
    console.log(`Plugin skill audit: ${report.compliant}/${report.total} compliant`);
    for (const item of missing) {
      console.log(`  - ${item.id}: manifest.skills=${item.hasSkillsArr} SKILL.md=${item.hasSkillFile}`);
    }
  }
  if (missing.length > 0) process.exitCode = 1;
}

const IMPLEMENTED = {
  "audit-skills": auditSkills,
  ...Object.fromEntries(DELEGATED.map((cmd) => [cmd, (rest) => delegateToCorePlugin(cmd, rest)]))
};

export async function run(argv = []) {
  const args = Array.isArray(argv) ? argv.slice(3) : [];
  const sub = args[0] || "status";
  const json = args.includes("--json");
  const wantsHelp = args.includes("--help") || args.includes("-h");

  if (wantsHelp && sub === "help" || (wantsHelp && !IMPLEMENTED[sub])) {
    const subs = ["status", ...Object.keys(IMPLEMENTED)];
    console.log(`Plugin Manager v0.1.0

Usage: total-recall plugin-manager <subcommand> [options]

Subcommands:
${subs.map((s) => `  ${s}`).join("\n")}

Options:
  --json      Machine-readable output
  --help, -h  Show this help`);
    return;
  }

  if (sub === "status") {
    const status = { plugin: "plugin-manager", implemented: Object.keys(IMPLEMENTED) };
    if (json) console.log(JSON.stringify(status));
    else console.log(`Plugin Manager: implemented subcommands: ${status.implemented.join(", ")}`);
    return;
  }

  if (IMPLEMENTED[sub]) return IMPLEMENTED[sub](args.slice(1));

  console.error(`Plugin Manager: "${sub}" is not implemented. Run 'total-recall plugin-manager --help' for available subcommands.`);
  process.exitCode = 2;
}
export default run;
