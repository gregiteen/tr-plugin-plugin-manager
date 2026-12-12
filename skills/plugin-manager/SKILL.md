---
name: plugin-manager
description: Autonomous plugin lifecycle manager for Total Recall plugins (create, install, update, refresh, info, library, vendor, and audit-skills).
repo_scoped: false
---

# Plugin Manager (`total-recall plugin-manager` / `total-recall plugin`)

Use this plugin when creating, installing, inspecting, refreshing, updating, vendoring, or auditing Total Recall plugins.

## Rules
1. Never hand-build `plugin.json` or plugin folder layout from scratch — always use `total-recall plugin-manager create <id> ...` (which ships `skills/<id>/SKILL.md` and `manifest.skills` by default and requests private GitHub provisioning). Choose `--local-only` explicitly for offline work; use `--public` only when authorized. Never guess an origin, skip a failed identity check or upload code without the Git owner gate.
2. Keep `manifest.skills` aligned with the declared skill. Use Skill Manager to update the canonical skill, and record the requirement and resulting source revision in the owning project.
3. After plugin changes, run `total-recall plugin refresh` and verify with `total-recall plugin info <id>` and `total-recall plugin-manager audit-skills --json`.

## Commands
- `total-recall plugin-manager status --json` — list implemented subcommands.
- `total-recall plugin-manager audit-skills --json` — verify all installed plugins declare `manifest.skills` and ship `SKILL.md`.
- `total-recall plugin-manager dependency-audit --json` — read installed owner host versions, realpaths and shared targets.
- `total-recall plugin-manager dependency-migrate --plugin ID --checkout ABSOLUTE_PATH --json` — preview one owner. Apply only during a quiesced maintenance window with `--apply --quiesced --shared-host APPROVED_REALPATH`. Retain the reported rollback directory.
- `total-recall plugin-manager list|info|library|refresh|create|install|update|vendor` — delegates to `total-recall plugin <cmd>`.
