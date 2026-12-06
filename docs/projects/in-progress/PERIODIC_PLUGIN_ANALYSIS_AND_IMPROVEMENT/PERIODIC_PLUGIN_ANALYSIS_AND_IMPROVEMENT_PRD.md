# PERIODIC_PLUGIN_ANALYSIS_AND_IMPROVEMENT — Product requirements

> **Project Prefix**: `PERIODIC_PLUGIN_ANALYSIS_AND_IMPROVEMENT`
> **Kanban State**: 🏗️ In Progress
> **Author**: Codex
> **Date**: 2026-12-06
> **Based on audit**: PERIODIC_PLUGIN_ANALYSIS_AND_IMPROVEMENT_AUDIT.md (Complete, ffbacec5e02fdda470888fb019984667cc322e06)

## Outcome

Every effectively enabled plugin gets recurring evidence acquisition and evidence-backed improvement. Plugin Manager shows the source and age of each observation, the disposition of each proposal, and where to verify the underlying work. Creative Search owns discovery and shared Librarian intake. Lesson Review owns CLI curation, and Composable CLI owns command registration and execution.

## Requirements

| ID | Requirement | Audit |
| --- | --- | --- |
| R1 | Enumerate valid, effectively enabled plugins from the owner inventory. Record eligibility by plugin, workspace or brain, and executing node. Skip disabled plugins with an explicit reason. A failure for one plugin must remain visible without preventing eligible peers from progressing. | A-001, A-004 |
| R2 | Analyzer acquires and verifies relevant official APIs, machine-readable schemas, monitoring signals, datasets and documentation through Creative Search and supported owner operations. Preserve discovery provenance, publisher, acquisition status, freshness, source version and digest. Distinguish verified current evidence, verified unchanged evidence, and discovery-only, stale, degraded or unavailable coverage. | A-001, A-003, A-005 |
| R3 | Improver consumes the same verified evidence contract. Update the plugin's evidence context through the authorized SSSS owner path and draft concrete improvements with affected owner/path, current and desired behavior, rationale, linked observations, validation and rollback where applicable. Suppress duplicate or unchanged proposals. Code work, registration and publishing require their owners' authorization and readback. | A-001, A-002, A-005 |
| R4 | Submit eligible source suggestions and CLI suggestions with provenance, freshness and observed outcomes to the published Creative Search Librarian intake. Read the effective command vocabulary from its published owner operation. Resolve equivalents before proposing registration. Send an eligible CLI gap to Lesson Review through its verified intake and let the existing Lesson Review flow decide reuse or workspace-scoped registration through Composable CLI. Persist an explicit unavailable handoff when an owner surface or required proof is missing. | A-002, A-003 |
| R5 | Run independently callable Analyzer and Improver operations through existing Total Recall Automations on the selected enrolled cloud node. Each operation has a configured cadence, replay-safe slot and independently queryable receipts. No task is eligible until its plugin is active, placement resolves and the applicable policy and owner interfaces are ready. | A-004, A-005 |
| R6 | Validate tenant-private evidence and receipts using the applicable SSSS registry and authorized operations. Link each action to readback of its owner receipt. Runtime model use, if needed, requires the AI Models profile for the specific use, included-usage admission and ordered fallback, with scoped Auth lookup. Metaharness owns model and harness selection for coding and review jobs. | A-005 |
| R7 | Each CLI change records the command and version, workspace, node, rationale, evidence, validation and outcome in an auditable changelog. Compare the same workload before and after, with method, versions, node, sample size, latency, failures, calls and quality metrics. Publish a redacted, reproducible result through the owning mesh paths and verify a peer can retrieve it. | A-006 |

## Acceptance

| ID | Evidence required |
| --- | --- |
| AC1 | Run each module independently with the same versioned fixture and through its normal owner CLI. Analyzer emits evidence without creating proposals. Improver accepts the fixture without an Analyzer process. Disabled, invalid or off-scope plugin eligibility is exercised. |
| AC2 | The Creative Search pilot accepts the official API page reached from the publisher index, and preserves the failed or off-target search evidence and degraded engines. Fixture coverage includes the actual API/spec/dataset/monitoring/document source categories, wrong publisher, unsafe redirect, invalid spec, stale evidence, provider failure and unchanged revisions. |
| AC3 | A fresh evidence batch produces a readable context update and a proposal when appropriate. Late, unsupported, mixed-scope, revoked or replayed evidence cannot create a duplicate or ungrounded proposal. Approval and declined/held pathways have separate receipts. |
| AC4 | A live Librarian operation and effective vocabulary are identified by manifest/library revision, effect and schema, with source and CLI suggestion readback for the same published contract. A suitable case exercises existing-command reuse and a registration case proves Lesson Review receipt plus Composable CLI `show`, `history` and safe validation. Missing dependencies produce an explicit blocked handoff. Historical `lesson-fix-5c40a6ec9c5d8df1` supplies a verified general Lesson Fix enqueue and pending readback. The command-registration case requires the curation branch and separate Composable CLI readback. |
| AC5 | Cloud Automations inventory proves valid activation, placement and cadence for both commands. Observe distinct scheduled slots and terminal child receipts on cloud. Verify no unintended firing on an unplaced, disabled or non-selected node. Replay, crash recovery, delayed Analyzer, and partial coverage behave as specified. |
| AC6 | Positive/negative SSSS, access and idempotency cases prove actual owner readback, including unauthorized writes, concurrent retries and absence of leaked credentials. If model-assisted behavior is enabled, test missing profile, excluded or exhausted targets, allowed fallback order and actual cloud authorization. |
| AC7 | A curation result includes command change history and repeatable matched-workload baseline/candidate metrics and reaches an authorized second mesh node with matching digest and intact provenance. An unsuccessful benchmark cannot be reported as verified efficiency. |

The audit and architecture define the current evidence and proposed contracts. Owner publication, activation and verified recurring operation are tracked for later delivery.
