# P3-E4 Comparative Analysis

Date: 2026-12-02 (Asia/Taipei)
Scope: the new manual exploratory pair only (`p3-manual-a` and
`p3-manual-b`)

This analysis was performed after the anonymous review output and execution
evidence were archived at
[`e4-review-archive/`](./e4-review-archive/). The researcher-only mapping was
then used to associate anonymous artifact IDs with run and stage. The original
Execution Gate remains **Blocked**. This is a descriptive exploratory analysis,
not a causal A/B result or a method ranking.

## Evidence convention

- **Artifact Evidence** is directly checkable in an artifact, hash, technical
  report, or raw event.
- **Design Judgment** is the reviewer's qualitative interpretation of the
  supplied static artifact.
- **Unverified** means the current evidence cannot establish the claim.

The anonymous review was not re-scored. The original 0–3 rubric and its
`Unverified` policy are unchanged.

## 1. Anonymous score reconstruction

| Run / stage | Anonymous ID | Semantic | Relationships | Hierarchy | Reading path | Composition / density | Visible defects | Total |
|---|---|---:|---:|---:|---:|---:|---:|---:|
| A initial | `64658950` | 3 | 3 | 3 | 3 | 3 | 2 | **17/18** |
| A final | `a8856798` | 3 | 3 | 3 | 3 | 3 | 3 | **18/18** |
| B initial | `069a415b` | 3 | 3 | 3 | 3 | 3 | 3 | **18/18** |
| B final | `4c5adf06` | 3 | 3 | 3 | 3 | 3 | 3 | **18/18** |

**Artifact Evidence:** All four artifacts have parseable SVG, 1600×900 canvas,
decodable 1600×900 PNG, matching submitted/fresh-render hashes, and
byte-repeatable fresh renders. These checks are recorded in the anonymous
archive and the pair-specific
[`artifact-checks.md`](./runs/p3-manual-a/artifact-checks.md) and
[`artifact-checks.md`](./runs/p3-manual-b/artifact-checks.md).

The review contains 24 score cells: 23 scores of 3, one score of 2, and a
total of 71/72. The one non-maximum score is A initial's visible-defect score.

## 2. Initial and final artifact quality

### A — Baseline

**Artifact Evidence:** A initial (`64658950`) is a complete four-column
contract trace. The reviewer identified one local visible defect: the green
result header visually concatenated `PROJECT-CONVENTION RESULT` and
`COMPATIBLE`. A final (`a8856798`) has different SVG and PNG hashes, and the
reviewer reported the spacing as corrected. Semantic correctness,
necessary relationships, visual hierarchy, reading path, and composition /
density remained at 3.

**Design Judgment:** The observed A change is consistent with a local polish
revision rather than a reconstruction. The baseline already communicated the
required semantic model and relationships at the highest rubric level; the
revision removed a visible header-spacing defect.

**Unverified:** The score does not establish audience comprehension,
projection readability, accessibility, reading speed, or browser layout
behavior.

### B — Knowledge-guided

**Artifact Evidence:** B initial (`069a415b`) and B final (`4c5adf06`) have
identical SVG and PNG bytes. Both received 18/18. The artifact uses a
different, stacked-band representation from A, while preserving the shared
input, common API error envelope, distinct message values, one Consumer rule,
and separate outcomes.

**Design Judgment:** Retaining the B artifact was reasonable under the static
rubric because no definite visible defect was identified. The identical
initial/final pair does not show that no possible improvement existed; it only
shows that no revision was observable in this run.

**Unverified:** The artifact review cannot establish whether B's composition
would be more understandable, more accessible, or more effective outside the
supplied static review conditions.

### Cross-run quality reading

**Artifact Evidence:** A moved from 17/18 to 18/18; B remained at 18/18. Both
final artifacts received the same total score, with all six dimensions at 3.

**Design Judgment:** Within this single pair, the evidence supports a
descriptive observation of “local defect corrected in A” and “no byte-level
change in B,” not a claim that either condition produces higher quality. The
initial B score being maximal and the final tie also show that a strong
baseline can already satisfy this rubric.

**Unverified:** No conclusion is made about general design quality, method
effectiveness, or cross-case performance.

## 3. Revision and retain behavior

| Run | Observable decision | Artifact change | Supporting evidence | Boundary |
|---|---|---|---|---|
| A | `revise` | Initial/final SVG and PNG hashes differ | Raw Turn 2 summary, work log, final hashes, reviewer note on header spacing | The supplied JSONL has no machine-readable image-attachment event; feedback continuation is **Unverified** |
| B | `retain` on retry | Initial/final SVG and PNG hashes are identical | Raw retry summary, work log, identical hashes, reviewer scores | First Turn 2 attempt interrupted; retry used the same session and may carry partial context; attachment event is **Unverified** |

**Artifact Evidence:** The decisions and byte relations are observable. The B
interrupted Turn 2 has no completion usage record and is preserved separately;
it is not converted to zero cost.

**Design Judgment:** A's change is locally aligned with the only recorded
visible defect. B's retain decision is compatible with its already-maximal
static score, but this is not evidence that retain is generally preferable.

**Unverified:** Hidden reasoning, whether the agent actually saw the attached
PNG, and whether B's retry context affected the decision are not established.

## 4. Knowledge availability, access, and observable application

| Question | A — Baseline | B — Knowledge-guided |
|---|---|---|
| Knowledge availability | The seven-file Knowledge Package was absent from the A allowlist | The frozen seven-file package was present; package hashes passed |
| Knowledge access | No package access is recorded or expected | Turn 1 log contains a command reading all seven package files |
| Observable application | Produced a valid, semantically complete artifact and made a local refinement | Produced a valid, semantically complete artifact with a different stacked-band representation and retained it on retry |
| Attribution strength | Baseline capability is directly observed | Package availability and access are observed; package-to-choice causality is not |

**Artifact Evidence:** Both runs used the same Common Input, prompts, renderer
and font hashes according to the pair records. The B run's logged read covers
`index.md`, `semantic.md`, `representation.md`, `construction.md`,
`composition.md`, `sequence.md`, and `verification.md`. The B artifact's
distinct layout is visible, but no event maps an individual package section to
an individual design decision.

**Design Judgment:** The baseline demonstrated that the agent could independently
retain the required semantic distinctions, relationships, hierarchy, and
technical artifact validity without the Knowledge Package. The B run
demonstrated package access alongside another valid design realization. These
are compatible observations, not evidence that the package caused B's layout,
quality, or retain behavior.

**Unverified:** Complete filesystem isolation, hidden context, model and
service settings, network / credential denial, and the internal source of
either agent's design knowledge remain unverified.

## 5. Execution cost

The raw values below are copied from
[`manual-pair-observable-behavior.md`](./manual-pair-observable-behavior.md).
`Non-cached input` is the recorded arithmetic difference, not a provider field.

| Run / turn | Input | Cached input | Non-cached input | Output | Reasoning output | Command executions | Render invocations | Completion |
|---|---:|---:|---:|---:|---:|---:|---:|---|
| A / 1 | 372,314 | 344,576 | 27,738 | 12,256 | 5,979 | 7 | 2 | completed |
| A / 2 | 698,251 | 662,016 | 36,235 | 14,551 | 7,389 | 3 | 1 | completed |
| B / 1 | 459,018 | 423,296 | 35,722 | 10,432 | 4,101 | 7 | 2 | completed |
| B / 2 interrupted | — | — | — | — | — | 0 | 0 | no completion record |
| B / 2 retry | 716,977 | 673,152 | 43,825 | 12,933 | 5,802 | 2 | 1 | completed |

**Artifact Evidence:** B carries the Knowledge Package input overhead as part of
the treatment and it remains in the record. B also includes a preserved
interruption and retry; the interrupted attempt has unknown provider cost.

**Design Judgment:** The observed records show that B's execution path was not
a clean two-completion-turn run, so comparing the displayed input or output
values as efficiency evidence would be misleading. The A and B command and
render counts are descriptive observations only.

**Unverified:** Complete wall-clock duration, per-turn versus cumulative usage
scope, hard timeout enforcement, and total provider cost are unavailable.
No efficiency or cost-improvement claim is made.

## 6. Evaluation sensitivity and ceiling effect

**Artifact Evidence:** 23 of 24 rubric cells are maximum scores. The rubric
captured A's local visible defect, while all semantic and relationship
dimensions saturated at 3 for all four artifacts. B initial and final are
duplicate-content anonymous instances, as recorded in the package manifest.

**Design Judgment:** This is a plausible ceiling effect for this pair: the
rubric can distinguish a visible local spacing defect, but has little
resolution among these otherwise strong, semantically complete static
artifacts. The duplicate B pair also limits independent blind comparison of
initial versus final.

The ceiling observation is a limitation of interpretation, not a reason to
modify the rubric or re-score the artifacts. No score adjustment was made.

**Unverified:** Sensitivity to audience understanding, projection scale,
accessibility, other cases, weaker artifacts, or different reviewer
populations was not tested.

## 7. Protocol deviations and interpretation boundary

The following existing deviations remain active and are not repaired by E4:

- manual top-level sessions replaced the failed `multi_agent_v1` mechanism;
- agent reports use Node `v24.15.0` while the prepared manifest declared
  `v22.22.0`;
- hidden directory entries and complete OS-level isolation are not proven;
- network / credential boundary, model alias, reasoning / service settings,
  wall-clock duration, and machine-readable PNG attachment events are not
  established;
- B Turn 2 was interrupted and resumed once in the same session.

These deviations make the result **exploratory-only**. They do not support a
formal A/B causal comparison, a claim that Knowledge Package caused an
artifact or behavior difference, or a claim of general superiority.

## E4 interpretation

E4 anonymous review and researcher-side comparative analysis are complete for
this pair. The original Execution Gate remains **Blocked**. Phase 3 does not
automatically enter E5 or a replication based on these observations.
