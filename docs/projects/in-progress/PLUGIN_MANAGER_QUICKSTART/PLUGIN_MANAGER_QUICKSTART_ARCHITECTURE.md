# PLUGIN_MANAGER_QUICKSTART — Architecture

## PM-CQ-LIFECYCLE-01

Delegate to Code Quality report --release-receipt ID --json in the resolved checkout. Return a separate releaseEvidence check and releaseEvidenceVerified field; normal scaffold audits remain backward compatible.

## PM-INSTALL-TIMEOUT-02

Use the existing per-operation manifest deadline (600000 ms) for install/update. Preserve the Core installer, process supervision, verified identity and rollback semantics.

## Cross-owner AI control integration — 2026-12-17 (IC-v2)

**Proposed interfaces:** IC-03/08. Shared research design: `tr-plugin-ai-safety:research/ai-control-integration-20261217.md` (SHA-256 `f4eb1188083a6fad1fa4992cba21f0324352a68176a0368a95728a4e4e49bf98`).

Plugin Manager install/lifecycle/admission; Core loader; Auth credentials; SSSS wire; Code Quality gates.


> **Project Prefix**: `PLUGIN_MANAGER_QUICKSTART`
> **Kanban State**: 🏗️ In Progress
> **Author**: Codex
> **Date**: 2026-11-21
> **Based on audit**: PLUGIN_MANAGER_QUICKSTART_AUDIT.md (Complete, unborn main working tree)

---

## Ownership

The plugin manifest and installed CLI define the command surface. The owner README documents it. The observed output is rendered locally into one evidence asset, [Local CLI screenshot](quickstart.png).

## Boundaries

The installed Plugin Manager delegates common operations to Total Recall core. `available` covers bundled sources. Search and mesh or Store operations can contact other services. Installation, updates, publishing and sharing are separate state-changing actions.

The delivery changes documentation and evidence files. It leaves the plugin runtime, installed bundle, and generated wiki allocation under their existing owners.

## DEP-STORE-01 dependency ownership

`dependency-audit` uses Total Recall's installed plugin inventory and registered project paths. A validated local source recorded by the plugin takes precedence. A registered standalone checkout requires a matching owner manifest and Git root. Canonical paths collapse aliases, and competing candidates are reported explicitly. Installed plugin runtime paths remain inventory evidence for active-use detection.

`dependency-migrate` accepts one plugin ID and its expected canonical checkout, plus the expected realpath of a proven host in the machine's pnpm store. A preview reads only. Apply requires an operator-confirmed maintenance window, a checkout lock, and open-file/process checks immediately before the switch. Stage a same-parent project so pnpm's relative links and shims retain their geometry after the move. Import npm's lock and compare the package tarball integrities and dependency edges, then install with the frozen pnpm lock. Keep the host package version, preserve the npm lock as evidence, probe the candidate's ESM and native libraries and compare its realpath with the approved target.

Persist an exact package manager and workspace configuration selecting pnpm's isolated global virtual store with hard-linked store content. Preserve flat npm overrides in the workspace configuration and retain npm lock bytes. Take the Core update lock for the checkout and a lock for the shared host version. Exchange staged and existing `node_modules` atomically, retaining the prior tree and original manifest together in the rollback directory. Verify the prior directory inode during recovery, including if the exchange helper fails after switching. Apply requires `lsof`, Python 3, and filesystem support for the native directory exchange. Core's updater and npm-only installers remain rollout gates.

Skill Manager owns the canonical skill update and revision receipt. Plugin Manager continues to verify that the installed plugin declares the matching skill in its manifest.

`--provision-first` takes the existing checkout and version locks before checking for an active shared target. Discover the candidate realpath only after lock import, parity validation and frozen installation. Recheck the active inventory and probe the staged and exchanged projections. Record the canonical stage and original tree identity, approved shared realpath and verified pnpm lock in a receipt after the active probe passes. `dependency-finalize` requires that receipt for the selected owner and confirms its live layout, graph and runtime under the same locks before removing the recorded archive.

Verify the stage's pnpm store registration and register the final checkout path during the transaction. Remove the stage entry after the active runtime probe. An automatic restore removes any owner registration created by that transaction. Finalization checks that the live checkout is still registered for store pruning.


## PM-REPO-01
Plugin Manager normalizes creation intent and delegates to Core. Core owns local scaffold, Git initialization and GitHub creation; authenticated account and remote identity must be verified, and no placeholder origin is valid. Existing Git/Auth ownership remains unchanged.

## Mandatory creator lifecycle
Plugin Manager forwards --managed-lifecycle to Core; Core coordinates canonical brain, required SSSS validation and PM/Code Quality owner provisioning.


## PM-CREATE-TIMEOUT-01
Plugin Manager owns the create subcommand's timeout declaration. Core runner resolves the existing timeout_ms contract and retains process supervision. The managed Core creator remains the only provisioning implementation; no second scaffold path or global timeout change.

## Packaged creator acceptance
Core defaults bootstrap Project Manager and Plugin Manager into one shared brain. Integration fixture uses disposable brain, real packaged bin and isolated PATH; optional owner override is development-only.

## Fresh runtime dependency acceptance
The packed runtime fixture uses a separate temporary npm dependency tree, with exact Core lock and package script approvals. Existing developer dependencies are not linked in fresh mode.


Help is resolved in the Plugin Manager dispatcher before any operation or delegate. Descriptions and declared arguments come from the owner manifest. The handler does not spawn a child or inspect installed plugin state for help. Non-help dispatch is unchanged.

## Creator owner version and upgrade acceptance
Core retains the existing version-aware shared default refresh and pinned owner projection; no additional installer or per-project dependency copies.

## Lifecycle audit owner verification
Read-only owner probes use the resolved checkout as cwd and parse JSON; unavailable or negative SSSS/quality reports fail. No duplicate SSSS validation or gate implementation in Plugin Manager.

## PM-REPO-02
Use lifecycle audit to resolve the installed owner checkout and verify registered brain/SSSS and skill contract. Delegate exact name and reviewed revision to total-recall git provision-private in that checkout. Git/Auth own remote identity and credentials. Resume does not supersede push or release gates.


## PM-DOC-NAMING-01 — 2026-12-17
Align lifecycle document selection with Project Manager's case-insensitive regular-file lookup and prefix precedence, while retaining realpath confinement. This does not change project readiness or release verification.


### 2026-12-17 — Manifest Home audit
checkHomeUi resolves the manifest panel module via existing confined-file checks and records homeModule and hasHomeModule; hasHomeJs remains a compatibility field, not an acceptance requirement.


## 2026-12-17 — External dependency-store placement
globalVirtualStore resolves the canonical Core storage policy and explicit pnpm --store-dir. Both staged and live dependency projection directories remain on the checkout filesystem for atomic exchange; package contents and global virtual-store links are on the configured store. Preserve before/after runtime verification and registration. Audit child timeout now 120s and enclosing manifest 300s.

## PM-SKILL-AUDIT-01 — 2026-12-18
`auditSkills` reads each installed plugin's `plugin.json`, requires `manifest.skills` to be a non-empty array, and resolves every entry's `path` within the plugin directory. A failed entry contributes its `id` to `missingSkillFiles`; compliance is `hasSkillsArr && missingSkillFiles.length === 0`. Root `SKILL.md` is not consulted. The text output lists `manifest.skills`, `SKILL.md`, and `missing=[...]` for failures. Test fixture points `HOME` at a temp dir holding `.agent/skills/total-recall/plugins/<id>/plugin.json` plus skill files.
