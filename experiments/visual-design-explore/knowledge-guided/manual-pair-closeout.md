# P3 Manual A/B Archive Closeout and E4 Review Preparation

Date: 2026-12-02
Scope: new manual exploratory pair only; no design-quality scoring

## Pair boundary

| Condition | New archive | Source workspace | Session |
|---|---|---|---|
| Manual A | [`runs/p3-manual-a/`](./runs/p3-manual-a/) | `/tmp/p3-e3-manual-a.oYF9Ke` | `01a234aa-4ac0-7c01-92cd-4d2a274108d4` |
| Manual B | [`runs/p3-manual-b/`](./runs/p3-manual-b/) | `/tmp/p3-e3-manual-b.VZYoWO` | `01a234c6-e31e-7961-bd7a-e893403dee65` |

The original P3-E2 Baseline archive, P3-E3 Invalid archive, and Execution Gate Blocked record remain preserved and are excluded from this pair. The new run IDs do not overwrite any prior record.

## Archive outcome

- A: initial and final artifacts are technically valid at the file/render level; source and PNG bytes differ; observable Turn 2 decision is `revise`.
- B: initial and final artifacts are technically valid at the file/render level; source and PNG bytes are identical; observable retry Turn 2 decision is `retain`.
- B's first Turn 2 interruption is preserved in full and is not treated as zero cost or silently folded into the retry.
- Both archives preserve input snapshots, B's seven Knowledge Package files, artifacts, renderer reports, work logs, raw JSONL, B retry stderr/exit, runtime manifests, and independent validation renders.
- No design-quality score, A/B superiority claim, or hidden-reasoning claim is made.

## Technical verification

The common and condition-specific checks are recorded in each archive's [`artifact-checks.md`](./runs/p3-manual-a/artifact-checks.md) and [`artifact-checks.md`](./runs/p3-manual-b/artifact-checks.md):

- frozen input and Knowledge Package hashes match;
- renderer script, resvg version, native binding, and font hashes match;
- SVG parse, PNG decode, and 1600×900 dimensions pass;
- submitted renderer reports align with archived SVG/PNG hashes;
- fresh renders in separate validation directories match submitted PNGs and repeat byte-for-byte;
- A initial/final differs; B initial/final is byte-identical.

The session reports use Node `v24.15.0`, while the prepared manifest declared `v22.22.0`. Both manual sessions share the observed runtime, but exact frozen-runtime validity is Unverified. Complete OS-level isolation, hidden context, network/credential boundary, and machine-readable image-attachment evidence are also Unverified.

## Observable behavior and cost

See [`manual-pair-observable-behavior.md`](./manual-pair-observable-behavior.md). Raw usage fields remain in the original JSONL copies; no reasoning tokens are double-counted and no per-turn/cumulative assumption is made. The interrupted B Turn 2 has no completion usage record and is not assigned zero cost.

## E4 reviewer preparation

The independent reviewer workspace is:

`/tmp/p3-e4-reviewer.XrljfY`

It contains only the Common Input, frozen evaluation rubric, four opaque artifact instances, and condition-neutral technical facts. It contains no repository, research records, Knowledge Package, raw logs, session IDs, or mapping. The reviewer workspace manifest and restricted mapping are documented in [`e4-review-package/manifest.md`](./e4-review-package/manifest.md) and [`e4-review-package/anonymous-mapping-restricted.md`](./e4-review-package/anonymous-mapping-restricted.md).

The B initial/final pair is intentionally retained as two anonymous instances despite byte identity. This duplicate-content limitation is recorded in the package manifest and must not be concealed from the researcher; it is not exposed as condition or stage to a reviewer.

No Reviewer Agent was started and no score was collected.

## Final judgments

| Decision | Result | Reason |
|---|---|---|
| Technical validity | **Unverified** | Artifact-level checks pass, but runtime, attachment, and complete isolation evidence do not establish the full frozen contract |
| Exploratory comparability | **Conditional** | Same manual mechanism and observed runtime; B retry/context carryover and isolation/runtime deviations limit interpretation |
| E4 Review Readiness | **Conditional** | Blind package is prepared and mapping is separated, but review remains subject to researcher approval and the recorded technical limitations |

The original Execution Gate remains **Blocked**. This closeout does not authorize a formal A/B causal claim or any E4 scoring activity.
