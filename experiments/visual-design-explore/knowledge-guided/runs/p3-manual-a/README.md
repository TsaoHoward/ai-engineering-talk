# P3 Manual A — Baseline Run Archive

## Status

Completed manual exploratory run; archived for descriptive comparison only. No design-quality score is assigned here.

| Field | Record |
|---|---|
| Run ID | `p3-manual-a` |
| Source workspace | `/tmp/p3-e3-manual-a.oYF9Ke` |
| Session | `01a234aa-4ac0-7c01-92cd-4d2a274108d4` |
| Execution method | independent manual top-level Codex CLI Session |
| Turn 1 | completed; `initial.svg` / `initial.png` present |
| Feedback / Turn 2 | same session ID in supplied log; agent reported attached PNG; attachment event not present in supplied JSONL (**Unverified**) |
| Turn 2 decision | `revise` |
| Initial/final identity | different SVG and PNG bytes |
| Automatic rerun | none |

## Preserved evidence

- `input/` contains the Common Input and the two frozen shared prompts.
- `artifacts/` contains the original workspace's initial/final SVG and PNG, both renderer reports, and the final observable work log.
- `execution/raw/turn-1.jsonl` and `turn-2.jsonl` are byte-preserved copies of the supplied execution logs.
- `environment/` preserves the controller input and renderer manifests and records observed settings.
- `validation/` contains fresh renders made into an independent directory; no original workspace output was overwritten.

## Interpretation boundary

The artifact checks pass, but exact formal-run validity remains **Unverified** because the session renderer reported Node `v24.15.0` while the prepared manifest declared `v22.22.0`, the supplied JSONL does not expose a mechanical image-attachment event, and complete OS-level/network/hidden-context isolation is not proven. This archive is not the original P3-E2 A run.
