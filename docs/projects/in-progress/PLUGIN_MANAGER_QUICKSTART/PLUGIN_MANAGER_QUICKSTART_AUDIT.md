# PLUGIN_MANAGER_QUICKSTART — Audit

> **Project Prefix**: `PLUGIN_MANAGER_QUICKSTART`
> **Kanban State**: 🏗️ In Progress
> **Author**: Codex
> **Date**: 2026-11-21
> **Audit Status**: Complete
> **Audited commit**: 2caa2e20d5d07c50628d05251f4f0c7cf46d4556

---

## Process note

Audited the current working tree and the installed CLI help before editing the owner README. Existing repository changes remain separate.

## 1. Scope and method

Owner README, plugin manifest, command dispatch, and the quick-start paths below. Runtime changes, remote routes, credential storage and publishing are outside scope.

## 2. Inventory

`README.md` is the authored entry point. `plugin.json` declares the namespace and CLI capabilities. `cli.mjs` implements or delegates them. The generated OpenWiki tree is outside this change.

## 3. Runtime surface

`total-recall plugin-manager --help` is installed help. `total-recall plugin-manager status --json` is the checked first workflow. Background jobs and live adapters are outside this documentation change.

## 4. Data and state

The installed Plugin Manager delegates common operations to Total Recall core. `available` covers bundled sources. Search and mesh or Store operations can contact other services. Installation, updates, publishing and sharing are separate state-changing actions.

## 5. Integrations

Run `total-recall plugin-manager available --json` to list bundled plugin candidates. Run `total-recall plugin-manager audit-skills --json` to inspect installed manifests for declared skill files. The audit reports `total`, `compliant`, and `missing`. Compare the results before deciding which owner repo needs documentation.

## 6. Security and privacy

The screenshot presents selected local CLI output. Provider inputs, private paths, and credentials are excluded from capture. The Decision walkthrough uses a synthetic Markdown file.

## 7. Standing-rule conflicts

The repository instructions call for managed gates and full edit/test acknowledgement. The local-only boundary excludes dependency auto-provisioning and remote gates. The context capsule reported ready through the local Total Recall CLI.

## 8. Quality baseline

Connected Mac, installed Total Recall 3.50.3. `total-recall plugin-manager --help` exited 0 before edits. `total-recall plugin-manager status --json` exited 0. Read the implemented-operation list, including `available` and `audit-skills`. Full runtime suites, lint and vendor acceptance are outside the documentation check. See [Local CLI screenshot](quickstart.png).

## 9. Debt and dead code

The owner README needed a discoverable workflow with an expected result and clear effects. Runtime debt is outside this change.

## 10. Deploy and operations

Local documentation review only. Rollback consists of reverting the scoped README insertion and removing this new project folder after review.

## 11. Content and product fit

Compare bundled options with installed plugin skill coverage.

## 12. Findings register

| ID | Severity | Finding | Evidence | Impact | Disposition |
| --- | --- | --- | --- | --- | --- |
| A-001 | P1-high | First workflow lacked a single entry point and an expected result | Existing README and installed help | Operator cannot easily distinguish discovery from execution | Add the README quick start and local evidence |

## 13. Impact on the requested change

A-001 is addressed in the README and shared locally for review. The outcome covers documentation and the observed first workflow.

## 14. Decisions

Keep the existing README as the entry point. Keep executable examples scoped to the installed namespace. Reserve live verification for separate authorization.

## Completion checklist

- [x] Sections 1–14 recorded at the depth of the documentation change
- [x] Local CLI baseline recorded before editing
- [x] Finding assigned a disposition
- [x] Audit marked Complete

## DEP-STORE-01 live baseline (2026-12-03 UTC)

The installed Total Recall 3.52.19 Plugin Manager returned 43 installed entries. Joining `plugin-manager list --json` with `brain list --json` by the checked-out `plugin.json` ID, canonicalizing paths, and excluding the disposable Metaharness checkout, identified 33 distinct regular owner `node_modules/total-recall-brain` directories. All 33 had a 3.52.19 manifest pin, npm lock resolution, and installed package version. Four additional pinned owners (phone, stripe, text and tickets) lacked a directly installed host package. The Metaharness checkout has a separate 3.52.16 manifest, npm lock and installed tree. The live Plugin Manager owner checkout already carries the 3.52.19 pin.

| ID | Severity | Finding | Evidence | Impact | Disposition |
| --- | --- | --- | --- | --- | --- |
| A-002 | P1-high | Each of 33 owner checkouts resolves a distinct physical host directory | Installed inventory and project registry, checked against Git roots and package manifests | Repeated installations of the same host release on one machine | Add provenance-aware dependency inventory and explicit shared-store migration |
| A-003 | P1-high | Core dependency hydration honors the declared package manager, while plugin copy/replacement and Cloudroom bootstrap have npm-only paths | Core `src/core/ensure-dependencies.mjs`, core `src/core/plugin-store.mjs` and Metaharness `cloudroom/setup.sh` | npm-only refresh can recreate physical copies or discard a staged layout | Report owner follow-ups before rollout |
| A-004 | P1-high | Matching the host version alone does not prove a matching dependency graph or usable runtime | pnpm import documentation and Mac mini manifest-only pilot | Import can change transitive versions or peer edges. A shared realpath can also mask a missing native build | Compare the locked graphs, require the approved shared realpath, and verify runtime before switching |
| A-005 | P1-high | Core's dependency updater rejects legitimate package realpaths outside the owner's `node_modules` | `src/core/brain-updates.mjs` checks that prefix both before installing and after resolving package realpaths. The disposable Maps projection returned 3.52.19 and failed that prefix predicate | An hourly update can reinstall a current tree, then fail verification. The updater also changes npm override pins without updating the pnpm workspace override | Core must recognize validated global-store targets, keep override pins synchronized, and stage updates before rollout |
| A-006 | P1-high | The live Plugin Manager owner and Maps lock different host dependency graphs at the same 3.52.19 pin | Mac mini manifest-only imports verified 419 locked pairs for Plugin Manager and 418 for Maps. The first mismatch is `total-recall-brain > @simplewebauthn/server > @peculiar/asn1-android` at 2.11.1 and 2.11.0, respectively | pnpm uses different shared realpaths for the two graphs | Align conflicting owner locks deliberately before migrating them to the same target |

The Mac mini runs Node 25.9.0 and pnpm 12.4.1. The manifest-only owner pilot used the existing pnpm content-addressable store, its global virtual store, and hard links. Node ran the 3.52.19 CLI directly and successfully executed an in-memory SQLite query and a bcrypt hash. The pnpm global store keys packages by dependency graph, and Node launched outside pnpm does not receive its hoisting hooks. Frozen install protects the converted lock from further changes. Verify conversion separately from the runtime probe. [pnpm global virtual store](https://pnpm.io/settings/node-modules#enableglobalvirtualstore), [pnpm import](https://pnpm.io/cli/import), [pnpm frozen installs](https://pnpm.io/cli/install).

Baseline owner suite passed 2 of 2. The configured full quality run returned busy with live machine-wide lock PID 5039. The project audit checker found the older document had no audited commit hash. Manifest reuse validation found no declared reuse for the already-delegated operations. The owner change records the current commit and the reused inventory operations.

The candidate audit resolved 41 owner checkouts from 43 installed entries and reproduced the 33 physical targets at 3.52.19. Apify and X API had no attributable owner checkout in either inventory. Core's normal dependency hydration installed a fresh Maps projection using `pnpm install --frozen-lockfile` and resolved the same approved store target. Copied plugin installs and updates still use npm in Core `plugin-store.mjs`. Metaharness `cloudroom/setup.sh` separately bootstraps owner directories with npm.

### Skill Manager ownership

Plugin Manager's primary skill directs agents to run a separate Core skill registration command after a skill change. Skill Manager's live export now resolves the Plugin Manager skill to its registered canonical source checkout. Greg directs skill updates through Skill Manager.

The shared Maps and Translator pilot target no longer exists in the Mini's pnpm store. The current migration command requires an existing `--shared-host` and cannot safely seed the first target itself. A completed migration also retains the previous dependency tree until a separate cleanup step.

The current installed CLI resolves 42 owner checkouts from 44 plugin entries. At 3.52.19 it reports 33 physical targets, none in the global virtual store. Maps and Translator each resolve a current direct npm copy. The pnpm import documentation confirms that import can change resolutions, so the existing parity check still gates installation. [pnpm import](https://pnpm.io/cli/import)

An isolated pnpm 12.4.1 migration registered the same-parent staging directory in the store's `projects` registry. After the exchange, that registration points to the old npm tree. pnpm's prune traversal uses those project links, so the active owner needs its own registration before the stage registration is removed. [pnpm 12.4.1 project registry](https://github.com/pnpm/pnpm/blob/v12.4.1/pnpm/crates/store-dir/src/project_registry.rs)

## Home console and SSSS coverage audit (2026-12-03 UTC)

Commit `06170ef` upgraded the [native Home console](../../../../ui/home.js) with Installed, Discover & Peers, and Audits & Dependencies views. The console adds skill coverage, inventory refresh and update controls, installed plugin inspection and activation controls, catalog search, bundled and peer listings, and an on-demand dependency audit. The commit also expanded the [owner design tokens](../../../../DESIGN.md) and added three [SSSS blocks](../../../../ui/chunks/) for inventory and activation, Store lifecycle and sharing, and skill and dependency audits.

The validated block operation lists contain 9, 13, and 4 commands respectively. Their union matches all 26 operations declared in the [manifest](../../../../plugin.json). Each block supports the page and right surfaces and binds the native `home` panel. This establishes coverage of declared operation metadata. The native panel exposes a subset of those operations as controls.

| ID | Severity | Finding | Evidence | Impact | Disposition |
| --- | --- | --- | --- | --- | --- |
| A-007 | P2-medium | The Installed view reads `audit-skills` response field `plugins` | [Home](../../../../ui/home.js) and [CLI handler](../../../../cli.mjs). The response contains `ok`, `total`, `compliant`, and `missing`. | The view falls back to raw `list` output. Filtering and per-plugin controls depend on structured rows. | Record the response contract and keep interactive row verification open. |

The implementation handoff reports `npm test` at 8/8 and `record.mjs --home` at 11/11. The Mac mini checkout rerun passed all eight default tests, with zero failures and one optional Maps/Translator fixture skipped. The available Home verifier passed 10 of 10 checks with zero failures and warnings when pointed at the checkout's Total Recall binary. It checked the manifest contract, Auth declaration, native Home, owner design, each block, and complete operation coverage. The historical 11/11 count could not be independently reproduced with the available verifier. Browser interaction was outside this documentation review.
