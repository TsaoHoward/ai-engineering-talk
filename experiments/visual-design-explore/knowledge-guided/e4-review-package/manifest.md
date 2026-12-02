# E4 Anonymous Reviewer Package Manifest

Status: prepared only; no Reviewer Agent started and no score collected.

## Reviewer workspace

`/tmp/p3-e4-reviewer.XrljfY`

The workspace is outside the research repository and contains no research repository, research records, Knowledge Package, raw execution events, session IDs, or researcher mapping.

## Allowed package contents

- `input/common-input.md` — SHA-256 `eafa5e6f1de20ecafcd2c8336718b8b2401f6bc3a122c154655939b8ff4d6389`
- `input/evaluation-rubric.md` — SHA-256 `363c13f86d3e48f1e6b51049e88d62e0cc593e46686f0f7939086e2315fa5b13`
- four opaque SVG/PNG artifact pairs under `artifacts/`
- four condition-neutral technical fact files under `technical/`

## Opaque IDs and randomized presentation order

Artifact IDs:

`64658950`, `a8856798`, `069a415b`, `4c5adf06`

Presentation order:

1. `069a415b`
2. `64658950`
3. `4c5adf06`
4. `a8856798`

The ID-to-condition/stage mapping is deliberately absent from this package and is restricted to [`anonymous-mapping-restricted.md`](./anonymous-mapping-restricted.md). The package does not disclose A/B, initial/final, retain/revise, execution order, interruption, or retry state.

## Duplicate-content limitation

Two of the four artifacts have identical SVG and PNG bytes. They remain separate anonymous instances as required. This may affect blind-review independence and must be considered in the researcher-side limitation record; it is not labeled in the reviewer workspace.

## Metadata screening

The four SVG files were scanned for research/session/condition/workspace labels and contain no such metadata or comments. PNG files were copied as derived review instances and contain no readable source-path or session marker in the available string scan. Original artifacts remain in their run archives unchanged.
