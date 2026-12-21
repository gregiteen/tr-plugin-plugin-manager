# PLUGIN_MANAGER_QUICKSTART — PRD

## PM-CQ-LIFECYCLE-01

Allow explicit named release evidence audit. Require Code Quality recorded exact committed receipt with complete gate coverage; missing, stale or failed evidence must fail that check. Do not infer deployment or publication.

## PM-INSTALL-TIMEOUT-02

Install and update must allow bounded multi-stage dependency hydration and post-install inventory refresh; keep the quick-operation default for unrelated reads. Timeouts are failures, not success receipts.

## Cross-owner AI control integration — 2026-12-17 (IC-v2)

**Proposed interfaces:** IC-03/08. Shared research design: `tr-plugin-ai-safety:research/ai-control-integration-20261217.md` (SHA-256 `f4eb1188083a6fad1fa4992cba21f0324352a68176a0368a95728a4e4e49bf98`).

Exact schema/capability/owner identity, source/build/lock/artifact and isolated install/rollback; reject mismatch/unreviewed privilege expansion.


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

## Mandatory creator lifecycle
Every managed create must request strict lifecycle even in local-only/no-install mode; incomplete local provisioning must not create a remote or report release readiness.


## PM-CREATE-TIMEOUT-01
The create operation must declare a provisioning-appropriate deadline using the existing manifest timeout contract, rather than inherit the 30-second quick-operation default. Preserve the global runner's bounded execution and explicit failure semantics. Do not publish or silently retry partial repository creation.

## Packaged creator acceptance
Managed creation must work through the real CLI runner in an empty shared brain and from the shipped Core payload, not merely owner-linked development sources.

## Fresh runtime dependency acceptance
Require fresh locked runtime dependency installation and actual native smoke tests before declaring creator distribution ready.


Every declared Plugin Manager operation must answer --help and -h before executing, including delegates, even if a downstream Core version cannot answer operation-specific help. Help is read-only discovery and must not require credentials or installed providers.

## Creator owner version and upgrade acceptance
Creator runtime upgrades must advance coherent owner package, manifest and root lock versions so older copied defaults receive the new behavior.

## Lifecycle audit owner verification
Lifecycle audit must require a registered brain, healthy canonical SSSS skill and scaffold, and at least one configured Code Quality gate. Missing owner evidence fails closed; configured gates do not certify that tests passed.

## PM-REPO-02
Resume existing registered, globally linked plugin by exact ID, preview/apply private origin through Git owner. Refuse invalid checkout, missing registered brain, mismatched owner name, and incompatible or stale plan; no duplicate checkout, re-scaffold, public repository or push.


## PM-DOC-NAMING-01 — 2026-12-17
Accept Project Manager's existing canonical filename variants without requiring duplicate documents. Preserve selection precedence, reject missing/empty files and require a real tracker Action Log.


### 2026-12-17 — Manifest Home audit
The lifecycle audit resolves the native Home from manifest ui.home and its declared panel module, supporting relative .js and .mjs files. Missing or escaping modules fail closed. Filename-specific presence is informational only.


## 2026-12-17 — External dependency-store placement
Dependency migration must honor Core's verified dependency-storage policy, not ambient package-manager configuration. Reject a pnpm store outside the configured root. Keep exact lock graph/native runtime verification, quiescence checks and rollback. Separate-volume source and store support must be proven with an actual fixture before fleet migration.

## PM-SKILL-AUDIT-01 — 2026-12-18
`audit-skills` must treat a plugin as compliant only when its manifest declares a non-empty `skills` array and every declared skill path resolves to an existing file on disk. A stray root `SKILL.md` without a manifest declaration is not compliance. The audit must report `missingSkillFiles` for declared paths that do not resolve. Each plugin ships its own skill; the bundled set is the curated kernel-plus-infrastructure set, not every installed plugin.
