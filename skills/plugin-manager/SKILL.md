---
name: plugin-manager
description: Autonomous plugin lifecycle manager for Total Recall plugins (create, install, update, refresh, info, library, vendor, and audit-skills).
repo_scoped: false
---

# Plugin Manager (`total-recall plugin-manager` / `total-recall plugin`)

Use this plugin when creating, installing, inspecting, refreshing, updating, vendoring, or auditing Total Recall plugins.

## Rules
1. Never hand-build `plugin.json` or plugin folder layout from scratch — always use `total-recall plugin create <id> ...` (which ships `skills/<id>/SKILL.md` and `manifest.skills` by default).
2. Always keep `SKILL.md` (`repo_scoped: false` for shared plugins) and `manifest.skills` in sync, then run `total-recall skill-manager optimize --package <skillDir> --json` and `total-recall skill register <skillDir> --global`.
3. After plugin changes, run `total-recall plugin refresh` and verify with `total-recall plugin info <id>` and `total-recall plugin-manager audit-skills --json`.

## Commands
- `total-recall plugin-manager status --json` — list implemented subcommands.
- `total-recall plugin-manager audit-skills --json` — verify all installed plugins declare `manifest.skills` and ship `SKILL.md`.
- `total-recall plugin-manager dependency-audit --json` — read installed owner host versions, realpaths and shared targets.
- `total-recall plugin-manager dependency-migrate --plugin ID --checkout ABSOLUTE_PATH --json` — preview one owner. Apply only during a quiesced maintenance window with `--apply --quiesced --shared-host APPROVED_REALPATH`. Retain the reported rollback directory.
- `total-recall plugin-manager list|info|library|refresh|create|install|update|vendor` — delegates to `total-recall plugin <cmd>`.
