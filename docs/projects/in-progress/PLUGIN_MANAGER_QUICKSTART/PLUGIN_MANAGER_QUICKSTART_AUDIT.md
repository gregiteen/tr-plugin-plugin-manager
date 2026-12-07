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

---

## Phase 1 code-vs-docs re-audit (2026-12-07)

### Scope and live verification baseline

Audited the full repository in this checkout against all five `PLUGIN_MANAGER_QUICKSTART` project documents:

- Entry points and runtime modules: `cli.mjs`, `dependency-inventory.mjs`, `dependency-lock.mjs`, `dependency-migration.mjs`
- Manifest, package config, and skill: `plugin.json`, `package.json`, `package-lock.json`, `skills/plugin-manager/SKILL.md`, `README.md`, `DESIGN.md`, `.agent/skills/code-quality/config.json`
- UI surface: `ui/home.js`, `ui/chunks/plugin-audits.md`, `ui/chunks/plugin-inventory.md`, `ui/chunks/plugin-store-lifecycle.md`
- Tests: `test/manifest.test.mjs`, `test/dependency-store.test.mjs`

Live checks executed in this checkout (Node v26.14.0, `total-recall-brain@3.52.20`, `@gregiteen/ssss-cli@0.14.8`):

- `npm test` (`node --test test/*.test.mjs`): exited 0 — **8 passed, 0 failed, 1 skipped** (`first provision, compatible migration and scoped finalization through Total Recall` skips when `TR_DEPENDENCY_FIXTURE_ROOT` is unset).
- `node -e 'import("./cli.mjs")...'` for `status --json` and `--help`: exited 0; confirmed 28 entries in `IMPLEMENTED` plus `status`.
- `npm run validate` (`ssss conformance --engine`): passed 24/24 fixtures, 12/12 semantic checks, 128/128 SSSS 0.9 kernel/adapter/UI checks, and 42/42 bundle/provisioning checks; CLI smoke conformance hit sandbox loopback restriction (`connect EPERM 127.0.0.1`).
- `total-recall code-quality plugin-check`: blocked by sandbox filesystem boundary (`EPERM` on `~/.agent/skills/total-recall/memory-vault/system/plugins/code-quality.md`).
- `git rev-parse HEAD`: blocked by sandbox worktree `.git` pointer outside the checkout; the recorded header hash (`2caa2e20d5d07c50628d05251f4f0c7cf46d4556`) predates the UI surface, `dependency-finalize`, `--provision-first`, and `3.52.20` update, so it is stale.

### Findings register (owner-closable)

| ID | Severity | Finding | Evidence | Impact | Disposition |
| --- | --- | --- | --- | --- | --- |
| A-007 | P1-high | `cli.mjs` and `plugin.json` disagree on subcommands, router pattern, and `reuse.commands` | `cli.mjs:14-19` implements `bricks`, `copies`, and `replacements`, which `plugin.json:39-93` and `ui/chunks/*.md` omit. `plugin.json:27-30` (`gate.router.pattern`) omits 18 implemented subcommands (`status`, `library`, `chunks`, `available`, `peers`, `search`, `remove`, `on`, `off`, `on-use`, `share`, `unshare`, `publish`, `monetize`, `license`, `bricks`, `copies`, `replacements`). `plugin.json:8-11` has `reuse.commands: []`, contradicting Audit line 95 claiming reused inventory operations were recorded. | Command discovery, router matching, and manifest reuse metadata drift from the actual CLI. | Align `plugin.json` (`cli.subcommands`, `gate.router.pattern`, `reuse.commands`), `ui/chunks/*.md`, and `cli.mjs`, and add a manifest-to-CLI parity test. |
| A-008 | P1-high | `ui/home.js` expects an `audit-skills --json` payload shape (`plugins` array) that `cli.mjs` never returns | `ui/home.js:107-111,189-193,228-244` reads `this._audit?.plugins` to render interactive `plugin-row` controls (`Inspect`, `On`, `Off`, `SKILL ok/missing` pills). `cli.mjs:55` returns `{ ok, total, compliant, missing }` without a `plugins` array. Also `ui/chunks/plugin-audits.md:13` lists `dependency-migrate` and `dependency-finalize`, but `ui/home.js` wires neither. | Installed tab always falls back to raw `<pre>` text; per-plugin interactive controls in `ui/home.js` are unreachable dead paths. | Fix the data contract between `ui/home.js` and `cli.mjs` (or parse `list --json` / include `plugins` in `audit-skills --json`) and add UI contract tests. |
| A-009 | P1-high | `skills/plugin-manager/SKILL.md` is stale relative to implemented `DEP-STORE-01` CLI and `README.md` | `skills/plugin-manager/SKILL.md:20` documents `dependency-migrate` only with `--shared-host` and omits `--provision-first` and `dependency-finalize`, both implemented in `cli.mjs:102-143`, `dependency-migration.mjs:261-446`, `plugin.json:64-92`, and `README.md:29-35`. `SKILL.md:3,21` also omits 16 delegated subcommands. | Agents loading the skill miss first-target provisioning and rollback finalization workflows. | Update the canonical skill through Skill Manager (per rule 2) and record the new revision in the tracker. |
| A-010 | P2-medium | `cli.mjs` `audit-skills` bugs: hardcoded plugin directory, permissive `hasSkillFile` check, and ignored `--help` | `cli.mjs:31` hardcodes `~/.agent/skills/total-recall/plugins` instead of honoring `TR_RUNTIME_PLUGINS_DIR`/`AGENT_DIR` (unlike `test/dependency-store.test.mjs:171`). `cli.mjs:47` checks `fs.existsSync(path.join(full, s.path || ""))`, which resolves to `full` (always true) if `s.path` is empty or `.`. `cli.mjs:153,175` routes `audit-skills --help` into `auditSkills()`, executing the audit instead of printing usage. | `audit-skills` cannot be tested against isolated registries, can produce false-positive skill compliance, and lacks `--help` support. | Respect `TR_RUNTIME_PLUGINS_DIR`/`AGENT_DIR`, require a real file (not directory) for `hasSkillFile`, and handle `--help` in `auditSkills`. |
| A-011 | P2-medium | `dependency-migration.mjs` `already-shared` fast path skips pnpm store project-registration check and `cli.mjs`/`finalizeDependency` emit raw `ENOENT` on missing paths | `dependency-migration.mjs:278-284` verifies `sharedSettings` and `verifyRuntime` for `already-shared`, but omits the `registeredProject(projectRegistration(store, root), root)` check enforced in `finalizeDependency` (`dependency-migration.mjs:433-435`). `cli.mjs:123` and `dependency-migration.mjs:404` call `fs.realpathSync(...)` without existence handling. | An owner whose pnpm store registration was removed still reports `already-shared` and remains vulnerable to `pnpm store prune`; missing paths surface raw stack errors. | Verify store registration in the `already-shared` path and wrap missing-path checks with clear user-facing errors. |
| A-012 | P2-medium | Project documents are out of sync with the current repository inventory, host version, and metadata | `package.json:17`, `package-lock.json`, and `node_modules/total-recall-brain` are at `3.52.20`, while Audit, Tracker, and `test/dependency-store.test.mjs:12` still reference `3.52.19`. Audit Section 2 omits `dependency-*.mjs`, `skills/`, `DESIGN.md`, `ui/`, `test/`, and `.agent/skills/code-quality/config.json`. Architecture line 19 still claims the delivery leaves the plugin runtime unchanged. PRD/Architecture/Plan/Tracker headers still read `Date: 2026-11-21` and `unborn main working tree`, and Audit's `Audited commit` (`2caa2e20d5d07c50628d05251f4f0c7cf46d4556`) is stale. | Operators and agents reading the five-file suite receive contradictory scope, version, and baseline statements. | Update PRD, Architecture, Development Plan, and Tracker in subsequent phases to reflect the full runtime, UI, skill, and `3.52.20` baseline, and refresh `Audited commit` once HEAD is committed. |
| A-013 | P2-medium | Missing requirements and test coverage for UI surface, `cli.mjs`, `finalizeDependency`, and rollback/error paths | PRD has no acceptance criteria for `ui/home.js`, `ui/chunks/*.md`, or `DESIGN.md`, nor for `npmLockConfiguration` artifact constraints (`dependency-lock.mjs:32-35`). `test/manifest.test.mjs` has 2 minimal checks. `test/dependency-store.test.mjs` skips its only end-to-end test unless `TR_DEPENDENCY_FIXTURE_ROOT` is set, leaving `finalizeDependency`, `migrateOwner` rollback/recovery, `assertIdle`, `assertUnchanged`, `verifyWorkspaceScope`, `registerMigratedProject`, and `cli.mjs` untested in default `npm test`. | Regressions in CLI dispatch, UI contracts, and migration failure recovery pass `npm test` undetected. | Add PRD requirements for UI and CLI contracts; add self-contained unit tests for `cli.mjs`, `ui/home.js` contract, `ui/chunks/*.md`, `finalizeDependency`, and `migrateOwner` error/rollback paths. |
| A-014 | P2-medium | Tracker completion state and Action Log format conflict with remaining gates and unverified historical claims | `PLUGIN_MANAGER_QUICKSTART_PROJECT_TRACKER.md` marks every checkbox `[x]` across Phases 0–2 and `DEP-STORE-01`, yet keeps `Kanban State: In Progress` with uncompleted rollout dependencies listed only as prose bullets (`lines 38-43`). Action Log mixes a Markdown table (`lines 47-53`) with freeform bullets (`lines 55-75`). Live inventory claims (43/44 plugins, 33 physical copies at `3.52.19`, receipt `3a3a3bc8-...` on `9a79caa`) are historical 2026-12-03 snapshots unverified against `3.52.20`. | Tracker obscures open work and mixes closed owner tasks with external rollout blockers. | Normalize the Action Log, separate open owner-closable tasks (A-007–A-014) from external operator/cross-repo gates, and re-verify live `3.52.20` inventory before closing the project. |

### External operator and cross-repo gates (outside this owner repo)

The following `DEP-STORE-01` rollout dependencies recorded in the Tracker remain open external gates and cannot be closed solely inside `tr-plugin-plugin-manager`:

1. **Total Recall Core `src/core/plugin-store.mjs`**: honor the declared package manager and frozen lock for copied plugin hydration, updates, and replacements (currently npm-only).
2. **Total Recall Core `src/core/brain-updates.mjs`**: recognize validated pnpm global-store realpaths, preserve a usable tree on update failure, and keep workspace overrides synchronized with the SSSS pin.
3. **Metaharness `cloudroom/setup.sh`**: honor pnpm and frozen locks when bootstrapping opted-in owner checkouts.
4. **Fleet lock alignment & live maintenance rollout**: align conflicting transitive locks across plugin owners (e.g., Plugin Manager vs. Maps) at the current `3.52.20` host pin, and execute live migration/finalization during an operator-approved maintenance window.
5. **Machine-wide quality gates on the Mac mini**: re-run `npm run validate` (including CLI smoke conformance), `total-recall code-quality plugin-check`, and `TR_DEPENDENCY_FIXTURE_ROOT=... npm test` outside the sandbox against the live `3.52.20` environment.
