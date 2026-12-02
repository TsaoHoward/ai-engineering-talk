# Manual pair protocol deviation and evidence record

## Approved execution-method change

- The failed `multi_agent_v1` mechanism was replaced by independent manual top-level Codex CLI Sessions for both conditions.
- The two new runs use independent run IDs `p3-manual-a` and `p3-manual-b`; the original `p3-e2-a` and `p3-e3-b` archives are not part of this pair and were not overwritten.
- Common Input, frozen prompts, Knowledge Package, renderer, font files, and evaluation rubric were not modified.

## Recorded deviations

| Item | Evidence | Classification / consequence |
|---|---|---|
| Manual top-level execution instead of `multi_agent_v1` | Session IDs and raw JSONL under each archive's `execution/raw/` | Approved execution-method revision; exploratory-only |
| Agent Node runtime | Both agent renderer reports say `v24.15.0`; prepared manifest says `v22.22.0` | Observable mismatch; both runs share the observed runtime, but exact frozen runtime validity is Unverified |
| Hidden directory entries | Turn 1 directory listings expose `.agents`, `.aws`, `.codex`, `.git` entries | Complete OS-level file isolation is Unverified; no file-read evidence for those entries was found |
| Image feedback attachment | Work logs state attachment; supplied JSONL has no attachment event | Same-session continuation is Unverified |
| B Turn 2 interruption | `turn-2-interrupted.jsonl` contains only start events | Preserved technical interruption; no usage is treated as zero |
| B technical resume | One retry, same session, same initial PNG and feedback prompt, explicitly approved by the researcher | Retry may carry partial context; not an unbiased original two-turn completion |
| B retry stderr | One non-fatal missing-SKILL-frontmatter error; exit file contains `0` | Preserved raw; no credential or unrelated personal data found; provider/tool environment deviation recorded |
| Network / credential boundary | No complete policy or denial trace in supplied evidence | Unverified; no external design-data use is claimed |
| Hard timeout | No controller-enforced hard-timeout evidence | Unavailable |

## Confirmed, observable, and unverified boundaries

### Confirmed

- Both pairs have parseable 1600×900 SVG and decodable 1600×900 PNG artifacts.
- Renderer reports and fresh renders have matching SVG/PNG hashes; repeat renders are byte-repeatable.
- A initial/final bytes differ and its raw Turn 2 reports `revise`.
- B initial/final bytes match and its retry raw Turn 2 reports `retain`.
- B Turn 1 log contains a command reading all seven Knowledge Package files.
- The raw B interruption, retry JSONL, stderr, and exit code are preserved separately.

### Observable but not forcefully controlled

- `pwd` output matched each prepared workspace.
- The same manual execution method and same observed Node runtime were used for A and B.
- No supplied log contains a credential, secret, password, bearer token, or unrelated user-data pattern. No cleanup was required; the raw stderr is retained.

### Unverified or unavailable

- Complete filesystem isolation, hidden context, network/credential policy, exact model alias, reasoning/service settings, complete wall-clock duration, and machine-readable PNG attachment events.
- Whether usage fields are per-turn or cumulative.
- Whether B retry retained any partial provider context beyond the observable same session ID.

## Consequence

This pair is an exploratory comparison record only. The deviations prevent a claim that the original frozen two-turn protocol was completed without deviation or that a formal causal A/B comparison is established. No design-quality score is assigned in this record.
