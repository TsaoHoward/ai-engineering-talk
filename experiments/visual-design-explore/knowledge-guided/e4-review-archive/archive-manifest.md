# E4 Anonymous Review Archive

Date: 2026-12-02 (Asia/Taipei)

This archive preserves the completed anonymous artifact review and its raw
execution evidence. It was copied from `/tmp/p3-e4-reviewer.XrljfY` after the
reviewer finished. The archive is not a rerun, score revision, or artifact
repair.

## Anonymous boundary

- The archive contains the reviewer-approved inputs, four opaque SVG/PNG pairs,
  condition-neutral technical facts, reviewer outputs, and reviewer execution
  evidence.
- `anonymous-mapping-restricted.md` is intentionally not copied here.
- No condition, stage, retain/revise decision, or execution order is exposed
  by this archive manifest.
- The duplicate-content limitation is preserved: `069a415b` and `4c5adf06`
  have identical SVG and PNG hashes but remain separate anonymous instances.

## Source and scope

| Archive area | Source |
|---|---|
| `package/input/` | `/tmp/p3-e4-reviewer.XrljfY/input/` |
| `package/artifacts/` | `/tmp/p3-e4-reviewer.XrljfY/artifacts/` |
| `package/technical/` | `/tmp/p3-e4-reviewer.XrljfY/technical/` |
| `review-output/` | `/tmp/p3-e4-reviewer.XrljfY/output/` |
| `execution/` | `/tmp/p3-e4-reviewer.jsonl`, `/tmp/p3-e4-reviewer.stderr` |

## SHA-256

| File | SHA-256 |
|---|---|
| `package/input/common-input.md` | `eafa5e6f1de20ecafcd2c8336718b8b2401f6bc3a122c154655939b8ff4d6389` |
| `package/input/evaluation-rubric.md` | `363c13f86d3e48f1e6b51049e88d62e0cc593e46686f0f7939086e2315fa5b13` |
| `package/artifacts/069a415b.svg` | `a8f5d74aebd23db74faedd3222da18301d5edde01fe27421f1bcae14cc39c037` |
| `package/artifacts/069a415b.png` | `679e8a63dc568cca8ff8739ac72fca14372339d480890873c0e231da49ef3cd6` |
| `package/artifacts/64658950.svg` | `4c9b10e72e06ea61beda12d24252f1757417b1bfe8b702ff1d85f531e89d938a` |
| `package/artifacts/64658950.png` | `66dbcd1be077109ca024ac9d517f0f90326db006548d874d6e5b00dc6f1019bf` |
| `package/artifacts/4c5adf06.svg` | `a8f5d74aebd23db74faedd3222da18301d5edde01fe27421f1bcae14cc39c037` |
| `package/artifacts/4c5adf06.png` | `679e8a63dc568cca8ff8739ac72fca14372339d480890873c0e231da49ef3cd6` |
| `package/artifacts/a8856798.svg` | `89574aa9f543341f324749c02b8832310979232af955b08fba2d4b79b0e96e69` |
| `package/artifacts/a8856798.png` | `792ec466267cf73f8717a2e07341256cc3ca4cd7c6cf3892d2328d14f7a776dd` |
| `package/technical/069a415b.json` | `c15328627e9ace9856c8f16ff33819a0b752dde9ae2a87898c64dfdc3ee87a81` |
| `package/technical/64658950.json` | `61c9fc96ff2d0c4137fa42c52a9126054cf536a70ce8adf814f0aa168558c427` |
| `package/technical/4c5adf06.json` | `983e7d4b4d389c95e5d2316afd3669df613958b7f9ebd65a379c40f8f91f828c` |
| `package/technical/a8856798.json` | `698b9656d3911482ad2153e83e68a4888a29d3cb383a1c87a2946e0e434168f3` |
| `review-output/artifact-review.md` | `361ff450d49610489d9f3cb4d9f3f4d1cee5794a321c6f5adc354ed329f1e595` |
| `review-output/scores.json` | `df7b960804c37f708b28c2688c137acd51ac4cdf741e3bc6608acb7112814273` |
| `review-output/review-limitations.md` | `45f0d1a10919d501a9dba3bf38a0c4af6404b87df5506368a16d7a825699c1cc` |
| `execution/p3-e4-reviewer.jsonl` | `7a68a1a2cbc760a0ff3de3eef50d05818af7b24c494d615d6c035d8d77393f71` |
| `execution/p3-e4-reviewer.stderr` | `bc542e446094d136115ee490af65a4bd93def7ad6f4f8cff3a2c35729847e129` |

## Closeout verification

- All expected package, output, and execution files are present.
- `scores.json` is valid JSON and contains six rubric dimensions for each of
  the four anonymous IDs.
- Each technical JSON agrees with its archived SVG/PNG hashes and reports
  parse/decode, 1600×900 canvas, fresh-render hash equality, and repeatability.
- Reviewer output records actual PNG inspection in the registered order:
  `069a415b`, `64658950`, `4c5adf06`, `a8856798`.
- The archive contains no mapping file or other mapping-named/session-named
  reviewer-package file.

The reviewer score is preserved as received: 24 rubric cells, 23 scores of 3,
one score of 2, total 71/72. This is a descriptive review result; no ceiling
effect adjustment or re-scoring is performed in the archive.
