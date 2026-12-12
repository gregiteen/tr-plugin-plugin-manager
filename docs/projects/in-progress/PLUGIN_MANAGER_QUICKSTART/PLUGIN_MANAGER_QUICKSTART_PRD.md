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


## PM-REPO-01
Plugin Manager create defaults to private GitHub provisioning, with explicit --local-only for offline scaffolds and --public for intentional public repositories. Fail before provisioning when GitHub identity cannot be verified. Reuse Core scaffold and its existing GitHub adapter; never publish code implicitly.
