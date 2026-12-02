# P3-E2 — A / Baseline Run Archive

## Outcome

This is the single authorized P3-E2 **A — Baseline** exploratory run. It completed both agent turns in one fresh session. The agent chose `retain` in Turn 2, so `final.svg` and `final.png` are byte-identical to the initial pair. No rubric score, design judgment, anonymous review, or A/B comparison was performed.

The original `P3-E1d-1` Execution Gate **Blocked** record remains in force. This archive records execution under the approved revised exploratory protocol; it does not claim that the original gate passed.

## Run identity and timing

| Item | Evidence |
| --- | --- |
| Run ID | `p3-e2-a` |
| Agent/session identifier | `01a23473-9f99-7ed1-80d4-4ec38149010f` (`multi_agent_v1` `agent_id`; raw provider session ID is not separately exposed) |
| Workspace | `/tmp/p3-e2-a.XH2IUo` |
| Fork/resume | `fork_context=false`; no resume or fork of the research session |
| Image attachment submission | `01a23475-e679-7f13-ae50-68ba0e659f60` |
| First observable artifact action | `2026-12-02 09:54:11.427847 +08:00` (`initial.svg` mtime) |
| Initial render report complete | `2026-12-02 09:54:12.839272 +08:00` |
| Final source written | `2026-12-02 09:55:52.743477 +08:00` |
| Final render report complete | `2026-12-02 09:55:55.325430 +08:00` |
| Observable artifact interval | approximately 1 minute 44 seconds; exact first-agent-action timestamp was not emitted separately |
| 30-minute rule | completion occurred before the boundary; no closure request was needed |

The controller did not receive raw provider usage fields or a separate hard-timeout event. Token, tool-call, and renderer-call usage is therefore not inferred. The platform can observe elapsed time and request agent closure, but does not expose an OS-level hard timeout; this run does not claim hard-stop enforcement.

## Supplied workspace

The agent-visible workspace contained only:

- `input/common-input.md`
- `input/initial-prompt.md`
- `input/feedback-prompt.md`
- the fixed renderer script and `@resvg/resvg-js@2.6.2` runtime
- the two fixed font files
- an empty `output/` directory at launch

It did not contain the Knowledge Package, research documents, S04 graphics, prior run data, repository or `.git`, researcher records, credentials, or other run outputs. The archive's copied `input/` directory is post-run evidence and was not visible to the agent as part of the run workspace.

## Platform and execution evidence

The agent was spawned through the current platform's `multi_agent_v1` surface with inherited model, reasoning, and service settings. The controller does not expose their exact aliases. The prior CLI smoke alias `gpt-5.6-luna`, `xhigh`, and `priority` was not substituted or claimed for this run.

The controller-visible sequence was:

1. fresh agent spawn with the frozen initial prompt path;
2. Turn 1 completion with `initial.svg`, `initial.png`, and renderer report;
3. mechanical `local_image` attachment of that same `initial.png` to the same agent/session;
4. continuation with the frozen feedback prompt path;
5. Turn 2 completion with `final.svg`, `final.png`, and final renderer report.

See [`controller-events.jsonl`](./controller-events.jsonl) for the available event record. The platform did not expose a raw transcript, hidden context, or usage event stream to the controller; absence of those records is not evidence that hidden actions did not occur.

## Agent completion summaries

Turn 1 reported creation of `initial.svg`, `initial.png` (1600×900), and `renderer-report.json`.

Turn 2 reported: `Retained Turn 1 unchanged`, then created `final.svg`, `final.png` (1600×900), and `final-renderer-report.json`.

No researcher supplied a defect description, quality judgment, layout instruction, correction, or file edit.

## Deviation and limitations record

- No prompt, Common Input, renderer, font, model-selection alias, or agent turn was changed during the run.
- No automatic rerun occurred. The two post-run repeat renders in `validation/` are objective artifact checks, not agent retries or design iterations.
- `xmllint` was unavailable on the execution host; SVG well-formedness was checked with the standard-library XML parser instead and passed.
- Exact model alias, reasoning/service tier, raw usage, hidden platform context, complete OS-level path isolation, Agent-tool network denial, and credential boundary were not fully exposed by the platform. These are exploratory limitations, not control passes.
- No cross-condition contamination, unauthorized data access, credential exposure, or security bypass was observed in the available evidence. If later evidence establishes one, this run must be treated as invalid and comparative claims remain blocked.

## Artifact index

- [`artifacts/initial.svg`](./artifacts/initial.svg)
- [`artifacts/initial.png`](./artifacts/initial.png)
- [`artifacts/initial-renderer-report.json`](./artifacts/initial-renderer-report.json)
- [`artifacts/final.svg`](./artifacts/final.svg)
- [`artifacts/final.png`](./artifacts/final.png)
- [`artifacts/final-renderer-report.json`](./artifacts/final-renderer-report.json)
- [`artifact-checks.md`](./artifact-checks.md)
