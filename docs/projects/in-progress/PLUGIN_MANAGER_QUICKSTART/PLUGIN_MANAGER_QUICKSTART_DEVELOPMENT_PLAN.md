# PLUGIN_MANAGER_QUICKSTART — Development Plan

## PM-CQ-LIFECYCLE-01

Expose --release-receipt on audit-lifecycle and manifest, test valid and rejected owner responses, verify installed CLI. Mandatory publish enforcement belongs to the Core release gate and remains separate.

## PM-INSTALL-TIMEOUT-02

Extend manifest regression to install and update. Qualify version 0.1.3 and verify actual remote install exits and exact source/hash independently.

## Cross-owner AI control integration — 2026-12-17 (IC-v2)

**Proposed interfaces:** IC-03/08. Shared research design: `tr-plugin-ai-safety:research/ai-control-integration-20261217.md` (SHA-256 `f4eb1188083a6fad1fa4992cba21f0324352a68176a0368a95728a4e4e49bf98`).

Extend lifecycle audit and isolated packed install with provenance/negative drift. Independent app scaffolds preserved; no broad repin/install.


> **Project Prefix**: `PLUGIN_MANAGER_QUICKSTART`
> **Kanban State**: 🏗️ In Progress
> **Author**: Codex
> **Date**: 2026-11-21
> **Based on audit**: PLUGIN_MANAGER_QUICKSTART_AUDIT.md (Complete, unborn main working tree)

---

1. Record the owner README baseline and verify the installed namespace.
2. Capture `total-recall plugin-manager status --json` and keep [Local CLI screenshot](quickstart.png) inside this project.
3. Add the safe first workflow and the practical workflow to the owner README.
4. Check the relative links, evidence file and local Git diff. Leave the change for local review.

## DEP-STORE-01

1. Record the live Mini inventory and package-manager, native and core installer baselines.
2. Implement the read-only inventory and explicit per-owner migration commands. Declare effects and structured arguments in the manifest.
3. Stage and validate a frozen lock, shared package target and runtime. Preserve the legacy tree and original manifest with an atomic switch and check for active processes and concurrent changes.
4. Cover inventory provenance and ambiguity, lock drift, stage failure, busy checkout, atomic exchange, repeated frozen installs and preservation of the old tree. Run the owner suite and a disposable CLI fixture on the Mini. Record any npm-only callers for the coordinator.

Update the Plugin Manager skill through the installed Skill Manager export, preview and apply sequence. Verify the new revision, the stored source and the matching plugin declaration.

Exercise first provisioning with an empty global virtual store and use the resulting realpath for a compatible second owner. Check competing provisioning, wrong graphs, failed staging, rollback identity checks and safe finalization in disposable CLI fixtures. Use `npm test` on the Mini while the machine-wide quality gate is held. Checkpoint the verified owner source locally and leave rollout to a separate maintenance window.


## PM-REPO-01
1. Test private-default, explicit local-only, conflicting flags and help behavior. 2. Fix Core placeholder and authenticated identity handling; test offline without network. 3. Verify installed owner and record any Auth-to-GitHub CLI handoff/release blocker.

## Mandatory creator lifecycle
Update creator forwarding and help; test private/public/offline flag paths, run owner gates and integrate with Core source. Keep publication explicit.


## PM-CREATE-TIMEOUT-01
Set a ten-minute operation-specific deadline within the existing manifest maximum. Add a manifest regression test. Run owner tests and plugin compliance; separately verify full live provisioning against released Core and authenticated GitHub, without creating a duplicate Shopping repo.

## Packaged creator acceptance
Fresh-brain and archive CLI tests passed; retain as repeatable creator regression. Verify a clean dependency installation and complete exact-revision Core gate before release.

## Fresh runtime dependency acceptance
Fresh dependency-install and packed CLI acceptance verified. Full clean revision Core gate and upgrade propagation still required.


Prepublication blocker: synchronize the owner help correction into the bundled projection at a reviewed owner revision, verify the actual Core help audit and retain the owner regression. Owner test suite 28 pass, 2 opt-in skips. No live provisioning or publication in this check.

## Creator owner version and upgrade acceptance
Owner version coherence, default restoration and package checks verified. Full exact-revision release gate remains pending. Git-linked owner upgrades retain explicit source ownership.

## Lifecycle audit owner verification
Audit regression and real read-only CLI verification passed. Resync canonical Plugin Manager bundle and verify pins. Full Core quality lock remains owned by an active check, do not steal.

## PM-REPO-02
Add terminal-only resume-private command, test delegation and failures, execute real Shopping preview and apply only the reviewed private plan. Verify origin through Git Auth and lifecycle audit. Keep source commit and distribution separate.


## PM-DOC-NAMING-01 — 2026-12-17
Patch only document selection and add regression for plain five-doc sets, normalized prefixes, and missing/empty preferred tracker. Run focused lifecycle tests and real MediaMix audit; retain concurrent owner changes.


### 2026-12-17 — Manifest Home audit
Manifest Home audit regression added: valid .mjs accepted; missing and outside-checkout symlink rejected. Focused lifecycle tests 15/15; actual Code Quality Home audit passed. Retain other owner work and qualify full release separately.


## 2026-12-17 — External dependency-store placement
7 focused dependency tests passed, one real owner integration fixture skipped; plugin contract passed. Qualify cross-volume projection and complete real inventory before invoking any migration on production checkout. Do not assert quiescence from absent process evidence alone. Record rollback and finalization separately.

## PM-SKILL-AUDIT-01 — 2026-12-18
1. Add `test/audit-skills.test.mjs` covering compliant plugin, missing `manifest.skills`, dangling declared path (`missingSkillFiles`), and stray root `SKILL.md`.
2. Add `skills` declaration to `tr-plugin-pi` manifest (existing `skills/pi/SKILL.md`).
3. Verify `audit-skills --json` → 69/69, `plugin info pi` Valid, `plugin-check` passed, full code-quality exit 0.
4. Record the skill declaration decision in `tr-plugin-pi` (no project brain there yet; follow-up to register it).
