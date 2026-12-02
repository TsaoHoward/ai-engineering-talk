# Technical artifact checks — `p3-manual-b`

All checks below were run against the archived copies. Fresh renders were written only under `validation/`.

## Input and runtime

| Check | Result |
|---|---|
| Common Input SHA-256 | Pass: `eafa5e6f1de20ecafcd2c8336718b8b2401f6bc3a122c154655939b8ff4d6389` |
| Initial prompt SHA-256 | Pass: `f7d67631c9d70e1cf3b97a45dfb88d12a0bd9ed1a5eea2659ae6fc6c8e452e51` |
| Feedback prompt SHA-256 | Pass: `4dbca2be614a2b00cff4d5e8c1e79c952a2dfb37253324685ad4ebcdc90e06e9` |
| Knowledge Package | Pass: exactly seven files; all frozen hashes match |
| Renderer script | Pass: `fc8c8a58736dcbe3c1095a99f279ebf7846875704cfd100d141fa86cbd2cfd67` |
| `@resvg/resvg-js` | Pass: `2.6.2`; native binding hash matches frozen manifest |
| Fonts | Pass: both frozen font hashes match |
| Agent runtime | **Deviation:** reports Node `v24.15.0`; prepared manifest says `v22.22.0` |

## Artifact results

| Artifact | SVG SHA-256 | PNG SHA-256 | SVG parse/canvas | PNG decode/size | Report hash alignment | Fresh render/repeatability |
|---|---|---|---|---|---|---|
| Initial | `a8f5d74aebd23db74faedd3222da18301d5edde01fe27421f1bcae14cc39c037` | `679e8a63dc568cca8ff8739ac72fca14372339d480890873c0e231da49ef3cd6` | Pass; 1600×900 | Pass; 1600×900 | Pass | Pass; both fresh renders match submitted PNG and each other |
| Final | `a8f5d74aebd23db74faedd3222da18301d5edde01fe27421f1bcae14cc39c037` | `679e8a63dc568cca8ff8739ac72fca14372339d480890873c0e231da49ef3cd6` | Pass; 1600×900 | Pass; 1600×900 | Pass | Pass; both fresh renders match submitted PNG and each other |

Initial/final SVG and PNG bytes are identical. The raw retry log records the agent's `retain` decision and the final renderer report. The first Turn 2 attempt has no completion event, usage record, or final artifact; it is preserved separately and is not treated as zero cost.

## Evidence limits

The same session ID is present in the Turn 1, interrupted Turn 2, and retry logs. A mechanical image-attachment event is not present in the supplied JSONL; the work log reports the attachment, so feedback continuation is **Unverified**. Knowledge Package access is **confirmed** by the Turn 1 command reading all seven files. No design-quality score is assigned by this technical check.
