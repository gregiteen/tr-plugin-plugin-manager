# PERIODIC_PLUGIN_ANALYSIS_AND_IMPROVEMENT — Audit

> **Project Prefix**: `PERIODIC_PLUGIN_ANALYSIS_AND_IMPROVEMENT`
> **Kanban State**: 🏗️ In Progress
> **Author**: Codex
> **Date**: 2026-12-06
> **Audit Status**: Complete
> **Audited commit**: ffbacec5e02fdda470888fb019984667cc322e06

## Process note

The assigned checkout resolves to `tr-plugin-plugin-manager` through its Git origin and package manifest. Project Manager found only `PLUGIN_MANAGER_QUICKSTART`, whose five files cover the quick start and dependency-store work. The registered Plugin Manager brain's `periodic-plugin-analysis-and-improvement` fact assigns this separate workstream to Plugin Manager. The assignment calls for an audit and implementation-ready project documents. The audit used read-only observations of other owners and ran the configured baseline before editing project documents.

## 1. Scope and method

Reviewed Total Recall and Project Management methods, the Plugin Manager, Creative Search, Automations, Metaharness, SSSS, Auth, AI Models and Composable CLI skills, the Creative Search owner tracker, and Core's CLI-first Lesson workstream and launch-plan documentation. Total Recall preflight reported `ready:true`. OpenWiki reported no workspace hub, and the all-vault search did not resolve the exact pilot to a wiki page. The pilot was retrieved from the registered Creative Search brain through `recall`. Reviewed installed CLI inventory and settings metadata, owner manifests, relevant source and machine-readable contracts, existing job and scheduler receipts, and official documentation. Source implementation, release and production activation are later phases.

## 2. Inventory

| Owner | Material inspected | Current responsibility |
| --- | --- | --- |
| Plugin Manager | `package.json`, `plugin.json`, `cli.mjs`, `skills/plugin-manager/SKILL.md`, quick-start suite | Installed plugin inventory and lifecycle. `plugin-manager status --json` exposes no Analyzer or Improver. |
| Creative Search | `cli.mjs:103–124`, `plugin.json`, skill, `CREATIVE_SEARCH_CARD` tracker, registered brain | Search discovery and search health, future Librarian. Installed v2.2.0 and owner main `71bb04b`. |
| Total Recall Core | `docs/guides/lesson-review.md`, `src/core/post-mortem.mjs:304–403`, `src/core/task-executors.mjs:360–480`, `CLI_FIRST_LESSON_COMMANDS`, `metadata.plugin.schema.json` | Lesson analysis, command candidate queue and generic daemon/plugin contracts. Inspected working source at `38299f4` and installed Total Recall v3.52.22. |
| Metaharness | `watch --result`, official documentation cache, Core executor's owner imports | Included-use target selection and durable job receipts for existing Lesson fixes. |
| Automations | `scheduler.mjs`, `place.mjs`, `cron.mjs`, scheduler and placement guides, node inventories | Placement and periodic plugin execution. |
| Composable CLI | `schemas/cli_command.schema.json`, `src/contract.mjs`, owner skill and effective library | Scoped, risk-classified, versioned command registration and discovery. Owner main `0da5716`. |
| SSSS, Auth, AI Models | Portable SSSS v0.14.8 spec/core registry, Auth skill and manifest contract, AI Models v0.5.0 skill and `capability/targets.mjs` | Canonical validated state, credentials, model profiles and provider policy respectively. |

The targeted files are authored source or specs. Generated indexes, downloaded documentation, task evidence and credentials belong to their existing owners. There is no new tracked runtime payload in this change.

## 3. Runtime surface

| Interface | Caller and observed behavior |
| --- | --- |
| `total-recall csearch query "<terms>" --json`, `deep`, `stats`, `health`, `remember` | Agents and operators use the installed Creative Search owner. The owner handles search transport, degradation and memory writes. `plugin info creative-search` uses the plugin ID, whereas `csearch` is the executable namespace. `remember` is a write and does not establish independent verification. |
| `total-recall lessons tick\|session-end\|scan`, `lessons status --global`, `task show <slug>` | The hook persists a bounded transcript window and queues a review on the local daemon. The reviewed evidence is retained until handled under Core's policies. Lesson Review is event-driven and can run on followers; it has no cron placement of its own. |
| `lessonFixPrompt` and `runLessonFix` | `post-mortem.mjs:332–353` requires a valid name, exact evidence in user or assistant text and a unique absolute workspace. `queueFix` deduplicates by workspace and command name, and records pending intent with source session and payload. Held reviews skip command registration. `lessonFixPrompt` treats evidence as data and directs the worker to acknowledge, discover/reuse equivalents, create at workspace scope if warranted, check with `show`, and invoke only when a read-only verification exists. `runLessonFix` reads saved Metaharness job receipts first, selects an approved included-plan target via Metaharness, and dispatches with a deterministic request key. Worker completion is independent of command readback and benchmark evidence. |
| `plugin library`, `composable-cli library\|list\|show\|create\|history\|test` | Installed operations expose owner, activation and callability. The composable store resolves effective registrations by scope, project identity and node restrictions. A tied procedure reuses the effective owner operation. A new command carries risk, version and source digest, and follows the owner test and release path when authorized. |
| `automations list\|show\|place`, `schedule\|run\|unschedule` | Placement targets an installed, valid `selected-node` manifest task. `--task` matches the full command, and `--off` clears placement. `schedule` is for bound composed commands. Raw task slugs are not Automations IDs. |

The Automations daemon extension checks immediately and at 60-second intervals, with a single active tick and sequential jobs. It checks valid manifests and effective plugin activation in the global daemon context. The default is per node. A selected task requires `plugin_record.task_nodes[command]` to match the daemon node. Five-field cron is evaluated in daemon local time. First sighting sets a marker and waits for the next due slot. Catch-up selects the latest eligible minute within the preceding 1,440 minutes. A handled slot can exist without a run, and a crash or failed persistence can cause replay. `plugin.task_run` captures the outcome independently. Only a parseable `error.retryable:true` can request automatic same-slot retry, once. Timeouts record exit 124. Review, idle and in-progress have distinct semantics.

Mesh resolved the Mac mini as the current node and `cloud.mesh.ultrachat.app` as the enrolled online cloud node. Both global daemons reported running. The assigned checkout's project daemon reported `not-started`. At 10:29Z the cloud plugin-task inventory reported Creative Search health `plugin-tasks:bdcfa1050de16dc32c12` at `*/30 * * * *`, per-node, slot `2026-12-06T10:00`, success at `10:01:00.616Z`, exit 0. The Mini's `plugin-tasks:80c42be679b4771c5ac5` reported local slot `03:00`, success at `10:02:34.653Z`, exit 0. Cloud plugin-task and composed-command coverage returned no Plugin Manager analysis, improvement, source gathering or CLI curation schedule. The local Lesson Review queue showed review `lesson-review-9b7ddcdf0aa2-1-1` completed at `10:27:29.128Z` and five named command-registration tasks cancelled, with no completed registration among those rows.

There are no Analyzer or Improver environment variables. `TR_DEPENDENCY_FIXTURE_ROOT` selects the existing owner test's external lock fixtures. Provider access is an Auth and owner-adapter concern.

## 4. Data and state

| Data | Authoritative path | Verification |
| --- | --- | --- |
| Creative Search pilot | `recall verify-official-sources-discovered-through-searxng --brain tr-plugin-creative-search --local` | December 5 pilot reported ten scoped results with zero official-host matches, followed the publisher index to the official API page, and observed an upstream CAPTCHA. A December 6 local replay returned ten results, two official-host results (index and about page), zero API-page matches, and DuckDuckGo CAPTCHA plus Wikipedia HTTP error. |
| Named lesson-fix baseline | `total-recall api sessions list-get-2 2378f0e6dfb2`, saved tool records `6ed67cfa`, `a58fd8b6`, and `9a923581` | The original receipt returned exit 0 and `queued:true` for `lesson-fix-5c40a6ec9c5d8df1` at `06:41:49.607Z` on December 6, 2026, with the Creative Search checkout as owner workspace. Readbacks at `06:53:46.670Z` and `07:01:20.808Z` showed `pending`. The envelope was schema v1, executor `lesson-fix`, kind maintenance, priority 40. It concerned the v2.2.0 `csearch query --help` and manifest omitting the positional search-text argument that a live ten-result query accepted. This is the general Lesson Fix branch. The original tool outputs establish enqueue and historical pending state. Current exact CLI lookups found no record in 83 selected local brain scopes or the inspected cloud and MacBook queues, so its later disposition is unknown. |
| Search Librarian handoff | `meta-harness watch --result mxbhagom-9c06479b --tail 8 --json` | Parent queued/held for host capacity, most recent saved attempt records an exact-model admission refusal on t1. Its t2 Creative Search Librarian, t3 Composable CLI vocabulary, t4 Core semantic discovery, and t7 verification/shipping were skipped. The planner completed a plan. Owner main and the installed operation inventories on the Mini and cloud showed no published intake or Librarian operation. `csearch librarian --help` and `composable-cli vocabulary --help` reported unknown commands. The installed `composable-cli library` still supplies discovery inputs. |
| Versioned command | Composable CLI's owner store and `schemas/cli_command.schema.json` | Metadata includes stable ID, owner/project scope, node filter, risk, version, source digest and test status. The proposed pilot name is absent from the audited workspace's effective composed inventory. A negative workspace check cannot establish absence in another scope. |
| Canonical records | SSSS portable VFS plus effective registry/lock and owner operation kernel | The local core registry declares spec 0.9, document primitives including `task`, `run`, `trigger` and `workflow`, plus `operation`, `patch`, `event`, `delete` and `lease` contract primitives. Validate identity, type, provenance and portability against the effective registry and lock. Apply authorized operations with CAS, idempotency request hashes and append-only events. The installed global scaffold reported healthy at 0.14.8. The checkout's project scaffold status reported missing managed scaffold despite a present skill and passing engine conformance. |

The shared contract must correlate evidence, run attempts and owner acknowledgments. A search hit, queue row, exit zero, successful worker, registered command and published catalog entry each require evidence from their respective owner. The architecture specifies the proposed fields and replay semantics.

## 5. Integrations

- SearXNG supports GET and form POST on `/` and `/search`. Creative Search calls GET `/search` with `format=json`; the installation must enable JSON in `search.formats`, and an unavailable format can return 403. Search syntax is engine-dependent. The official materials expose configuration YAML and implementation/source types. No Search API OpenAPI artifact was identified in the official reference. The runtime probe independently confirmed partial engine degradation. SearXNG is the configured self-hosted search surface, with no API credential declared by Creative Search. Upstream engine limits, CAPTCHA and availability still apply. [Search API](https://docs.searxng.org/dev/search_api.html), [Search settings](https://docs.searxng.org/admin/settings/settings_search.html), [Pinned upstream YAML](https://github.com/searxng/searxng/blob/e734a72f5e87de5ab424006fb40b745c93dc9bbe/searx/settings.yml).
- Accept an official spec when the publisher provides one. Classify it by dialect and retain its version and digest. The OpenAPI Initiative publishes a JSON Schema for 3.1 documents, and the base document schema has narrower coverage than the dialect-aware variant. Publisher examples can have multiple products and versions. Match the applicable edition and version before validating behavior. [OpenAPI publication index](https://spec.openapis.org/oas/), [OpenAPI 3.1 document schema](https://spec.openapis.org/oas/3.1/schema/2025-11-23), [JSON Schema 2020-12 meta-schema](https://json-schema.org/draft/2020-12/schema), [GitHub REST descriptions](https://docs.github.com/en/rest/about-the-rest-api/about-the-openapi-description-for-the-rest-api).
- The Metaharness cache returned the official Codex App Server reference checked at `04:14:05Z` and Claude Code permission modes at `04:12:56Z` on December 6. Codex documents streamed JSON-RPC and version-matched generation via `codex app-server generate-json-schema`. Claude documents permission mode behavior, availability and the organization gate. These are existing Metaharness integration contracts. This project calls neither native harness directly. [Codex App Server](https://learn.chatgpt.com/docs/app-server.md), [Claude Code permission modes](https://code.claude.com/docs/en/permission-modes.md).
- AI Models stores host-local `<app>/<use>` profiles with a primary and ordered fallbacks and optional Auth credential references. Installed `total-recall/lessons` readback returned a configured chain. `profile list --app plugin-manager` and the repository-name variant returned empty on the Mini. Catalog validation and profile presence convey different facts from actual admission. A future runtime model call requires a dedicated profile and included-usage and fallback proof on its executing node. Coding and review work remains with Metaharness. No new model provider, model ID, account or paid endpoint is selected here.
- Auth owns encrypted secrets and dedicated production bindings. The skill, declaration schema and `auth status` establish its interface. An integration must demonstrate the actual scoped Auth lookup before claims of access. The audit requested no secret values.

## 6. Security and privacy

Treat transcripts, snippets, external specs, HTML and command suggestions as untrusted data. Verify publisher and redirect destination against configured policy and reject unexpected origins and unsafe destinations. Limit network access to permitted sources, tie protected integrations to isolated Auth bindings, and preserve provenance on all retained observations. Keep transcript excerpts, private content, tokens, sensitive query arguments and response bodies out of shared receipts, automation output and catalog suggestions. The Improver may draft identified and reviewable proposals. Any approval or application must use the existing owner and effect checks.

## 7. Standing-rule conflicts

| Rule | Observation | Finding |
| --- | --- | --- |
| Lesson Review owns CLI curation | The transcript-to-command path exists. The pilot's recovered maintenance receipt proves evidence-based intake and pending readback. Registration and command-version evidence must come from the curation branch and Composable CLI. | A-002 |
| Cloud daemon placement and observed runs | Creative Search health is per-node and actually runs on cloud and Mini. New selected-node jobs need separately verified eligibility and receipts. | A-004 |
| Configured models and Auth-only credentials | The existing lesson profile belongs to Lesson Review. No Plugin Manager model profile was observed on the Mini. | A-005 |
| CLI changelog, reproducible benchmarks, and mesh sharing | The existing registration prompt checks workspace and effective command. It does not require a command-history, benchmark or mesh-readback artifact. | A-006 |

## 8. Quality baseline

On `Gregorys-Mac-mini.local`, clean source `ffbacec`, `npm test` exited 0 with eight passes and one skipped external-fixture test. The full Code Quality gate with `TR_DEPENDENCY_FIXTURE_ROOT=/Users/gregoryiteen/github` ran all three checks and exited 2, receipt `5a35ac8d-50fe-4db2-aedd-d23bde75e271` at `10:32:08.375Z`. SSSS conformance and plugin compliance exited 0. The test gate had eight passes and one failure. `code-quality report raw test` attributes the failure to `test/dependency-store.test.mjs:213`: npm refused the copied Translator fixture because its manifest and lock disagree on Total Recall 3.52.22/3.52.20 and Skill Manager 1.2.6/1.2.4. The fixture source is outside the assigned checkout. No standalone lint/type gate is configured. The owner test suite has no periodic analysis or improvement acceptance coverage yet.

The resumed full run on the Mac mini used the exact committed Maps `63021e0155e0aecf4a1de78aeca4dbea96070d86` and Translator `ab2d30810dd52714426bc99f9189d6f88da0a4c0` manifest and npm lockfile pairs, both at 3.52.16. This exercised the existing integration test with compatible owner fixtures and preserved both live checkouts. At Plugin Manager `a01dc6225ff81b363a5e31a2fe17be15a34e59d0`, Code Quality receipt `2c1e53d4-dcfa-4407-a9af-8d0108e2e60c` recorded exit 0 for all three gates, with nine tests passed and zero skipped or failed. The test report was read directly, and the temporary manifest projections were removed.

## 9. Debt and dead code

The Search Librarian orchestration identified the owner integrations but has no successful shipping receipt. Core's existing registration workflow is active code. No replacement, duplicate scheduler, plugin catalog, credential store or model resolver is indicated. The local legacy-command discovery warning is evidence of store compatibility behavior, with migration belonging to Composable CLI.

## 10. Deploy and operations

Plugin Manager should ship its two owner entry points through its normal release path, and the production cloud node should run only the selected-node Automation bindings after validation. Disable or clear placement to halt periodic execution. Roll back the owner package or the reviewed context change through its owner, while preserving append-only history and placement evidence. Composable CLI owns command version rollback. Rollout requires real cloud receipts and acceptance checks, including a corresponding run for every eligible plugin and no unintended mutation from retries.

## 11. Content and product fit

The operator needs coverage by plugin, evidence freshness, proposed changes, provenance and inspectable links to owner receipts. Existing Plugin Manager status covers plugin lifecycle. Creative Search health measures search connectivity. Neither currently provides periodic improvement coverage.

## 12. Findings register

| ID | Severity | Finding | Owner and disposition |
| --- | --- | --- | --- |
| A-001 | P1 | Plugin Manager has no periodic Analyzer, Improver or shared evidence and receipt contract. | Plugin Manager. Define both modules and their common fixtures in this project. |
| A-002 | P1 | The pilot's general Lesson Fix enqueue and historical pending readbacks are verified. The existing command-registration route is tied to evidenced transcript turns. No published programmatic intake for arbitrary Analyzer recommendations was found. | Lesson Review/Core. Confirm a supported curation intake and durable receipt before enabling delivery. Preserve the pilot as an intake baseline and keep its later disposition unknown. |
| A-003 | P1 | Search Librarian intake, CLI operation and command vocabulary lack publication evidence. The owning orchestration is held. | Creative Search owns Librarian publication. Composable CLI owns effective vocabulary. Core owns semantic CLI discovery. Gate the real integration on owner publication and readback. |
| A-004 | P1 | New jobs lack active schedule, placement, cadence and live receipts. Current health schedule proves only health execution. | Plugin Manager declares owner tasks; Automations owns placement, firing and scheduler receipts. Prove cloud and negative-node behavior. |
| A-005 | P1 | Plugin state and runtime policy need validated contracts. New profile, Auth, and cloud state capability have no execution proof. | Plugin Manager adopts validated SSSS and calls Auth and AI Models through their owner interfaces if needed. Owner integration and fault-path tests precede activation. |
| A-006 | P1 | CLI curation needs linked lifecycle evidence, versioned changelog, matched-workload benchmark results and reproducible mesh publication. | Lesson Review and Composable CLI own their records. Plugin Manager records references and observed outcomes. |
| A-007 | P2 | Optional real-owner fixture fails on Translator dependency lock drift. Checkout project SSSS scaffold status is incomplete. | Translator owns alignment. SSSS owns managed scaffold verification. This planning baseline records both with exact failure evidence. |

## 13. Impact on the requested change

Analyzer and Improver can be specified and built concurrently against an agreed evidence and receipt contract and isolated fixtures. Search discovery can use the verified Creative Search interface. Scheduled end-to-end operation depends on verified placement and cloud activation. Librarian and CLI curation delivery depend on published owner contracts and readback. The authorized scope ends with documented ownership, decisions, implementation boundaries and acceptance checks.

## 14. Decisions

| Decision | Default for implementation planning | Evidence required before activation |
| --- | --- | --- |
| Project ownership | Plugin Manager owns the modules. Creative Search, Lesson Review, Composable CLI and Automations retain their existing domains. | Match installed manifests and owner receipts at integration. |
| Cadence | Configure selected-cloud-node schedules. Propose daily analysis and daily improvement in separate local-time slots, accepting only complete, fresh evidence for a plugin. | Record actual configuration revision, daemon time zone, next slots and receipt for each task. Cadence is a proposed rollout setting. |
| Publication and write authority | Draft verifiable changes and use reviewed activation, applied context changes and owner-published interfaces. | Prove owner operation/effect, authorization, replay and verified readback. |

## Completion checklist

- [x] Completed sections 1–14 and identified gaps in the observed runtime.
- [x] Ran and recorded the baseline before changes, including the fixture failure.
- [x] Assigned every finding to an owner and disposition.
- [x] Recorded the audit status and exact audited commit.
