# P3-E4 Findings

Date: 2026-12-02 (Asia/Taipei)
Scope: `p3-manual-a` versus `p3-manual-b`, one exploratory pair

## Findings

1. **Both conditions produced technically valid artifact pairs.** All four
   SVG/PNG instances passed the preserved parse, decode, 1600×900, fresh-render
   hash, and repeatability checks. This is artifact-level evidence only.

2. **The baseline already demonstrated strong task capability.** A initial
   scored 17/18 because of one visible result-header spacing defect and final
   scored 18/18 after a local revision. All semantic, relationship, hierarchy,
   reading-path, and composition dimensions were already scored 3 in A initial.

3. **The Knowledge-guided artifact was already at the rubric ceiling and was
   retained.** B initial and final were byte-identical and each scored 18/18.
   The observable B decision was `retain` on a same-session retry, with the
   first Turn 2 interruption preserved rather than hidden.

4. **Knowledge availability and access are evidenced; causal application is
   not.** B had the seven frozen Knowledge Package files and its Turn 1 log
   records reading all seven. The resulting stacked-band representation is
   observable, but the evidence does not identify which package knowledge, if
   any, caused a particular design choice or score.

5. **The pair does not establish a quality or efficiency winner.** A and B
   finished at the same 18/18 total. Raw usage, tool counts, renderer counts,
   and retry state are descriptive; B's package overhead and interrupted Turn
   2 remain part of its cost record, and wall-clock / hard-stop evidence is
   unavailable.

6. **The review shows a likely ceiling effect.** There were 23 maximum scores
   and one score of 2 across 24 cells. The rubric detected one local polish
   difference but saturated on the rest. This limitation is recorded without
   altering the rubric or re-scoring.

## Evidence boundary

The findings distinguish artifact evidence, design judgment, and unverified
claims in [`e4-comparative-analysis.md`](./e4-comparative-analysis.md). The
following remain unverified: actual image attachment and visual observation in
the same session, hidden reasoning and context, complete isolation,
network/credential policy, exact runtime comparability, complete wall-clock
cost, audience comprehension, accessibility, browser geometry, and
cross-case/general effectiveness.

## Decision

**P3-E4: Completed — exploratory anonymous review and comparative analysis.**

The result is preserved as a bounded descriptive record. It does not release
the original Execution Gate, authorize a formal causal A/B claim, modify the
Evaluation Rubric, authorize replication, enter E5, or modify the formal
presentation.
