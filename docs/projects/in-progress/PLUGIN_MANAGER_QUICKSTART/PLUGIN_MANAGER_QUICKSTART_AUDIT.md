# PLUGIN_MANAGER_QUICKSTART — Audit

## PM-CQ-LIFECYCLE-01

Lifecycle audit checks that quality gates are configured, not that an exact committed release passed. Keep scaffold readiness distinct from release qualification.

## PM-INSTALL-TIMEOUT-02

Both cloud and MacBook 0.1.2 installs returned runner timeout after 30000 ms despite independent exact commit/hash verification and live status. The install/update manifest entries omit timeout_ms; Core runner uses the quick-operation default.

## Cross-owner AI control integration — 2026-12-17 (IC-v2)

**Proposed interfaces:** IC-03/08. Shared research design: `tr-plugin-ai-safety:research/ai-control-integration-20261217.md` (SHA-256 `f4eb1188083a6fad1fa4992cba21f0324352a68176a0368a95728a4e4e49bf98`).

Frozen graph and manifest parity do not establish trusted loaded code or actual effects.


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


## PM-REPO-01 repository initialization
AI Safety Lab had no origin. Core already supports --github but Plugin Manager did not enable it. GitHub CLI session is absent even though Total Recall Git/Auth works; no implicit credential export or public repository is authorized. Core placeholder OWNER must be removed at its source.

## Mandatory creator lifecycle
Creator delegates to Core but previously did not request mandatory local provisioning; CLI optional, no-install skipped brain and docs absent. PM now owns provision hook.

## Creator implementation evidence
Plugin Manager always forwards --managed-lifecycle and verifies installed Core advertises it before mutation. Owner tests 25 pass/1 pre-existing fixture skip. Source Core focused suite 35 pass; local installed Core currently older and rejects managed create until coordinated release. Private GitHub policy unchanged.


## PM-CREATE-TIMEOUT-01 (2026-12-17)
Shopping's managed create was killed after 30 seconds, before origin setup. The create manifest has no operation timeout; Core plugin-runner therefore applies DEFAULT_TIMEOUT_MS=30000. Provisioning and inventory compilation are multi-stage and can exceed that bound. Core source 3.52.28 includes managed-lifecycle; installed 3.52.27 does not advertise it. The root-resolution and generated-version repairs are tracked in Core CREATOR-ROOT-01.

## Packaged creator acceptance
Empty shared brain integration and packed Core archive verification both passed. Actual CLI runner delegated through installed Plugin Manager to the matching Core executable with isolated PATH and HOME. No preinstalled owner or external source link. Both managed repositories had registered brains and five documents; no global fixture runtime link. Packed test reused existing Core node_modules to avoid redundant dependency installation; not a fresh npm install.

## Fresh runtime dependency acceptance
Fresh runtime acceptance passed PID 14082, exit 0, 27.19s. First attempt ENOTCACHED on omitted development metadata; corrected fixture copies exact Core package-lock into packed payload and runs npm ci --omit=dev --omit=optional --prefer-offline. Native SQLite query and bcrypt compare passed. Empty-brain default provisioning and actual Plugin Manager CLI delegation passed. No persistent test install or live dependency changes.


2026-12-17 — Core prepublication help audit: 22 Plugin Manager commands failed because the dispatcher forwarded help into executable operations or delegated to Core. Owner help now returns manifest-derived usage before any operation. Test covers every declared subcommand with both help flags, empty PATH and isolated HOME. Owner suite: 28 passed, two explicit fixture skips, zero failures. Bundled projection and full Core audit require separate verification.

## Creator owner version and upgrade acceptance
Owner runtime versions advanced: Project Manager 0.2.7 and Plugin Manager 0.1.1. Owner suites 62/62 and 27/29 (2 optional skips); required-plugin suite 15/15, including restoration of both prior owner versions and missing runtime files without project-local duplicates. Package compatibility 16/16.

## Lifecycle audit owner verification
Previous lifecycle audit treated a directory or skill as sufficient SSSS evidence and did not inspect configured quality gates. New audit asks the SSSS status and Code Quality gate-list owners in the selected checkout. Focused audit 13/13 passed. Real Plugin Manager audit verified canonical SSSS and all three configured gates; only dirty Git status fails.

## PM-REPO-02 resume existing scaffold
Existing managed create cannot resume a registered plugin without origin and requires a separate gh identity despite working shared Git/Auth. Git owner now implements provision-private (private empty repo only, exact authenticated account, revision review and no push). Plugin Manager must delegate to this owner and preserve the existing scaffold.


## PM-DOC-NAMING-01 — 2026-12-17
MediaMix exposed a false negative: Project Manager reads all five unprefixed files with no missing docs, while lifecycle-audit reports five missing prefixed files. Source inspection confirms the owner resolver also supports normalized prefixes and legacy tracker/dev-plan aliases. Preserve nonempty file and Action Log checks.


### 2026-12-17 — Manifest Home audit
Home audit hardcoded ui/home.js and rejected the valid manifest-declared Code Quality ui/home.mjs. Live regression isolated the false negative. Keep actual module confinement and missing-file rejection.


## 2026-12-17 — External dependency-store placement
Live dependency audit failed at a 30-second child CLI timeout. Source also resolved pnpm's ambient store and rejected a separate-volume global store. Mini workspace measured 62,079,912 KiB; registered cleanup found zero remaining checkout candidates. Existing shared external store has 3.3 TiB available.

## 2026-12-18 — audit-skills strictness and pi skill declaration (PM-SKILL-AUDIT-01)

Greg asked whether all plugin skills ship with their plugins and what the bundled plugin list should be. Evidence gathered before editing: `total-recall plugin available` returned 16 bundled plugins, each declaring `skills[]` in `plugin.json` and shipping `skills/<id>/SKILL.md`; `total-recall plugin-manager audit-skills` returned 68/69 compliant with one gap, `pi` (`manifest.skills=false`, root `SKILL.md=false`), even though `tr-plugin-pi` already has `skills/pi/SKILL.md`.

Audit found two defects at the source:

| ID | Severity | Finding | Evidence | Impact | Disposition |
| --- | --- | --- | --- | --- | --- |
| PM-AUDIT-SKILLS-01 | P2-medium | `auditSkills` accepted a plugin with no `manifest.skills` as compliant when a stray root `SKILL.md` existed, and never checked that a declared skill path resolves on disk | `cli.mjs` pre-change: `hasSkillFile = exists(root SKILL.md) || (hasSkillsArr && some(declared path exists))` | A plugin could pass the audit without a manifest-declared skill, or with a dangling declared path | Require non-empty `manifest.skills` and every declared path to resolve to an existing file; report `missingSkillFiles`; root `SKILL.md` alone no longer passes |
| PM-PI-SKILL-01 | P2-medium | `tr-plugin-pi` shipped `skills/pi/SKILL.md` but its `plugin.json` had no `skills` entry | `plugin.json` lines 87–90 before; `skills/pi/SKILL.md` present | Plugin appeared non-compliant and its skill was undeclared | Added `skills: [{id: "pi", path: "./skills/pi/SKILL.md"}]`; `plugin info pi` Valid; `plugin-check` passed |

Verification: `total-recall plugin-manager audit-skills --json` → `{ok: true, total: 69, compliant: 69, missing: []}`; full code-quality on plugin-manager repo exit 0 (`ssss-validate`, `plugin-compliance`, `test`), including new `test/audit-skills.test.mjs` (4 cases: compliant, no manifest.skills, dangling path, stray root SKILL.md). `tr-plugin-pi` has no registered project brain, so its full gate could not run; manifest validation and plugin-check passed.
