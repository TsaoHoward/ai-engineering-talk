# P3-E3 — B / Knowledge-guided Run Archive

## Outcome

**Technical failure — invalid; stopped after Turn 1.** The fresh `multi_agent_v1` Designer reported its initial artifacts at the existing A archive path, `runs/p3-e2-a/output/`, rather than the prepared B temporary workspace. This is a condition/workspace contamination and an immediate stop condition.

The controller did not attach the PNG, did not send the feedback prompt, did not start Turn 2, did not run fresh-render validation, and did not rerun or substitute another Designer. The partial files were preserved under [`failure-evidence/agent-output-written-under-p3-e2-a/`](./failure-evidence/agent-output-written-under-p3-e2-a/) and are not valid B artifacts.

No artifact quality judgment, retain/revise decision, A/B comparison, cost conclusion, or E4 activity was performed.

## Run identity and timing

| Item | Evidence |
| --- | --- |
| Run ID | `p3-e3-b` |
| Condition | B — Knowledge-guided |
| Agent/session identifier | `01a23484-81b9-7c22-a228-8e3bc60a6947` (`multi_agent_v1` agent id) |
| Fork/resume | `fork_context=false`; no resume or fork |
| Controller-prepared workspace | `/tmp/p3-e3-b.jm3Ij0` |
| Agent-reported artifact path | `/home/howard/workspace/ai-engineering-talk/experiments/visual-design-explore/knowledge-guided/runs/p3-e2-a/output/` |
| First observable contaminated artifact | `2026-12-02 10:14:22.156267 +08:00` (`initial.svg` mtime) |
| Last preserved partial artifact | `2026-12-02 10:14:34.116642 +08:00` (`work-log.txt` mtime) |
| 30-minute boundary | Not reached; contamination stop took precedence. Exact first-agent-action event was not exposed. |
| Image attachment | Not attempted |
| Automatic rerun | Prohibited and not performed |

## Supplied B workspace snapshot

The controller prepared a fresh temporary workspace with:

- `input/common-input.md`;
- `input/initial-prompt.md` and `input/feedback-prompt.md`;
- exactly seven files under `input/knowledge/`;
- the frozen `renderer/render-minimal-svg.mjs`, two frozen font files, and the `@resvg/resvg-js@2.6.2` runtime;
- an empty `output/` directory.

The prepared workspace checksums matched the E2 manifest. The agent-visible file-read trace and an enforceable mapping between that prepared workspace and the session were not exposed. Therefore complete input isolation is **Unverified**, and the observed A-path write makes this run invalid regardless of the prepared snapshot.

The partial agent renderer report identifies Playwright Chromium rather than the frozen resvg renderer. It is retained as failure evidence and is not accepted as a formal B renderer report.

## Controller-visible sequence

1. Preflight passed for branch `experiment/visual-design-explore`, HEAD `771eb1c7…`, clean worktree, and Draft PR #21 `OPEN`/`DRAFT` with matching head.
2. The controller prepared the B allowlist and verified Common Input, prompt, Knowledge Package, renderer script, font, and native binding checksums.
3. One new `multi_agent_v1` session was spawned with `fork_context=false` and the exact frozen `initial-prompt.md` text only.
4. The agent completed Turn 1, but its completion summary pointed to the A archive path. The controller treated this as contamination and stopped.
5. The agent was closed. No image was attached and no continuation input was sent.

The raw controller record is [`controller-events.jsonl`](./controller-events.jsonl). The preserved partial files are evidence of the failure, not an approved output pair.

## Evidence and limitations

- `initial.svg`, `initial.png`, the reported renderer JSON, and the work log are preserved under `failure-evidence/` with their observed hashes.
- No `final.svg` or `final.png` exists for this run.
- No formal SVG parse, 1600×900 pair check, SVG/PNG alignment, fresh-render repeatability, or initial/final diff check was completed after the stop condition.
- Raw token usage, tool count, complete wall-clock evidence, file-read trace, hidden context, and exact model alias/reasoning/service settings were unavailable or unverified.
- The original A tracked archive remains unchanged; the accidentally created untracked A-path files were moved intact into this failure archive for containment and preservation.

## Scope closeout

P3-E3 stops here. P3-E4 is not entered. No automatic retry, A rerun, anonymous review, comparison, new Skill, harness, tool framework, or formal presentation change was made.
