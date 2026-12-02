# P3-E3 B — Preflight Snapshot

## Repository and PR

| Item | Result |
| --- | --- |
| Branch | `experiment/visual-design-explore` |
| HEAD / requested baseline | `771eb1c7bea64a39547862196c35619270aefb3c` / `771eb1c` |
| Working tree before launch | clean |
| Draft PR | #21, `OPEN`, `DRAFT` |
| PR head | `771eb1c7bea64a39547862196c35619270aefb3c`, matches HEAD |
| E2 archive | `p3-e2-a` present and previously archived; no A rerun requested |

## Frozen input checksums

| Item | SHA-256 |
| --- | --- |
| `input/common-input.md` | `eafa5e6f1de20ecafcd2c8336718b8b2401f6bc3a122c154655939b8ff4d6389` |
| `input/initial-prompt.md` | `f7d67631c9d70e1cf3b97a45dfb88d12a0bd9ed1a5eea2659ae6fc6c8e452e51` |
| `input/feedback-prompt.md` | `4dbca2be614a2b00cff4d5e8c1e79c952a2dfb37253324685ad4ebcdc90e06e9` |
| `input/knowledge/index.md` | `a9bf7c4f052a44ab75f02e9025e74d30774dc7a015a2234b6be5f3ef9f54f9fd` |
| `input/knowledge/semantic.md` | `65a9f6e1edc3e91f475904dc59892ab5125cde8018cb476a1a574565660bfc83` |
| `input/knowledge/representation.md` | `b8492bb5bb371072c874549123931a6be97ab800b58d79c851a2e0b758d2aea3` |
| `input/knowledge/construction.md` | `113adeccc9ba4ca772e348af8f50171d2daa027394b56191c284221300e8c6d0` |
| `input/knowledge/composition.md` | `5e3cc51b3a14aa6e8156239bb12095b15eb5b17b762877c76f8f44b7264df7a1` |
| `input/knowledge/sequence.md` | `4e76f3fa54786872c3c5780e239a4430097719d294663c4b0beecf19312e4c0e` |
| `input/knowledge/verification.md` | `5ad3786d8f2dad7a74523a7ca03e0f5f3b6368a299da5efe611c30491767d7fc` |

## Shared execution snapshot

| Item | Frozen / observed value |
| --- | --- |
| Session mechanism | `multi_agent_v1`; fresh session; `fork_context=false` |
| Model alias | inherited current platform model; exact alias unavailable |
| Reasoning / service setting | inherited current platform settings; exact values unavailable |
| Renderer candidate | `@resvg/resvg-js@2.6.2`; native binding `56c967fa1e26484021a1a32d5b4e6b75cfe789ec396d58ec1bb87f4d7e7d39b8` |
| Renderer script | `fc8c8a58736dcbe3c1095a99f279ebf7846875704cfd100d141fa86cbd2cfd67` |
| Node | `v22.22.0` |
| Font policy | `loadSystemFonts=false` |
| DejaVu Sans | `ae7b7855e115a5966d8b1b3f80f254ccc117ec86f9965e202ee2940453837280` |
| Noto Sans SC | `450625c8d46ab3df97b7904ded955ec2746d17ec76740cb1e91d1ba63a0f89af` |
| Canvas target | `1600 × 900` |
| Observation boundary | 30 minutes from first agent action; controller hard timeout not exposed |

## Isolation and observability

The controller-prepared workspace was `/tmp/p3-e3-b.jm3Ij0` and contained only the B allowlist plus an empty `output/`. The platform did not expose a file-read/tool trace or prove that the Designer session was mapped to that workspace. The Turn 1 completion instead reported the existing A archive path, so isolation is failed/invalid for this run. Usage, tool count, and exact model settings remain Unavailable/Unverified; no estimates were entered.
