# PLUGIN_MANAGER_QUICKSTART — Development Plan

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

## Home console and SSSS block delivery

1. Update the native Home console around installed inventory, discovery and audits, and define the console's palette, buttons, rows, status indicators and detail boxes in `DESIGN.md`. Delivered in `06170ef`.
2. Add the inventory and activation, Store lifecycle, and audit blocks. Bind all 26 manifest operations across `plugin-inventory`, `plugin-store-lifecycle`, and `plugin-audits`, with each block targeting the native Home panel. Delivered in `06170ef`.
3. Check the owner suite with `npm test`. Run the Plugin skill's `record.mjs . --home` with `TOTAL_RECALL_BIN` set to the checkout's binary so the verifier can load the manifest contract. Compare each validated block's operations with the manifest and record the observed counts in the tracker.
4. For A-007, use a structured installed inventory response for the Installed view and verify filtering, inspection and activation against that response in an authenticated Home preview.
