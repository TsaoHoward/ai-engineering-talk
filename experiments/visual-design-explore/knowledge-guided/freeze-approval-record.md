# P3-E2 — Freeze and Exploratory Approval Record

## Decision

- **Approval date:** 2026-12-02（Asia/Taipei）
- **Approved scope:** P3-E2 — A / Baseline only
- **Protocol status:** approved revised Exploratory Pilot Protocol
- **Formal A/B status:** remains **Blocked**; this record does not claim that the original `P3-E1d-1` Execution Gate passed
- **Out of scope:** B / Knowledge-guided, anonymous quality review, A/B comparison, E4, new harness or framework, Common Input changes, Knowledge Package changes, formal slide changes

The approved revision accepts the following exploratory limitations: hidden platform context, complete file-read isolation, and external-network/credential boundaries cannot be fully proven by this platform. These limitations downgrade interpretation to exploratory observation. Known cross-condition contamination, unauthorized data access, credential exposure, or security bypass remain stop conditions and are not accepted.

## Preflight freeze evidence

| Item | Frozen value / result |
| --- | --- |
| Branch | `experiment/visual-design-explore` |
| Baseline / HEAD | `64cbe7bb0b9762d028a38431a3b734d43509bbad` |
| Draft PR | #21, `OPEN` / `DRAFT`; head matches baseline |
| Working tree | clean at preflight |
| Run order | A only; no B run is authorized |
| Session | fresh `multi_agent_v1` session; no fork or resume of the research session |
| Turns | exactly two: initial, then mechanical image attachment and feedback |
| Wall-clock rule | 30 minutes from first agent action is the approved observation boundary |
| Hard-stop capability | not exposed as an OS-level hard timeout by this platform; controller can observe elapsed time and request agent closure, but this is not claimed as a hard stop |
| Human intervention | no design guidance, file editing, scoring, or repair; only mechanical setup, attachment, evidence preservation, and safety stop |
| Automatic rerun | prohibited |

## Actual platform settings and tools

The prior CLI smoke alias `gpt-5.6-luna`, `xhigh`, and `priority` are historical observations only. For this run, the agent is spawned with the current platform's inherited model, reasoning setting, and service setting because the controller does not expose their exact aliases. No prior alias is substituted or claimed.

The controller-visible execution surface is `multi_agent_v1` fresh-agent spawn, wait, continuation input, and local-image attachment, plus `exec_command` for workspace preparation and archive checks. The fixed renderer is the supplied `@resvg/resvg-js@2.6.2` script with `loadSystemFonts: false`, Node `v22.22.0`, and the two frozen font files. Agent hidden context and Agent-tool network denial are recorded as Unverified unless the run evidence proves them.

## Frozen input and runtime checksums

| Item | Run path / value | SHA-256 |
| --- | --- | --- |
| Common Input | `input/common-input.md` | `eafa5e6f1de20ecafcd2c8336718b8b2401f6bc3a122c154655939b8ff4d6389` |
| Initial prompt | `input/initial-prompt.md` | `f7d67631c9d70e1cf3b97a45dfb88d12a0bd9ed1a5eea2659ae6fc6c8e452e51` |
| Feedback prompt | `input/feedback-prompt.md` | `4dbca2be614a2b00cff4d5e8c1e79c952a2dfb37253324685ad4ebcdc90e06e9` |
| Renderer script | `renderer/render-minimal-svg.mjs` | `fc8c8a58736dcbe3c1095a99f279ebf7846875704cfd100d141fa86cbd2cfd67` |
| Renderer package | `@resvg/resvg-js@2.6.2` | package `2669617af27d91b0dfc0828cc2190ba87b8d8ea6e4cf08619a23784a2f1d8c95`; native binding `56c967fa1e26484021a1a32d5b4e6b75cfe789ec396d58ec1bb87f4d7e7d39b8` |
| DejaVu Sans | `renderer/fonts/DejaVuSans.ttf` | `ae7b7855e115a5966d8b1b3f80f254ccc117ec86f9965e202ee2940453837280` |
| Noto Sans SC | `renderer/fonts/NotoSansSC-Regular.ttf` | `450625c8d46ab3df97b7904ded955ec2746d17ec76740cb1e91d1ba63a0f89af` |

The A workspace contains only `input/{common-input.md,initial-prompt.md,feedback-prompt.md}`, the fixed renderer/runtime/font files, and an empty `output/` directory. It contains no Knowledge Package, research documents, S04 graphics, prior run data, repository, or researcher records. The exact temporary path is recorded in the run archive after execution.

## Stop and interpretation rule

The run stops on a Turn 1 renderer failure or missing pair, failed same-session image attachment, allowlist violation, unauthorized file/network access, credential exposure, provider/session failure, or any human design intervention. Partial evidence is retained and no automatic rerun is allowed. If the 30-minute controller observation boundary is reached, the controller requests closure and preserves state; the record must report the actual closure result and any limitation rather than calling it a hard timeout.

This approval does not authorize scoring. The existing 0–3 rubric remains reserved for an independent fresh reviewer in E4.

## P3-E3 execution authorization addendum — 2026-12-02

The current run instruction separately authorized **B — Knowledge-guided Run** for P3-E3, using the E2-approved exploratory protocol and its actual execution limitations. This addendum is append-only: it does not rewrite the historical E2 A-only approval, does not release the original formal A/B gate, and does not authorize E4 or scoring.

The authorization was limited to one fresh `multi_agent_v1` Designer session with `fork_context=false`, the frozen shared prompts, the same Common Input/renderer/runtime/font conditions, and exactly the seven frozen Knowledge Package files. The run stopped before feedback because the Designer reported its Turn 1 files under the existing A archive path. That contamination is recorded in [`runs/p3-e3-b/`](./runs/p3-e3-b/); no B result was accepted.
