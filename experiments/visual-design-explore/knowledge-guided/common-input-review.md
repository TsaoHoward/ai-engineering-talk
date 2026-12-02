# Common Input Review — Researcher Record

## Record status and separation

This is a researcher-only review record. It is not part of the Agent input and must not be copied into either execution directory or given to an artifact reviewer as a source of the expected answer.

This record reviews [`common-input.md`](./common-input.md) for factual traceability, evidence classification, historical-source drift, and solution leakage. It records the preparation decision for P3-E1a only. It does not freeze the whole experiment, create the Knowledge Package, define run conditions, or authorize A/B execution.

## Preparation basis

| Item | Value | Interpretation |
| --- | --- | --- |
| Preparation milestone | P3-E1a — Common Input Preparation | Common task and case input prepared; Knowledge Package and execution setup remain out of scope. |
| Repository baseline | `3e90f3dfd8095cbdabb3a79d298d320695aea751` | Preflight HEAD and Draft PR #21 head. |
| Working branch | `experiment/visual-design-explore` | Confirmed during preflight. |
| Historical source revision | `e8ae8ad3d419cf51927d69b598ea4e00ad6cf329` | Revision inspected for the S04 message-code case. |
| Runtime status | Not re-run for this preparation | Current branch source is not treated as fresh evidence for the historical case. |
| Common Input artifact | [`common-input.md`](./common-input.md) | The only file intended for a design Agent. |
| Common Input SHA-256 | `eafa5e6f1de20ecafcd2c8336718b8b2401f6bc3a122c154655939b8ff4d6389` | Preparation checksum recorded after final content review; not a whole-experiment freeze. |

## Evidence classification

The Common Input deliberately combines three kinds of content, but labels their boundary so they are not conflated:

1. **Historical source evidence:** response fields, message values, Consumer lookup behavior, catalog entry, and recorded outcomes tied to the designated revision.
2. **Synthetic case framing:** the names of the two comparison variants, the fixed invalid query as the selected case, and the use of the case as a design input rather than a production claim.
3. **Design-task requirements:** the communication objective, audience assumptions, required semantic relationships, interpretation constraints, evidence boundary, and deliverable checks.

The third category is not claimed as runtime behavior. It specifies what the design artifact must preserve or avoid.

## Source crosswalk

| Common Input location | Claim or restriction | Classification | Source / anchor | Verification and decision |
| --- | --- | --- | --- | --- |
| Communication Objective | Same invalid query, same API error envelope, different `message` semantics, different existing-Consumer result | Design framing grounded in historical evidence | [`semantic-model.md`](../studies/s04/semantic-model.md#範圍與核心命題), §§2–6; historical `application.ts` and `browser.test.mjs` below | Keeps the three layers separate: API result, `message`, Consumer interpretation. No visual answer is prescribed. |
| Audience Context | Technically literate audience; no prior research context; artifact must stand alone | Design-task requirement | E0 Common Input specification; [`knowledge-guided-experiment-plan.md`](../knowledge-guided-experiment-plan.md#21-共同設計任務) | Supplies comprehension context, not a design solution. It does not prescribe a reading path or presentation format. |
| Case Facts — historical source revision | The case is based on revision `e8ae8ad3d419cf51927d69b598ea4e00ad6cf329` | Evidence boundary | [`semantic-model.md`](../studies/s04/semantic-model.md#source-index); [`design-storyboard.md`](../develop/design-storyboard.md#本輪設計採用的歷史-revision) | Revision is explicit so current-source drift cannot silently become a fact. The source index is withheld from Agent input. |
| Case Facts — invalid input | `?fromDate=2026-01-01` with missing `toDate` | Historical source evidence | Historical [`domain.ts`](https://github.com/TsaoHoward/ai-engineering-talk/blob/e8ae8ad3d419cf51927d69b598ea4e00ad6cf329/examples/order-api/ts-v1/src/domain.ts#L62-L70), lines 62–70; historical [`browser.test.mjs`](https://github.com/TsaoHoward/ai-engineering-talk/blob/e8ae8ad3d419cf51927d69b598ea4e00ad6cf329/examples/order-api/ts-v1/test/browser.test.mjs#L34-L44), lines 34–44 | Exact query and missing parameter match the source/test record. The input is supplied as a fixed case fact, not as an instruction to execute runtime. |
| Case Facts — response identities | `AI-direct response` and `Project-convention response` both receive the same invalid input | Historical case framing | Historical [`application.ts`](https://github.com/TsaoHoward/ai-engineering-talk/blob/e8ae8ad3d419cf51927d69b598ea4e00ad6cf329/examples/order-api/ts-v1/src/application.ts#L8-L10), lines 8–10 and 98–120; [`semantic-model.md`](../studies/s04/semantic-model.md#1-objects) | Variant names are retained because they are part of the case identity. No internal architecture diagram or path is included in Common Input. |
| Case Facts — shared API envelope | Both responses have HTTP `400`, `code: INVALID_QUERY`, `data: null`, and `message` | Historical source evidence | Historical [`application.ts`](https://github.com/TsaoHoward/ai-engineering-talk/blob/e8ae8ad3d419cf51927d69b598ea4e00ad6cf329/examples/order-api/ts-v1/src/application.ts#L94-L120), lines 94–120; historical [`browser.test.mjs`](https://github.com/TsaoHoward/ai-engineering-talk/blob/e8ae8ad3d419cf51927d69b598ea4e00ad6cf329/examples/order-api/ts-v1/test/browser.test.mjs#L111-L118), lines 111–118 | Explicitly marks these fields as invariant. This prevents API success/failure or envelope mismatch leakage. |
| Case Facts — raw `message` | AI-direct value is `fromDate and toDate must be supplied together` | Historical source evidence | Historical [`domain.ts`](https://github.com/TsaoHoward/ai-engineering-talk/blob/e8ae8ad3d419cf51927d69b598ea4e00ad6cf329/examples/order-api/ts-v1/src/domain.ts#L62-L66), lines 62–66; historical [`application.ts`](https://github.com/TsaoHoward/ai-engineering-talk/blob/e8ae8ad3d419cf51927d69b598ea4e00ad6cf329/examples/order-api/ts-v1/src/application.ts#L94-L96), lines 94–96; historical test lines 119–120 | Exact text is preserved. Its raw-detail role is stated; no typography, color, or object treatment is prescribed. |
| Case Facts — catalog-key `message` | Project-convention value is `m0001` | Historical source evidence | Historical [`domain.ts`](https://github.com/TsaoHoward/ai-engineering-talk/blob/e8ae8ad3d419cf51927d69b598ea4e00ad6cf329/examples/order-api/ts-v1/src/domain.ts#L27-L33), lines 27–33; historical [`application.ts`](https://github.com/TsaoHoward/ai-engineering-talk/blob/e8ae8ad3d419cf51927d69b598ea4e00ad6cf329/examples/order-api/ts-v1/src/application.ts#L94-L96), lines 94–96; historical test lines 119–121 | Exact code is preserved. It is identified as a catalog key, not a visual token or styling instruction. |
| Case Facts — lookup rule | Existing error Consumer treats `message` as a `MESSAGE_CATALOG` key; unknown keys produce `Unknown message code` | Historical source evidence | Historical [`existing-consumer.ts`](https://github.com/TsaoHoward/ai-engineering-talk/blob/e8ae8ad3d419cf51927d69b598ea4e00ad6cf329/examples/order-api/ts-v1/src/existing-consumer.ts#L38-L47), lines 38–47 | The common task gives the rule directly so the Agent does not need repository access. |
| Case Facts — catalog entry | `m0001 → 查詢條件不合法` | Historical source evidence | Historical [`message-catalog.ts`](https://github.com/TsaoHoward/ai-engineering-talk/blob/e8ae8ad3d419cf51927d69b598ea4e00ad6cf329/examples/order-api/ts-v1/src/message-catalog.ts#L4-L13), lines 4–13 | Exact entry is preserved. No catalog layout or display treatment is specified. |
| Case Facts — Consumer outcomes | Raw text: miss, `Unknown message code`, `incompatible`, `consumed: null`; `m0001`: hit, `compatible`, display `查詢條件不合法` | Historical source/test evidence | Historical [`browser.test.mjs`](https://github.com/TsaoHoward/ai-engineering-talk/blob/e8ae8ad3d419cf51927d69b598ea4e00ad6cf329/examples/order-api/ts-v1/test/browser.test.mjs#L111-L127), lines 111–127; historical Consumer lines 43–47 | Outcomes are explicitly downstream of the common API result. The wording warns against reading compatibility as HTTP success. |
| Required Semantic Relationships | Same input → two responses; each response → common envelope and own `message`; both values → same Consumer lookup; each lookup → its own outcome | Semantic model / design-task requirement | [`semantic-model.md`](../studies/s04/semantic-model.md#3-relations), §§3–6; E0 Common Input specification | This is relation content, not a request for arrows, lanes, cards, or any other visual representation. |
| Interpretation Constraints | Do not conflate API error result, `message`, and Consumer compatibility; do not generalize or rank implementations | Historical semantic constraints | [`semantic-model.md`](../studies/s04/semantic-model.md#6-semantic-constraints) | Preserves the semantic guard while avoiding a prescribed visual encoding. |
| Evidence Boundary — synthetic/mock | Original synthetic case; Browser MSW, bounded SQL, and fixtures are not real external API/database evidence | Evidence boundary | Historical [`README.md`](https://github.com/TsaoHoward/ai-engineering-talk/blob/e8ae8ad3d419cf51927d69b598ea4e00ad6cf329/examples/order-api/ts-v1/README.md#L3-L13), lines 3–13; [`method-evaluation.md`](../method-evaluation.md#evidence-limitations) | Prevents the Agent from adding production, external-service, or named-model claims. |
| Evidence Boundary — not rerun / current drift | Historical message-code case was inspected, not re-run; current branch source differs and must not be substituted | Evidence boundary | [`design-storyboard.md`](../develop/design-storyboard.md#目前分支的狀態差異), lines 125–142; [`method-evaluation.md`](../method-evaluation.md#failure-modes), source/runtime drift entry | This is essential because current `src/application.ts` and Consumer files no longer match the historical message-code implementation. Common Input states the boundary without giving repository paths. |
| Deliverable Requirements | One static `1600 × 900` visual; renderable SVG plus corresponding PNG; same final state; no presenter-only dependency | Experiment contract / artifact requirement | [`knowledge-guided-experiment-plan.md`](../knowledge-guided-experiment-plan.md#21-共同設計任務), §§2.1–2.3; §5.1 | These are output constraints, not an answer for how to design the visual. |

## Historical source and drift verification

The historical revision was inspected directly before preparing the Common Input. The relevant facts are consistent across the historical source and its browser test record:

- `domain.ts` defines the missing-`toDate` invalid query and the raw error detail.
- `application.ts` preserves the common `INVALID_QUERY` / `data: null` envelope and selects raw detail for `AI-direct` versus `m0001` for `Project-convention`.
- `existing-consumer.ts` applies the message-code lookup and rejects an unknown key.
- `message-catalog.ts` maps `m0001` to `查詢條件不合法`.
- `browser.test.mjs` records the same status/code/data for both variants and the different Consumer outcomes.

The current branch was not treated as equivalent evidence. At the preparation baseline, the current source has `message: 'success'` for successful responses, returns raw error text for both invalid-query variants, and its current `existing-consumer.ts` validates success payload shape rather than exposing the historical error-message lookup. The missing historical `message-catalog.ts` is therefore not evidence of absence from the historical case; it is a current-branch drift. This is why the Common Input names the historical revision and explicitly says it has not been re-run.

## Solution Leakage Review

### Review method

The Common Input was checked at the level of nouns, verbs, constraints, examples, and output requirements. A phrase was retained when it fixed semantic identity or an evidence boundary; it was rejected when it selected a visual object, arrangement, visual attribute, representation strategy, design method, execution order, or expected result.

### Leakage checks

| Check | Result | Evidence in Common Input |
| --- | --- | --- |
| Existing S04 graphics | Pass | No file names for prior graphics, screenshots, SVG/PNG artifacts, or graphic descriptions appear. |
| Existing composition / object placement | Pass | No coordinates, regions, columns, lanes, cards, containers, baselines, sockets, grids, or prescribed object arrangement appear. |
| Existing visual attributes | Pass | No colors, grayscale values, typography, font, line style, pattern, radius, stroke, weight, contrast, or treatment is specified. |
| Existing representation strategy | Pass | The input requires traceable relationships but does not require arrows, connectors, containment, alignment, reuse, or any other representation. |
| Existing design method | Pass | It does not name or prescribe Semantic Model, Information Design, Representation, Construction, Encoding, Treatment, Composition, critique, or a workflow. |
| Work order / execution sequence | Pass | It gives no design steps and does not require staged disclosure, animation, interaction, or a fixed reading sequence. |
| A/B conditions | Pass | The Common Input contains no condition labels, treatment comparison, baseline/knowledge distinction, or package instructions. |
| Research expectations | Pass | It does not state an expected winner, expected quality difference, expected method use, or evaluation score. |
| Knowledge Package content | Pass | It contains no Phase 1/2 method inventory, reusable research notes, or package material. |
| Semantic relation substitution | Pass | “Make traceable” is used only for the required semantic relationships; it is not translated into a specific visual form. |
| Evidence boundary leakage | Pass | Historical revision and mock/runtime limits are stated as provenance limits, not as visual layout or treatment directions. |
| Solution independence | Pass | The final section explicitly prohibits reproducing prior visuals and leaves representation, composition, hierarchy, and treatment open. |

### Findings and residual risk

The Common Input necessarily contains detailed exact values and relationship directions. This is required case information, not solution leakage: a design Agent cannot preserve the message-contract distinction without knowing the values, roles, lookup rule, and outcomes.

The phrase “make traceable” could be interpreted as a generic design goal, but it does not choose a visual encoding. The phrase “same final state” belongs to SVG/PNG artifact verification and does not prescribe how the state is drawn.

The Common Input does not specify a visual answer, method, sequence, A/B condition, research hypothesis, or Knowledge Package. It is suitable as the sole task input for an otherwise uninformed design Agent.

## Preparation decision

`common-input.md` is accepted as the P3-E1a Common Input candidate. Its SHA-256 is recorded above after the final file content was checked. This checksum is a preparation baseline for later use; it is not a declaration that the full experiment input, execution environment, Knowledge Package, or final run conditions are frozen.
