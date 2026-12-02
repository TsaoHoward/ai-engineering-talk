# P3 Manual B — Knowledge-guided Run Archive

## Status

Completed with a preserved technical interruption and one researcher-approved technical resume; archived for exploratory comparison only. No design-quality score is assigned here.

| Field | Record |
|---|---|
| Run ID | `p3-manual-b` |
| Source workspace | `/tmp/p3-e3-manual-b.VZYoWO` |
| Session | `01a234c6-e31e-7961-bd7a-e893403dee65` |
| Execution method | independent manual top-level Codex CLI Session |
| Knowledge Package | seven frozen files; Turn 1 log contains a read command covering all seven files |
| Turn 1 | completed; `initial.svg` / `initial.png` present |
| First Turn 2 | interrupted after only `thread.started` and `turn.started`; no completion/usage/final artifact |
| Retry | one researcher-approved technical resume, same session ID, same initial PNG and feedback prompt |
| Retry decision | `retain` |
| Initial/final identity | SVG and PNG bytes identical |
| Automatic rerun | none; retry was explicitly approved and is a protocol deviation |

## Preserved evidence

- `input/` contains the Common Input, frozen shared prompts, and exactly seven Knowledge Package files.
- `artifacts/` contains the original workspace's initial/final SVG and PNG, both renderer reports, and the final observable work log.
- `execution/raw/turn-1.jsonl`, `turn-2-interrupted.jsonl`, `turn-2-retry.jsonl`, `turn-2-retry.stderr`, and `turn-2-retry.exit` are preserved separately; the interrupted log is not overwritten by the retry.
- `environment/` preserves the controller input and renderer manifests and records observed settings.
- `validation/` contains fresh renders made into an independent directory; no original workspace output was overwritten.

## Interpretation boundary

The artifact checks pass, but exact formal-run validity remains **Unverified** because the session renderer reported Node `v24.15.0` while the prepared manifest declared `v22.22.0`, the supplied JSONL does not expose a mechanical image-attachment event, complete OS-level/network/hidden-context isolation is not proven, and the retry may retain partial context from the interrupted Turn 2. This archive is not the original P3-E3 Invalid B run.
