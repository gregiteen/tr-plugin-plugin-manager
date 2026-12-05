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

## Phase 1 re-audit: documentation versus code (2026-12-05 UTC)

Read-only audit by Claude (Sonnet 5.5) at HEAD `ffbacec5e02fdda470888fb019984667cc322e06`. Only this file changed. Project documents were treated as evidence; none contained an instruction that conflicted with the assignment. Installed Total Recall is v3.52.22. `npm test` exited 0 (9 tests, 8 pass, 1 skipped). `check-audit.mjs` exited 0.

Evidence caveat: `total-recall plugin-manager info plugin-manager` shows the installed plugin is a symlink to `/Users/gregoryiteen/github/tr-plugin-plugin-manager`. It is not this worktree. Every installed-CLI result below describes that checkout. Parity with this worktree is unverified (see B-14).

### Verified facts

- `status --json` exits 0 and prints `{"plugin":"plugin-manager","implemented":[...]}` with 28 names: `audit-skills`, `dependency-audit`, `dependency-migrate`, `dependency-finalize`, then 24 delegated names (`list`, `library`, `chunks`, `refresh`, `info`, `available`, `peers`, `search`, `update`, `create`, `install`, `remove`, `share`, `unshare`, `publish`, `monetize`, `license`, `on`, `off`, `on-use`, `vendor`, `bricks`, `copies`, `replacements`). The list does not contain `status`.
- `plugin.json` declares 26 subcommands (`status` plus 25). It declares neither `bricks`, `copies` nor `replacements`.
- Installed `--help` is built from the manifest. It lists 26 commands and ends with "nothing was run".
- `cli.mjs` `--help` lists `status` plus all 28 implemented names (29).
- `available --json` exits 0 and prints a JSON array. `audit-skills --json` exits 0 and prints `{"ok":true,"total":46,"compliant":46,"missing":[]}`.
- `dependency-audit` reports 46 installed plugins and 44 owner checkouts. The `layout` column tallies roughly 34 checkout-copy, 9 missing, 1 shared-store and 2 no-owner-checkout. Owners now declare 3.52.22.
- `package.json` and `package-lock.json` (line 5549) pin `total-recall-brain` 3.52.20 as a devDependency.
- README claims that hold: `status` lists `available` and `audit-skills`; `audit-skills` reports `total`, `compliant` and `missing`; all dependency-* flags in the README match `cli.mjs`; `dependency-finalize` requires `--apply`.

### Findings register (continued)

| ID | Severity | Finding | Evidence | Impact | Disposition |
| --- | --- | --- | --- | --- | --- |
| B-01 | P1-high | The evidence screenshot disagrees with real output | `quickstart.png` shows key `operations` and 24 names, with no `dependency-*` names, joined into one string. Real output uses key `implemented` and 28 names including four `dependency-*`. The image is stamped 2026-11-21T07:54:22Z | The README links it as "Local CLI screenshot" and the PRD requires it. It misleads an operator and was not captured from the current CLI. Audit §6 and §8 cite it as evidence | Recapture from the current CLI. Do not edit the output. Record the capture command and time |
| B-02 | P1-high | Three operations are implemented but undeclared in the manifest | `cli.mjs` `IMPLEMENTED` includes `bricks`, `copies`, `replacements`. `plugin.json` `cli.subcommands` omits them. Installed `bricks --help` returned "Unknown command: bricks". `copies` and `replacements` ran | Declaration, help, status and Home disagree. The plugin skill rule 7 requires every executable operation to declare an effect | Declare them with effects, or remove them, in Phase 2. Decide against the owning core commands |
| B-03 | P2-medium | `status` is declared but absent from its own implemented list | Manifest declares `status`. `status --json` omits it. `cli.mjs` help adds it separately | README says "implemented-operation list". A reader cannot tell whether `status` counts | Document or fix the list. State the count |
| B-04 | P2-medium | Router pattern covers only 11 of 28 operations | `gate.router.pattern` lists `list\|info\|refresh\|create\|install\|update\|vendor\|audit-skills\|dependency-*`. It omits `status`, `library`, `chunks`, `available`, `peers`, `search`, `remove`, `on`, `off`, `on-use`, `share`, `unshare`, `publish`, `monetize`, `license`, `bricks`, `copies`, `replacements` | Gate routing misses the raw commands this plugin should own. `owned_commands` is empty. README says "owns none yet" | Align pattern with the declared operations |
| B-05 | P2-medium | `available` output type disagrees with README and manifest | Manifest `available.output` is `text`. README and Audit §5 instruct `available --json`. The real command printed JSON | Manifest effect and output metadata do not describe real behaviour. Other delegated entries (`peers`, `list`, `info`) are also typed `text` with unverified output | Verify each delegated output type and correct the manifest |
| B-06 | P2-medium | `audit-skills` is weaker than the README claims | `cli.mjs:29-65` scans only `~/.agent/skills/total-recall/plugins`. It passes if any `skills[].path` exists (a directory counts, and `SKILL.md` is not required). `JSON.parse` on a malformed manifest throws uncaught. The path is hardcoded | README says it inspects "declared skill files". Project-scope and linked-repo plugins are outside the audit. A directory path counts as a skill | Tighten the check and add tests (B-11) |
| B-07 | P2-medium | README never ties the two workflows together | README: "Compare bundled options with installed plugin skill coverage" and "Compare the results before deciding which owner repo needs documentation" | No command or join exists. No expected output is shown for `available` or `audit-skills`. Only `status` has evidence | State a procedure and expected output, or remove the sentence |
| B-08 | P2-medium | PRD acceptance 3 is only partly met | PRD: "State changes and any provider prerequisites are stated beside their commands". README states them in one paragraph after the commands. `search`, mesh and Store prerequisites are unnamed, and no command is mapped to read or write | Operator cannot see effects per command | Add a per-command effect table from the manifest |
| B-09 | P2-medium | The plugin skill is stale against the code | `skills/plugin-manager/SKILL.md` (21 lines) description lists 8 operations. Commands omit `dependency-finalize`, `--provision-first`, `chunks`, `peers`, `search`, `remove`, `share`, `publish`, `copies`, `replacements`. Tracker 2026-12-03T02:55Z records revision `1704732f…` and says first-provision and finalize work arrived later (03:48Z) | The skill is the agent's interface. The recorded revision predates two shipped commands | Update through Skill Manager and record the revision. The revision hash is unverified here |
| B-10 | P2-medium | Audit baseline figures are stale and mutually inconsistent | §8: Total Recall 3.50.3. Header: audited commit `2caa2e2…` (exists, but HEAD is `ffbacec`; README changed in `a2a0912`). DEP-STORE-01 text says 43 entries, 41 owner checkouts and 33 targets at 3.52.19. Later paragraphs say 44 entries and 42 checkouts. Now: v3.52.22, 46 plugins, 44 checkouts, declared 3.52.22, one shared-store layout. Package pin is 3.52.20 | A-002 and A-006 no longer describe the live machine. A-006 says Plugin Manager and Maps pin the same 3.52.19 | Refresh the baseline before PRD changes. Record the date, version and count each time |
| B-11 | P2-medium | Test gaps | `test/manifest.test.mjs` checks id, version, license and file references only. Nothing tests `cli.mjs` `run`, `status`, `--help`, delegation, `audit-skills`, manifest-to-`IMPLEMENTED` parity or README claims. The only end-to-end test is skipped unless `TR_DEPENDENCY_FIXTURE_ROOT` is set | B-02, B-03 and B-06 shipped undetected. A plain `npm test` reports 1 skipped | Add parity and CLI tests. Make the skip visible in the gate record |
| B-12 | P2-medium | Tracker marks everything complete while rollout items remain open | Phases 0-2 and DEP-STORE-01 are all `[x]`. "Rollout dependencies" are plain bullets without status. A-003 to A-006 have no tasks or owners. The tracker "Phase 1" is named "A-001 documentation" | The five-file convention requires Phase 1 for audit fixes and findings with tasks. Open core and Metaharness work can be missed | Add tasks for B-01 to B-17 and the open A-items. Name each external owner |
| B-13 | P3-low | Action Log structure and verification claims | Tracker has a Verification Log before the Action Log, and bullets follow the Action Log table. Verification statements ("nine passing zero skipped", "installed audit and Maps preview remain verified") are not reproducible from a plain `npm test` | Log is not strictly append-only tabular. Claims cannot be rechecked | Append future entries as table rows. State the exact command and environment |
| B-14 | P2-medium | Installed-CLI evidence describes a different checkout | `plugin-manager info` shows the source link `/Users/gregoryiteen/github/tr-plugin-plugin-manager`. This worktree is a separate copy. Its manifest and `cli.mjs` match those outputs in this run, but identity is not proven | Claims that the installed CLI proves this source are unverified | Compare hashes or run `node cli.mjs` directly in the owner repo during Phase 2 |
| B-15 | P3-low | Audit §6 describes a missing artefact | §6: "The Decision walkthrough uses a synthetic Markdown file." No Decision walkthrough exists in the README or the project folder. README has only generic block-authoring prose | Stale or unwritten claim | Remove or write it |
| B-16 | P3-low | Audit §3 omits the status poll | Manifest `status.command: status` with `refresh_seconds: 60`. §3 says background jobs are outside scope | The host polls `status` every 60 seconds. `status` is cheap. This is undocumented | Record it as in scope for status behaviour |
| B-17 | P3-low | Document hygiene | Audit text for DEP-STORE-01 follows the completion checklist and breaks the 14-section structure. §11 "Content and product fit" is a single instruction sentence. PRD, Architecture, Plan and Tracker still cite "unborn main working tree". PRD acceptance bullet 2 is an instruction, not a testable criterion. README `Sharing` uses `npx total-recall`, while the rest uses `total-recall` | Weakens traceability. Instructions in the project documents are not audit evidence | Normalise in later phases |

### Unverified claims

1. Skill Manager revision hashes (`0d807ec8…`, `1704732f…`) and the `STALE_REVISION` result. Skill Manager was not run.
2. "Frozen pnpm installs use the persisted global store configuration" (README). The covering test is skipped by default.
3. "Run the migration from outside the target checkout" (README). Not checked in `dependency-migration.mjs`.
4. `--provision-first` and `--shared-host` mutual exclusion in the CLI. Not exercised.
5. Audit claims about the Mini (Node 25.9.0, pnpm 12.4.1, PID 5039, graph hashes, 418 and 419 lock pairs). Not reproducible from this host. Most likely stale.
6. "Apify and X API had no attributable owner checkout". The current audit shows two `no-owner-checkout` entries. Their identity was not confirmed.
7. Code Quality receipt `3a3a3bc8-…`. Not queried.

### Gaps

- No requirement says the screenshot must be regenerated whenever the command surface changes.
- No requirement covers parity among manifest, `IMPLEMENTED`, installed `--help`, the router pattern and the skill.
- README documents no read, write, destructive or send effect per command and does not mention `bricks`, `copies` or `replacements`. It also gives no `chunks` usage and no failure behaviour or exit codes.
- No test or gate runs the README commands.

### Disposition

Phase 1 of this assignment is audit-only. All B-items are open and recorded for the PRD. No source file, README, skill or screenshot was changed.
