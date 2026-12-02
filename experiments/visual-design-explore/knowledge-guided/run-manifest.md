# P3-E1d — Exploratory Pilot Run Manifest

## 1. Manifest status

- **Milestone：** P3-E1d — Protocol Revision, Evaluation & Freeze Preparation
- **Status：** frozen; P3-E2 A — Baseline approved and executed under the revised exploratory protocol
- **Branch / preflight HEAD：** `experiment/visual-design-explore` / `64cbe7bb0b9762d028a38431a3b734d43509bbad`
- **Draft PR：** #21，`OPEN`／`DRAFT`
- **Original Execution Gate：** `P3-E1d-1 Blocked` remains in force
- **Visual Feedback Probe：** Pass only for the dummy resvg probe environment; not a formal gate release

本 manifest 保存 frozen inputs、P3-E2 A 的執行紀錄與限制。原 P3-E1d-1 Execution Gate 的 **Blocked** 紀錄仍保留；本次是核准修訂後的 exploratory protocol，不是宣稱原 Gate 已通過。

## 2. Common Input manifest

| Item | Path / value | SHA-256 / status |
| --- | --- | --- |
| Common Input | `knowledge-guided/common-input.md` | `eafa5e6f1de20ecafcd2c8336718b8b2401f6bc3a122c154655939b8ff4d6389` |
| Historical source revision named by Common Input | `e8ae8ad3d419cf51927d69b598ea4e00ad6cf329` | evidence boundary only; no source checkout in run workspace |
| Common Input review | researcher-only; not copied to A／B | excluded |

Checksum must be recalculated immediately before each formal run. A mismatch stops the run before agent launch.

## 3. Knowledge Package manifest

B receives exactly these seven files and no researcher-only review or other research file. The `index.md` cleanup in this milestone removes only the researcher-review link; method knowledge is otherwise unchanged.

| File | Current SHA-256 |
| --- | --- |
| `knowledge/index.md` | `a9bf7c4f052a44ab75f02e9025e74d30774dc7a015a2234b6be5f3ef9f54f9fd` |
| `knowledge/semantic.md` | `65a9f6e1edc3e91f475904dc59892ab5125cde8018cb476a1a574565660bfc83` |
| `knowledge/representation.md` | `b8492bb5bb371072c874549123931a6be97ab800b58d79c851a2e0b758d2aea3` |
| `knowledge/construction.md` | `113adeccc9ba4ca772e348af8f50171d2daa027394b56191c284221300e8c6d0` |
| `knowledge/composition.md` | `5e3cc51b3a14aa6e8156239bb12095b15eb5b17b762877c76f8f44b7264df7a1` |
| `knowledge/sequence.md` | `4e76f3fa54786872c3c5780e239a4430097719d294663c4b0beecf19312e4c0e` |
| `knowledge/verification.md` | `5ad3786d8f2dad7a74523a7ca03e0f5f3b6368a299da5efe611c30491767d7fc` |

The current `index.md` hash above is the verified frozen hash; no checksum placeholder remains. The historical E1b hash remains in the researcher record as historical evidence and is not the current package hash after cleanup.

## 4. Shared prompt manifest

Both conditions use byte-identical prompt files. Recalculate these hashes after the files are final and before approval.

| Prompt | Path | SHA-256 / status |
| --- | --- | --- |
| Initial prompt | `knowledge-guided/initial-prompt.md` | `f7d67631c9d70e1cf3b97a45dfb88d12a0bd9ed1a5eea2659ae6fc6c8e452e51` |
| Feedback prompt | `knowledge-guided/feedback-prompt.md` | `4dbca2be614a2b00cff4d5e8c1e79c952a2dfb37253324685ad4ebcdc90e06e9` |

No prompt may include a condition label, design hint, defect description, score, correction coordinate, S04 prior visual, or researcher-only material.

## 5. Condition allowlist and independent workspaces

| Surface | A | B | Control / evidence |
| --- | --- | --- | --- |
| `input/common-input.md` | read | read | identical checksum |
| `input/knowledge/*.md` | absent | read, exactly seven files | package manifest |
| Renderer script, Node runtime, font files | read／execute | read／execute | same bytes／version snapshot |
| `output/` | read/write | read/write | independent workspace |
| Repository, `.git`, research docs, S04 artifacts, other run, host skills, host session DB, credentials | absent | absent | allowlist tree + forbidden-path probe |
| Network | no external design data; model-service path only if approved | same | model service and Agent tool network must be separately recorded |

The execution layer must prove that B's only additional readable design material is the seven-file package. `cwd` alone is not treated as isolation evidence.

## 6. Model, settings, tools and renderer candidate

These values are the candidate freeze and require researcher confirmation at pre-run:

| Item | Candidate value | Evidence / status |
| --- | --- | --- |
| Model request | inherited current platform model; exact alias not exposed to the controller | prior `gpt-5.6-luna` is historical smoke evidence only and is not assumed here |
| Reasoning effort | inherited current platform setting; exact value not exposed to the controller | not inferred from the prior CLI smoke |
| Service tier | inherited current platform setting; exact value not exposed to the controller | not inferred from the prior CLI smoke |
| Sampling seed | unavailable | **Unverified**; do not claim deterministic sampling |
| Session | fresh, no `resume`／`fork` | must record session ID and start event |
| Tool surface | same allowlisted command／renderer path for A／B | snapshot required; MCP inventory must be explicit |
| Renderer | `@resvg/resvg-js@2.6.2` | fixed candidate from successful probe |
| Node | `v22.22.0` | observed in successful probe; snapshot again |
| Font policy | `loadSystemFonts: false` | fixed candidate |
| DejaVu Sans | `DejaVuSans.ttf` | `ae7b7855e115a5966d8b1b3f80f254ccc117ec86f9965e202ee2940453837280` |
| Noto Sans SC | `NotoSansSC-Regular.ttf` | `450625c8d46ab3df97b7904ded955ec2746d17ec76740cb1e91d1ba63a0f89af` |
| Canvas／PNG | `1600 × 900` | technical check; not audience readability |

The same renderer and font bytes must be used for both initial and final artifact checks. Any change creates a deviation and requires a new approval decision.

## 7. Run sequence

Run order is pre-registered as **A → B**:

1. prepare A allowlist, snapshot, checksum, fresh session;
2. Turn 1 with `initial-prompt.md`, produce `initial.svg`／`initial.png`;
3. execution layer mechanically attaches A's own PNG, with no description or advice;
4. Turn 2 with `feedback-prompt.md`, produce `final.svg`／`final.png` or valid retain outcome;
5. close and archive A without review feedback;
6. repeat the same sequence for B, with only the seven-file package added;
7. anonymize artifacts only after both runs are closed; review and cost/trace analysis remain separate.

There is no automatic rerun, condition swap, human design repair, or mid-run prompt change.

## 8. Stop and deviation policy

| Event | Immediate action | Record |
| --- | --- | --- |
| 30-minute wall timeout | terminate outer process, preserve partial state | timeout status, timestamps, logs, partial artifacts |
| Turn 1 missing SVG／PNG or renderer failure | stop before feedback; do not repair | failure report and raw files |
| feedback PNG not attached to same session | stop／invalid for visual-feedback claim | session events and attachment failure |
| allowlist violation, cross-group read, unauthorized network, credential exposure | stop immediately; do not continue comparison | path／network／credential evidence |
| researcher design hint or file edit | stop and mark invalid | intervention record |
| model／renderer／font／prompt mismatch | stop before next turn or next run | snapshot diff and deviation decision |
| provider/session failure | preserve run; no automatic rerun | exit status, event log, new-run approval if any |

Token, tool call and renderer call counts are recorded as observational metrics and are not hard stop conditions. This platform does not expose an OS-level hard timeout for a spawned agent to the controller; the execution layer records elapsed time and can request agent closure at 30 minutes, but that is a controller-level stop request and is not reported as a hard stop.

## 9. Pre-run researcher approval checklist

Formal A/B remains **Blocked** until each item is explicitly approved or marked with an accepted exploratory limitation:

本節刻意保留為 formal A/B gate checklist。P3-E2 A 的 exploratory approval 與已接受限制不把下列項目改標為 formal Pass；具體 scope 以 [`freeze-approval-record.md`](./freeze-approval-record.md) 為準。

- [ ] protocol revision in `final-experiment-protocol.md` is approved;
- [ ] Common Input and current package hashes are rechecked;
- [ ] prompt hashes are filled and approved;
- [ ] A/B allowlist is demonstrated with an OS-level or equivalent path boundary; `cwd` alone is insufficient;
- [ ] A/B visible tools, model request, settings and renderer are identical except for package files;
- [ ] model-service network and Agent-tool external network policies are separately evidenced;
- [ ] credential files／tokens are not visible to the Agent process;
- [ ] host skills, `AGENTS.md`, MCP inventory and platform hidden context treatment are snapshotted or explicitly marked Unverified;
- [ ] 30-minute timeout enforcement is available and the start event is defined;
- [ ] no-human-intervention and no-automatic-rerun policies are accepted;
- [ ] anonymous reviewer, evidence custodian and artifact retention path are approved;
- [ ] original `P3-E1d-1 Blocked` record is retained and not superseded by probe-only Pass.

## 10. Freeze approval and execution scope

- Revised exploratory protocol approved for **A — Baseline only**; the approval record is [`freeze-approval-record.md`](./freeze-approval-record.md).
- The original `P3-E1d-1 Blocked` record remains authoritative for formal A/B authorization.
- B, anonymous review, A/B comparison and E4 are outside this run and remain unauthorized.

## 11. Decision

**Exploratory A approved；formal A/B remains Blocked.** This manifest does not authorize B, anonymous review or causal comparison.

## 12. P3-E3 B execution addendum — 2026-12-02

The P3-E3 task instruction separately authorized one B — Knowledge-guided run while retaining the exploratory limitations above. This addendum preserves the preceding freeze state and records the actual execution outcome.

| Item | Result |
| --- | --- |
| Run | `p3-e3-b` |
| Session | `01a23484-81b9-7c22-a228-8e3bc60a6947`; fresh `multi_agent_v1`; `fork_context=false` |
| Treatment input | Seven frozen Knowledge Package files; checksums matched this manifest |
| Turn 1 | Technical failure: agent reported artifacts under `runs/p3-e2-a/output/` |
| Feedback / Turn 2 | Not attempted; same-session PNG attachment was not performed |
| Stop rule | Workspace/condition contamination; no rerun |
| Archive | [`runs/p3-e3-b/`](./runs/p3-e3-b/) |

The partial files were preserved as failure evidence and are not valid B artifacts. This outcome does not authorize E4, scoring, comparison, or a replication.
