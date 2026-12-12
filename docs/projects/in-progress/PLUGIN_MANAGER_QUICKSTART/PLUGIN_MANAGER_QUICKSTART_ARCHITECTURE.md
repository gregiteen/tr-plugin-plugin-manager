# PLUGIN_MANAGER_QUICKSTART — Architecture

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
