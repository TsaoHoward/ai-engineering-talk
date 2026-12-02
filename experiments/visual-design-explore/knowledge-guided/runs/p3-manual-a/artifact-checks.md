# Technical artifact checks — `p3-manual-a`

All checks below were run against the archived copies. Fresh renders were written only under `validation/`.

## Input and runtime

| Check | Result |
|---|---|
| Common Input SHA-256 | Pass: `eafa5e6f1de20ecafcd2c8336718b8b2401f6bc3a122c154655939b8ff4d6389` |
| Initial prompt SHA-256 | Pass: `f7d67631c9d70e1cf3b97a45dfb88d12a0bd9ed1a5eea2659ae6fc6c8e452e51` |
| Feedback prompt SHA-256 | Pass: `4dbca2be614a2b00cff4d5e8c1e79c952a2dfb37253324685ad4ebcdc90e06e9` |
| Renderer script | Pass: `fc8c8a58736dcbe3c1095a99f279ebf7846875704cfd100d141fa86cbd2cfd67` |
| `@resvg/resvg-js` | Pass: `2.6.2`; native binding hash matches frozen manifest |
| Fonts | Pass: both frozen font hashes match |
| Agent runtime | **Deviation:** reports Node `v24.15.0`; prepared manifest says `v22.22.0` |

## Artifact results

| Artifact | SVG SHA-256 | PNG SHA-256 | SVG parse/canvas | PNG decode/size | Report hash alignment | Fresh render/repeatability |
|---|---|---|---|---|---|---|
| Initial | `4c9b10e72e06ea61beda12d24252f1757417b1bfe8b702ff1d85f531e89d938a` | `66dbcd1be077109ca024ac9d517f0f90326db006548d874d6e5b00dc6f1019bf` | Pass; 1600×900 | Pass; 1600×900 | Pass | Pass; both fresh renders match submitted PNG and each other |
| Final | `89574aa9f543341f324749c02b8832310979232af955b08fba2d4b79b0e96e69` | `792ec466267cf73f8717a2e07341256cc3ca4cd7c6cf3892d2328d14f7a776dd` | Pass; 1600×900 | Pass; 1600×900 | Pass | Pass; both fresh renders match submitted PNG and each other |

Initial/final SVG and PNG bytes are different. The raw Turn 2 log records the agent's `revise` decision and the final renderer report.

## Evidence limits

The same session ID is present in both supplied turn logs. A mechanical image-attachment event is not present in the supplied JSONL; the work log reports the attachment, so feedback continuation is **Unverified**. No design-quality score is assigned by this technical check.
