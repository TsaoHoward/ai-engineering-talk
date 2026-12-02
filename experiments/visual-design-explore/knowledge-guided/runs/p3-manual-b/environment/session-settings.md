# Session and environment record — `p3-manual-b`

| Item | Observable record |
|---|---|
| Workspace | `/tmp/p3-e3-manual-b.VZYoWO` |
| Session | `01a234c6-e31e-7961-bd7a-e893403dee65` |
| Method | independent manual top-level Codex CLI Session |
| CWD evidence | Turn 1 `pwd` output matched the workspace path |
| Agent-reported Node | `v24.15.0` in both supplied renderer reports |
| Prepared manifest Node | `v22.22.0` |
| Renderer | `@resvg/resvg-js@2.6.2` |
| Renderer/font bytes | match the frozen script, native binding, and font hashes |
| Model alias / reasoning / service setting | Unavailable in supplied JSONL |
| Network policy | not independently exposed; Unverified |
| OS-level file isolation | not independently exposed; Unverified |
| Hard timeout evidence | not exposed; Unavailable |
| Image attachment event | not present in supplied JSONL; work log reports attachment; Unverified |
| Resume context | first Turn 2 was interrupted; retry used the same session and may retain partial context; exact provider context is Unverified |

The supplied Turn 1 directory listing visibly included hidden execution directories in the workspace environment. No file-read evidence for those entries is present in the supplied logs; complete allowlist isolation therefore remains Unverified.
