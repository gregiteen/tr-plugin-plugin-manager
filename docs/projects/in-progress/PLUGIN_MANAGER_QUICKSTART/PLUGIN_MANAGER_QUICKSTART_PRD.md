# PLUGIN_MANAGER_QUICKSTART — PRD

> **Project Prefix**: `PLUGIN_MANAGER_QUICKSTART`
> **Kanban State**: 🏗️ In Progress
> **Author**: Codex
> **Date**: 2026-11-21
> **Based on audit**: PLUGIN_MANAGER_QUICKSTART_AUDIT.md (Complete, unborn main working tree)

---

## Requirement

A new operator can tell what Plugin Manager does, run `total-recall plugin-manager status --json`, and understand the observed result.

## Acceptance

- The owner README links to [Local CLI screenshot](quickstart.png) and distinguishes local discovery from the practical workflow.
- Read the implemented-operation list, including `available` and `audit-skills`.
- State changes and any provider prerequisites are stated beside their commands.

## DEP-STORE-01 requirements

- Inventory the source checkout behind each installed plugin by joining Total Recall's installed inventory and registered projects. Report exact declared specs, installed package versions, physical paths, and the layout. Identify separate installations of the same version, same-target shared links, ambiguous sources, missing installations and drift.
- Apply only to an explicitly chosen source checkout during an operator-confirmed maintenance window. Preserve authored dependency specs, npm lock bytes, existing runtime paths, and rollback archives. Require a proven shared host realpath and refuse any lock, graph, native runtime or active-use mismatch before the switch.
- Keep the shared layout on subsequent frozen pnpm installs through persisted project settings. Verify on disposable Mac mini fixtures. Production rollout and changes to other owners' installers require separate work.

Plugin Manager must direct skill source changes through Skill Manager and record the governing requirement and verified revision in the owning project.

Allow a selected migration to seed the first verified shared target for an exact Total Recall version. Require the same lock and native runtime verification. Refuse first provisioning while a shared target for that version is active and keep the existing explicit target workflow available. Keep the prior tree recoverable and allow explicit finalization only for a recorded rollback whose owner still resolves the exact verified target.

## Home console and SSSS block requirements

- Give operators a single Home for installed inventory, bundled and peer discovery, and skill and dependency audits. Show live skill compliance and return operation results through the existing plugin command bridge.
- Support inventory refresh and updates, installed plugin filtering, inspection and activation, catalog search, and on-demand audits. Installed plugin rows depend on a structured inventory response, as recorded in A-007.
- Package the owner design tokens and three composable blocks: `plugin-inventory`, `plugin-store-lifecycle`, and `plugin-audits`. Their operation lists must collectively cover all 26 declared commands and each block must support the page and right surfaces.
- Verify the default owner suite and the manifest, Home, design and block contracts with `record.mjs --home`. Check the installed row workflow against actual CLI response data when verifying Home interaction.
