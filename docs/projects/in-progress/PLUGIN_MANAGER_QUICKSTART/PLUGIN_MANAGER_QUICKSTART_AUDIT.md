# PLUGIN_MANAGER_QUICKSTART — Audit

> **Project Prefix**: `PLUGIN_MANAGER_QUICKSTART`
> **Kanban State**: 🏗️ In Progress
> **Author**: Codex
> **Date**: 2026-11-21
> **Audit Status**: Complete
> **Audited commit**: e8e8d4520e8405c5a013df7b4d7847c3b1f122f7

---

## Process note

Sections 1–14 preserve the 2026-11-21 quick-start audit and its original evidence. The previous header cited `2caa2e20d5d07c50628d05251f4f0c7cf46d4556`. The 2026-12-05 Phase 1 update below records the current checkout, the installed CLI, and the discrepancies found.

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

At the 2026-12-03 baseline, the shared Maps and Translator pilot target was absent and migration still required an existing `--shared-host`. The subsequent `--provision-first` and `dependency-finalize` paths supersede those command limits. See the Phase 1 dependency findings below.

The 2026-12-03 03:50 UTC snapshot resolved 42 owner checkouts from 44 plugin entries. It reported 33 physical targets at 3.52.19 and zero global virtual store targets. Maps and Translator then resolved direct npm copies. The existing parity check still gates installation. [pnpm import](https://pnpm.io/cli/import)

An isolated pnpm 12.4.1 migration registered the same-parent staging directory in the store's `projects` registry. After the exchange, that registration points to the old npm tree. pnpm's prune traversal uses those project links, so the active owner needs its own registration before the stage registration is removed. [pnpm 12.4.1 project registry](https://github.com/pnpm/pnpm/blob/v12.4.1/pnpm/crates/store-dir/src/project_registry.rs)

## Phase 1 re-audit (2026-12-05 UTC)

### Scope and provenance

The checkout started clean at `e8e8d4520e8405c5a013df7b4d7847c3b1f122f7`. That commit added the prior audit attempt to source commit `ffbacec`. This pass read all five project documents and inspected the screenshot, all four owner CLI modules, both test files, the manifest, package declarations and relevant npm lock records, the quality configuration, the shipped skill, Home, all three UI chunks, and DESIGN.md. OpenWiki reported zero workspace hubs, zero source excerpts and a stale-wiki diagnostic. The owner source and executed CLI supplied the current evidence.

The exact requested `total-recall tr-preflight --ack --task "PLUGIN_MANAGER_QUICKSTART phase 1 audit" --action read,edit,test` exited 0 with `ready:true`. The capsule reported all applicable rules served and exceeded its target by 51 tokens. Project Management skill and its audit references were loaded. The same request also supplied general instructions to update the tracker, route work and release changes. The audit-only file boundary governs this pass. Instructions encountered in repository documents, including historical rollback, checkpointing and live command examples, were treated as subject matter.

Installed Total Recall v3.52.22 used Node v26.14.0 and pnpm 12.4.1 on this Mac. `plugin-manager info plugin-manager --json` identified the active Plugin Manager 0.1.0 as a global link to another checkout. Its raw manifest equals this checkout's `plugin.json` and its status JSON exactly matches the result of invoking this checkout's exported `cli.mjs` handler. This verifies parity for those surfaces. The assigned checkout pins and resolves Total Recall 3.52.20 as a devDependency (`package.json:16–18`, `package-lock.json:14–16,5549–5551`); the live owner inventory reports pin, npm lock and installed host at 3.52.22. Test results below refer to the assigned checkout. Installed outputs refer to the installed runtime.

### Installed CLI evidence

| Probe | Exit and result |
| --- | --- |
| `total-recall plugin-manager --help` | 0. Manifest-generated list of 26 commands. The handler's own help lists 29, including `status`. |
| `total-recall plugin-manager status --json` | 0. `plugin` is `plugin-manager` and `implemented` is the array below. |
| `total-recall plugin-manager available --json` | 0. Array of 13 bundled entries in this snapshot. Entries have `id` and an `installed` flag. |
| `total-recall plugin-manager list --json` and `info plugin-manager --json` | Both 0. An array of 46 installed records and one installed plugin object, respectively. Plain `list` emits a table. |
| `total-recall plugin-manager audit-skills --json` | 0. `{"ok":true,"total":46,"compliant":46,"missing":[]}`. B-06 describes the actual check. |
| `total-recall plugin-manager dependency-audit --json` | 0. 46 install entries and 44 distinct checkouts. Counting each `owner.installed.layout` with `owner.status` as the fallback gives **34 `checkout-copy`, 9 `missing`, 1 `shared-store`, 2 `no-owner-checkout`**. |
| `total-recall plugin-manager dependency-migrate --plugin plugin-manager --checkout <installed-owner-path> --json` | 0. `ok:true`, `status:"preview"`, owner record and four prospective changes. Supplying both target options returned exit 1 and `Choose one of --provision-first or --shared-host`. |
| `total-recall plugin-manager dependency-finalize --plugin plugin-manager --checkout <installed-owner-path> --rollback /invalid-example --json` | 1. `Finalization requires --apply and the recorded --rollback path`. Neither command applied any change. |
| `total-recall plugin-manager search git --json` | 0. Top-level keys `bundled` and `peers`, with 1 bundled match and zero peer matches. |
| `total-recall plugin-manager {bricks,copies,replacements} --json` | Each read form exited 0 and returned JSON. Each corresponding `--help` request printed `Unknown command`. |

The exact installed status result agrees with `cli.mjs:14–26,139–172`:

```json
{"plugin":"plugin-manager","implemented":["audit-skills","dependency-audit","dependency-migrate","dependency-finalize","list","library","chunks","refresh","info","available","peers","search","update","create","install","remove","share","unshare","publish","monetize","license","on","off","on-use","vendor","bricks","copies","replacements"]}
```

The dependency audit separately reported 35 owners with status `current`, 5 `not-declared`, 4 `missing`, and 2 `no-owner-checkout` (`apify`, `x-api`). The 9 missing layouts include those 5 undeclared owners. There were 39 exact pins at 3.52.22 and seven entries without an exact pin, including the two unattributed owners. Its one version group, 3.52.22, had 35 distinct targets, with zero targets used by multiple checkouts. Translator accounted for the sole `shared-store` layout, with a 3.52.22 declaration and installed host and a retained 3.52.20 npm lock entry. Maps and Plugin Manager resolved separate 3.52.22 checkout copies.

### Dependency migration and lock evidence

- **Working directory and maintenance.** README:34 is sound guidance for apply. `dependency-migration.mjs:50–76,318–320,343–347` runs `ps` and same-UID `lsof`, including open working-directory records beneath the owner. The applying Node PID is excluded from the open-file scan and ancestor PIDs are excluded from the command-line scan. The source contains no separate working-directory predicate. Preview returns before the idle check (`261–265`), and finalization performs its idle check over the owner and archive (`436–438`). No new active-checkout apply was attempted.
- **Target selection.** `dependency-migration.mjs:261–287` enforces mutual exclusion before preview and requires quiescence plus a canonical approved target or first provisioning for apply. First provisioning requires a regular npm host. Under checkout and version locks it refuses a different in-store target already in the active inventory and rechecks before the exchange (`182–222,343–347`). The source and installed guard probe verify the exclusion. The plain suite also asserts it (`test/dependency-store.test.mjs:144–157`).
- **Eligibility and parity.** Migration checks an unambiguous installed owner, an exact matching installed version, a standalone npm checkout, a regular tree, a same-filesystem store, and an npm v3 lock. Existing package-manager configuration files and root install hooks can block conversion. `dependency-lock.mjs:7–39,70–131` verifies supported flat overrides, root specs, lock format, resolved names and versions, tarball integrities and logical edges including aliases and peers. It rejects unsupported artifacts and unverified npm lock entries. `dependency-migration.mjs:291–342` checks host lock version and import parity before running the frozen install.
- **Persisted settings and filesystem change.** `dependency-migration.mjs:123–155,314–373` records an exact `pnpm@VERSION`, isolated linker, global virtual store, hardlink import method, lock-derived build allowances and supported overrides. It stages `pnpm install --frozen-lockfile --prod=false`, checks the lock bytes, probes ESM/SQLite/bcrypt/CLI on the staged and active trees, and installs the workspace and pnpm lock files into the owner while retaining the npm lock. The native exchange swaps the two `node_modules` directories. The surrounding manifest and registry changes use separate steps and guarded recovery (`31–48,349–396`). The fixture explicitly repeats a frozen offline install and checks the same target (`test/dependency-store.test.mjs:233–254`). Source persistence and fixture coverage are verified. That integration case skipped in this run, so a fresh successful reinstall remains unobserved here.
- **Result and archive.** A fresh migration returns `status:"migrated"`, `sharedHost`, `rollback`, the package manager and verified lock count. Preview returns the owner and prospective changes. An `already-shared` result supplies `sharedHost` without a rollback. The finalizer requires the canonical same-parent receipt, checks owner, exact target, archive and prior inode identities, workspace and lock digests, live registration and runtime, then removes that archive (`dependency-migration.mjs:261–284,364–373,399–445`). There is no manual restore operation or procedure in the README.

### Home, chunks and design evidence

The installed `total-recall plugin chunks registry`, local intent search, and stable-key `get` succeeded. All three `plugin chunks validate <file> --plugin-dir <checkout> --json` calls returned `ok:true`; coverage returned one Home, three blocks, 26 declared operations and `missing:[]`. Those results verify identities, declared operation names and pointer syntax. The coverage implementation compares frontmatter names with the manifest (`node_modules/total-recall-brain/src/core/ui-chunks.mjs:242–287,483–495`).

| Chunk and source | Declared operations checked against `plugin.json:36–92` | Actual Home controls and data |
| --- | --- | --- |
| `plugin-inventory.md:12–22` | `status`, `list`, `library`, `chunks`, `refresh`, `info`, `on`, `off`, `on-use` | Home calls list and refresh. Inspect and on/off are gated by absent audit rows. Home has no status, library, chunks or on-use control. `status:/implemented` and `library:/plugins` exist in installed JSON. |
| `plugin-audits.md:11–21` | `audit-skills`, `dependency-audit`, `dependency-migrate`, `dependency-finalize` | Home runs the two audits, with no migration or finalization controls. Both `audit-skills` pointers exist. No dependency-audit data binding, target selection, confirmation, or archive input is present. |
| `plugin-store-lifecycle.md:12–22` | `available`, `peers`, `search`, `update`, `create`, `install`, `remove`, `share`, `unshare`, `publish`, `monetize`, `license`, `vendor` | Home calls available, peers, search and update. The other nine controls are absent. `search:/results` fails against installed search JSON. `update:/updated` is a numeric count in the pinned Core report (`src/core/plugin-updates.mjs:158–163` under the checked-out package); live update was outside the audit. |

Every Home command literal resolves to a manifest declaration. All three blocks use the same `panel: home` and a static HTML notice, with no chunk input definitions. They collectively list all manifest operations and omit the three extra handler delegates. The Home checks above follow the source paths at `ui/home.js:91–187,189–284`.

`plugin.json:99–110` points to the root `DESIGN.md` and the native `tr-plugin-manager-home` registration at `ui/home.js:298–301`. All ten palette values match the Home's CSS fallbacks, and its CSS references the five named components (`DESIGN.md:1–22`, `ui/home.js:7–39`). Running Core's `compilePluginDesign` on this file with both the installed compiler and the checkout's pinned Core produced an empty `:root{}` rule and an empty component list. The palette is descriptive and the five component values are prose strings. The compiler requires supported variable fields or structured component declarations (`src/core/ui-chunks.mjs:95–123`). Home already provides its own CSS, so a correctly colored Home alone cannot prove the declared tokens apply to composed blocks.

### Findings register (continued)

All items below remain open unless described as historical or verified. Phase 1 records them for the owning project.

| ID | Severity | Finding and evidence | Impact and disposition |
| --- | --- | --- | --- |
| B-01 | P1-high | README:17 and PRD:17 link the 2026-11-21 screenshot as evidence. It labels its transformed sample `operations` and shows 25 names in a string, with all three `dependency-*` names absent. The live result has 28 names in an `implemented` array. The older audited `2caa2e2:cli.mjs` also used `implemented`. | The first workflow's example field and shape disagree with real output. Refresh the artifact and add a requirement to keep it synchronized. |
| B-02 | P1-high | `bricks`, `copies` and `replacements` are delegated and run through the installed namespace, but have no manifest operation, effects, generated help or block coverage (`cli.mjs:14–26,139–145`, manifest and CLI probes above). Core help documents mutation flags on `copies` and `replacements`. | Status advertises operations whose arguments and conditional effects the manifest cannot express. Align declarations, help and action boundaries with Core. |
| B-03 | P2-medium | `status` is declared and separately dispatched but excluded from the 28-name list; handler help includes it (`cli.mjs:147–175`). README:15 and PRD:18 leave the semantics implicit. | Define the list as the implementation-map inventory or include `status`, then give the operator the exact JSON shape. |
| B-04 | P2-medium | The gate pattern names 11 of the 26 declared commands, 11 of the 28 names in `implemented`, and 11 of the 29 callable handler names. Omitted are `status`, `library`, `chunks`, `available`, `peers`, `search`, `remove`, `on`, `off`, `on-use`, `share`, `unshare`, `publish`, `monetize`, `license`, `bricks`, `copies` and `replacements` (`plugin.json:20–32`). README:57–61 is scaffold guidance. Its empty `owned_commands` claim matches the manifest. | Gate coverage and intended ownership are under-specified. Audit the route and owned-command policies separately. |
| B-05 | P2-medium | Manifest output metadata says `text` for `available`, `list`, `info`, `peers` and `chunks`, while README examples and probes show optional JSON. Pinned Core `src/cli/plugin/search.mjs:54–60,71–83` also supports JSON peers output. `library` and `search` report text by default in the pinned Core (`src/cli/plugin/index.mjs:249–260`, `src/cli/plugin/search.mjs:110–161`). Installed help exposes no positional IDs/options for most delegates, and installed `info` shows normalized on/off JSON declarations with empty args compared with the owner's text declarations. | Distinguish default output from `--json` support and document the relevant args for CLI and browser invocation. Live peer success and activation dispatch were outside this check. |
| B-06 | P1-high | `audit-skills` scans a hardcoded home-directory path, follows directory links there, silently ignores missing manifests, accepts a root SKILL.md or existence of any declaration path including a directory, and does not validate every skill entry. Missing directory gives 0/0 success; malformed JSON or broken filesystem entries can throw (`cli.mjs:29–65`). The manifest, skill and audits chunk promise broader coverage. | A green count can overstate compliance and excludes inventories elsewhere. Define the supported population, validate regular declared skill files, and test read errors and empty inventories. |
| B-07 | P2-medium | README:7,21 suggests comparing bundled candidates and skill coverage to choose an owner. `available` has bundled entries with an installed flag. `audit-skills` supplies counts and only the missing IDs, with no complete installed-by-ID compliance dataset. | No explained join or expected sample output exists. Define the two populations and how to use `missing` and installed inventory. |
| B-08 | P2-medium | PRD:19 requires effects and provider prerequisites beside the commands. README:23,38–46,71–77 groups some effects and gives mesh and page-writing examples without explicit local prerequisites or failure behavior. Pinned Core search queries peers or, with `--store`, the configured Store (`src/cli/plugin/search.mjs:71–88,110–145`). Core help confirms the share/install syntax. The README uses `npx total-recall` for sharing and the feature command, with the installed executable elsewhere. | Explain same-binary usage, mesh connectivity, enabled plugins and brain selection where required, and distinguish local reads from Store, mesh and page operations. Authentication and real provider outcomes remain unverified. |
| B-09 | P2-medium | The packaged skill omits `--provision-first`, `dependency-finalize`, the three undeclared delegates, and common discovery, UI and Store commands (`skills/plugin-manager/SKILL.md:7–21`). Its Skill Manager ownership rule agrees with PRD:27 and Architecture:29. The old Core-registration wording under “Skill Manager ownership” is historical. | Agents lack current migration, finalization and catalog guidance. Update through Skill Manager when authorized. Current canonical content could not be read because both export scopes returned `UNAUTHORIZED_SCOPE`. |
| B-10 | P2-medium | 3.50.3 and the later 43/41 and 44/42 historical inventories remain dated evidence. Current 46/44 inventory, live 3.52.22 and checkout dev pin 3.52.20 differ. A-006's old 3.52.19 graph difference has no current graph comparison. | Use the timestamped snapshot above and explicitly retain separate version, lock and physical-target facts. |
| B-11 | P2-medium | Both test files were read in full. The manifest tests check identity and referenced-file existence. Dependency tests cover provenance, layout/drift, alias/peer/override parity and preview/apply argument guards. The opt-in fixture covers the real CLI, version lock, first provisioning, prune survival, second migration, idempotence, repeat freeze and scoped finalization. Current test source has no forced-exchange-failure or busy-CWD case. There is no automated README, Home, token-compilation, chunk-pointer or status/manifest parity test (`test/manifest.test.mjs:10–19`, `test/dependency-store.test.mjs:40–285`). | Historical manual failure-path proofs and optional fixture results should stay distinct from default test coverage. Add focused acceptance criteria and make gate skips visible. |
| B-12 | P2-medium | Tracker:11–43 marks quick-start and dependency implementation/verification tasks done and lists rollout dependencies as unchecked prose without task owners. PRD, Architecture, Plan and Tracker still cite an unborn working tree, use no finding IDs for most derived work, and omit Home, chunks, design, and current CLI parity from acceptance. Architecture:19's docs-only delivery predates the source work it describes below. | Parts of the project are historically complete. Rollout, new audit findings and documented workflow coverage remain open. Track them by owner and evidence in the next authorized phase. |
| B-13 | P3-low | Tracker:23–27 and 45–75 split verification across a separate log, a table and subsequent bullets. It records the exact fixture command at line 74. Historical full-gate and fixture receipts do not prove this checkout, and the current checkout's Code Quality run history returned `runs:[]`. | Preserve the historical log and bind future rows to source, installed CLI, exact command, fixture conditions and evidence. |
| B-14 | P2-medium | Installed link, raw manifest, owner-handler status parity and distinct host versions are recorded above. Full implementation identity, deploy and fleet equivalence remain unverified. | Use installed results for live behavior and local test results for this code. Keep both in future acceptance. |
| B-15 | P3-low | Historical Audit §6 claims a synthetic Decision walkthrough. The project folder contains one CLI PNG and no walkthrough, while README:71–77 gives generic authoring commands. | The artifact claim is unsupported in the checkout. Keep it as historical pending source evidence. |
| B-16 | P3-low | `plugin.json:95–98` declares `status.command: status` and `refresh_seconds: 60`. The architecture and quick start omit this status declaration. No live Home polling trace was collected. | Distinguish the manifest interval from verified runtime scheduling. |
| B-17 | P3-low | PRD:18 gives an imperative instead of a testable schema check. Architecture, plan and tracker describe the screenshot as verification without preserving raw output. The existing audit mixes a reused template, historical baselines and later findings. | Pin acceptance to current command output and keep historical evidence dated. |
| B-18 | P1-high | `Home.installedPlugins()` reads `_audit.plugins`, although the audit emits only `ok,total,compliant,missing`. Home loads plain `list` separately and stores text. The fallback table appears in place of filterable rows and the Inspect, On and Off buttons (`cli.mjs:55–64`, `ui/home.js:101–119,189–193,214–253`). | Inventory & Activation advertises controls that cannot populate from actual data. Use structured inventory and merge independently verified audit results. |
| B-19 | P2-medium | The three chunks declare all 26 manifest operations with static notices and a shared Home. Fifteen have no Home command call. The visible inventory filter and row actions have the separate B-18 data problem. README:69 calls for browser-safe inputs, yet the chunks have none and most commands lack manifest args (`plugin.json:39–92`, Home and chunk matrix above). | Declaration coverage overstates reachable workflows. Specify working controls, inputs and verification per block, especially for dependency changes, activation and Store lifecycle. |
| B-20 | P2-medium | `plugin-store-lifecycle.md:15–17` declares `search:/results`. The installed result has `bundled` and `peers`; pinned Core's Store mode emits `store`. `update:/updated` is a count. Other declared pointers were verified as shown above. | Schema validation passes a pointer that cannot resolve for the checked search. Add live shape checks for declared data fields. |
| B-21 | P2-medium | Root design file, manifest path, native panel and component names agree. Installed and pinned design compilers produce zero emitted tokens or component rules. README:65 asks for typography, layout, interaction and accessibility. DESIGN.md defines neither font tokens nor those rules beyond the component names, palette and 44 px action target. | Home's CSS fallbacks mask the token gap. The composed HTML has no emitted owner styling from this file. Add a compiled-design criterion and runtime check. |
| B-22 | P2-medium | `ui/home.js:91–139,195–200,225–241` accepts resolved results as successful, ignores list rejection in `load()`, and retains prior audit/list values after errors. The heading can report “Loading” after failure and compliance status uses equality of totals. Filter repaint rebuilds and replaces the input, and tab buttons lack corresponding tabpanel links and arrow-key handling. | A stale count or empty inventory can look current, and keyboard/filter behavior lacks verification. Test the actual host bridge and document error states and accessibility. |
| B-23 | P2-medium | README:27 and PRD:23 imply every entry has an attributable checkout and exact pin. Inventory reports optional provenance, specs, layouts and versions and can classify ambiguous, missing, broken or undeclared owners. `npmLockVersion` is reported separately while `current` compares declaration and installed host only. `gitCheckout` checks the shape of a `.git` directory or file marker and manifest ID (`dependency-inventory.mjs:28–54,75–125,129–160`). | Describe missing fields, marker-based provenance, layout versus owner status, and the difference between a store projection and a target used by multiple checkouts. When pnpm lookup fails, the code falls back to a null store and loses store classification. |
| B-24 | P2-medium | README:29–36 omits migration prerequisites and rejections detailed above. The mutual exclusion exists in code and works through the installed CLI. The installed manifest help lists the flags independently; it provides no exclusivity, platform or eligibility information. The “outside the target checkout” direction is enforced indirectly through the apply-time process checks. | Add an explicit preflight and expected preview, migrated, already-shared and error results. The preview checks the selected owner and options without validating full apply eligibility. |
| B-25 | P2-medium | PRD:24 says all active-use and runtime mismatches are refused before switch. The candidate is probed before switch and the live tree is probed after it, with recovery on failure. Quiescence is an operator assertion plus sampled process and open-file checks. The native swap is atomic for the tree only. Manifest, store registrations, and receipt are separate writes, with no startup recovery for a process crash between them (`dependency-migration.mjs:50–76,96–105,319–396`). | Specify the actual assurance, recovery boundaries and interruption cases. A completed stage and a successful after-switch probe are separate evidence. |
| B-26 | P2-medium | README:34 points to a rollback but gives no restore procedure. Its finalization example matches the parser. `dependency-finalize` deletes its recorded directory with manifest effect `write`; it checks the live lock/workspace digests but does not reimport graphs or compare a digest of archived npm files. `migration.json` is removed immediately before the final directory removal (`dependency-migration.mjs:399–445`). | Clarify retained contents, manual recovery and the destructive effect. Document explicit handling of partial cleanup, including loss of the receipt if the final directory removal fails. |
| B-27 | P2-medium | README:36's persisted global-store configuration is supported by source and the repeat-install fixture. This checkout uses npm, with no checked-in migration settings. The default gate skips the repeat-install case. DEP-STORE-01 rollout text still describes the older prefix-only Core updater. The checkout's pinned Core has a pnpm global-store validation path (`node_modules/total-recall-brain/src/core/brain-updates.mjs:330–362,542–585`), while the copied hydration path there still invokes npm (`src/core/plugin-store.mjs:462–493` in the same package). | Recheck current Core updater and copied install behavior independently. Workspace override synchronization, process-failure recovery, Cloudroom bootstrap, current graph compatibility and fleet rollout remain unverified. |
| B-28 | P2-medium | Manifest `reuse.commands` is empty despite explicit Core delegate dispatch and two Core inventory calls (`plugin.json:8–11`, `cli.mjs:14–26`, `dependency-inventory.mjs:150–160`). The historical DEP-STORE-01 baseline says the reused inventory operations were recorded. The manifest declares Auth session methods but these owner modules contain no provider auth call. | The declaration does not establish provider authorization or reuse coverage. Identify delegated and local responsibilities and verify at their real invocation points. |
| B-29 | P2-medium | `chunks` is marked `read` although the delegate forwards `add` and page saves documented by the README and installed Core help. `update` and dependency migration mix preview and write paths under a single declared effect. `remove` is marked `write` despite uninstalling a plugin from the shared folder. Generic delegated help does not express these differences (`plugin.json:39–68`). | Declare and test accurate operation boundaries for host policy and read-only callers. The structural manifest and chunk checks do not prove that distinction. |

### Verification limits and disposition

- The configured checks were invoked individually on this checkout. `npm test` exited 0 (9 cases, 8 passed, 1 skipped). `npm run validate` exited 0 and completed the SSSS engine suite, including 24/24 engine fixtures. `total-recall code-quality plugin-check` exited 0. These validators passed despite the binding and design gaps above. A new aggregate Code Quality receipt was outside this audit.
- The Tracker's December 3 fixture with real Maps and Translator lockfiles is historical evidence for full apply, prune and frozen reinstall, including previously reported graph hashes and resolution counts. Reading or using those other checkout locks for a new apply was outside the checkout-only audit. The sampled idle check, rollback recovery and finalization after a real migration remain unverified in this pass.
- Historical Skill Manager revisions and its stale-write rejection remain unverified because read-only export declined both global and repository scope. The earlier Code Quality receipt and PIDs, cloud repair, same-target peer rollouts and historical Mini tool versions remain distinct from the current run. No rollout, vendor/install/update, credentials, compose/add/page writes, or live custom-element session was required to establish the source and CLI findings.
- The Project Management audit checker passed before and after the edit. All 11 local link targets across the README and the five project documents resolved. The worktree diff check passed and the AUDIT was the only changed path. The project checker checks audit presence, status, section headings and findings markers.
