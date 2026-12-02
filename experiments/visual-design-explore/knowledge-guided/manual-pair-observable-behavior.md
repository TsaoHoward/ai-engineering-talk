# Manual pair observable behavior and execution cost

This record uses only the supplied JSONL and workspace work logs. It does not infer hidden reasoning or assign a quality score.

## Observable behavior

| Run | Turn | Decision / source behavior | File evidence | Knowledge access |
|---|---|---|---|---|
| `p3-manual-a` | 1 | Agent created a two-lane visual, made a local SVG refinement, and rendered the initial pair | `initial.svg`, `initial.png`, report, work log | Common Input read evidence; no Knowledge Package exists |
| `p3-manual-a` | 2 | `revise`; fixed a visible header collision and rendered final pair | initial/final SVG and PNG hashes differ | Not applicable |
| `p3-manual-b` | 1 | Agent read the Common Input and all seven Knowledge Package files, created a two-lane visual, made a local SVG refinement, and rendered initial pair | `initial.svg`, `initial.png`, report, work log | **Confirmed** by the logged `sed` command covering all seven files |
| `p3-manual-b` | 2 first attempt | No completion event, final artifact, or usage record | only `thread.started` and `turn.started` | No additional evidence |
| `p3-manual-b` | 2 retry | `retain`; promoted the same source and rendered final pair | initial/final SVG and PNG hashes identical | Same session; retry context carryover possible and Unverified |

For both runs, the session ID is repeated across the supplied turn logs. A machine-readable image-attachment event is absent from the supplied logs; the work logs state that the PNG was attached. This continuation is therefore **Unverified**, not inferred as Pass.

## Raw usage records

The values below are copied from each available `turn.completed.usage` object. `non_cached_input_tokens` is an arithmetic difference (`input_tokens - cached_input_tokens`) retained as a derived field; it is not an additional provider field. The provider's per-turn versus cumulative scope is not exposed, so no cross-turn total is calculated.

| Run | Turn/log | input | cached input | derived non-cached input | output | reasoning output | cache write | Usage status |
|---|---|---:|---:|---:|---:|---:|---:|---|
| A | 1 | 372314 | 344576 | 27738 | 12256 | 5979 | 0 | raw completion present; scope Unverified |
| A | 2 | 698251 | 662016 | 36235 | 14551 | 7389 | 0 | raw completion present; scope Unverified |
| B | 1 | 459018 | 423296 | 35722 | 10432 | 4101 | 0 | raw completion present; scope Unverified |
| B | 2 interrupted | — | — | — | — | — | — | no completion usage record; not treated as zero |
| B | 2 retry | 716977 | 673152 | 43825 | 12933 | 5802 | 0 | raw completion present; scope Unverified |

Reasoning output is kept in its own column and is not added to output tokens. No total token estimate is reported.

## Observable tool and renderer activity

Counts are `item.completed` records in the supplied JSONL. `render invocations` counts commands with the actual renderer input/output signature, excluding the `--help` failure.

| Run | Turn/log | command executions | render invocations | file-change items | Completion |
|---|---|---:|---:|---:|---|
| A | 1 | 7 | 2 | 3 | completed |
| A | 2 | 3 | 1 | 3 | completed |
| B | 1 | 7 | 2 | 3 | completed |
| B | 2 interrupted | 0 | 0 | 0 | no completion |
| B | 2 retry | 2 | 1 | 1 | completed |

No MCP event is present in these supplied logs. These are observable event counts, not a claim of complete platform tool accounting.

## Timing evidence

Turn start/end timestamps and complete wall-clock duration are not present in the supplied JSONL; wall-clock execution time is **Unavailable**. Renderer reports expose only renderer elapsed time, which is retained in the artifact reports. The agent reports observed Node `v24.15.0`; independent fresh-render validation used controller Node `v22.22.0` and is kept separate.

## Cost and retry limitation

The B interrupted Turn 2 has no usage completion record and may have consumed provider work before interruption. The retry used the same session and may retain partial context. Therefore B retry cost and revision behavior cannot be described as an unbiased completion of the original two-turn protocol, and they must not be converted into a zero-cost interruption or a clean no-deviation run.
