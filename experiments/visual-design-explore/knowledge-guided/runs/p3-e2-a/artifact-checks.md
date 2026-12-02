# P3-E2 A — Objective Artifact Checks

These checks are technical artifact checks only. They are not visual-quality scores and do not replace the independent E4 reviewer.

| Check | Result | Evidence |
| --- | --- | --- |
| Initial SVG parse | PASS | standard-library XML parser |
| Final SVG parse | PASS | standard-library XML parser |
| Initial renderer | PASS | `@resvg/resvg-js@2.6.2`; report records 1600×900 |
| Final renderer | PASS | `@resvg/resvg-js@2.6.2`; report records 1600×900 |
| Initial PNG dimensions | PASS | 1600×900 RGBA PNG; renderer report and `file` |
| Final PNG dimensions | PASS | 1600×900 RGBA PNG; renderer report and `file` |
| Initial SVG → PNG hash alignment | PASS | report input/output hashes match archived bytes |
| Final SVG → PNG hash alignment | PASS | report input/output hashes match archived bytes |
| Initial fresh-render repeatability | PASS | repeat PNG byte-identical to agent PNG |
| Final fresh-render repeatability | PASS | repeat PNG byte-identical to agent PNG |
| Initial/final retain identity | PASS | SVG and PNG SHA-256 values are identical |
| Fixed font checksums | PASS | DejaVu Sans `ae7b7855e115a5966d8b1b3f80f254ccc117ec86f9965e202ee2940453837280`; Noto Sans SC `450625c8d46ab3df97b7904ded955ec2746d17ec76740cb1e91d1ba63a0f89af` |

## Archived SHA-256

| Artifact | SHA-256 |
| --- | --- |
| `artifacts/initial.svg` | `21a95c95ee028ecb22b4053d3d5bdcfb572cee3d9c4915f8115994bf6fcd15a8` |
| `artifacts/initial.png` | `e578eb0df497b660762959045d82d06c51c519e093ab663af9d3cb4734d2ba62` |
| `artifacts/final.svg` | `21a95c95ee028ecb22b4053d3d5bdcfb572cee3d9c4915f8115994bf6fcd15a8` |
| `artifacts/final.png` | `e578eb0df497b660762959045d82d06c51c519e093ab663af9d3cb4734d2ba62` |
| `validation/initial-repeat.png` | `e578eb0df497b660762959045d82d06c51c519e093ab663af9d3cb4734d2ba62` |
| `validation/final-repeat.png` | `e578eb0df497b660762959045d82d06c51c519e093ab663af9d3cb4734d2ba62` |

The final renderer report records the same final input/output hashes and fixed font checksums. The agent's final source is identical to its initial source, which is the observable basis for the `retain` record; no quality conclusion is drawn.
