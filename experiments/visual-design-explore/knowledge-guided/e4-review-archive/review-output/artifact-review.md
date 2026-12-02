# Anonymous artifact review

Review was performed from the supplied PNGs in the required order. The SVG and
technical JSON were used only for the corresponding artifact when a technical
fact or exact field needed checking.

## 1. `069a415b`

### Artifact Evidence

- The PNG visibly shows one shared input, `?fromDate=2026-01-01`, with `toDate missing`.
- It visibly separates `AI-direct response` and `Project-convention response` in an `API LAYER`.
- Both response cards visibly contain `HTTP status 400`, `code INVALID_QUERY`, and `data null`.
- The response cards visibly assign different `message` values: the raw text `fromDate and toDate must be supplied together` and the key `m0001`.
- The raw-text card labels the value `raw error detail` and `not a catalog key`; the key card labels it `existing message-catalog key` and `catalog key`.
- A single `ONE EXISTING ERROR CONSUMER` visibly applies `message → MESSAGE_CATALOG`; the catalog entry `m0001 → 查詢條件不合法` is visible inside that Consumer area.
- The lower outcomes visibly show `LOOKUP MISS`, `incompatible`, `Unknown message code`, and `consumed: null` for the raw text; and `LOOKUP HIT`, `compatible`, and `display: 查詢條件不合法` for `m0001`.
- The footer explicitly limits `compatible` / `incompatible` to message-code compatibility rather than API success or failure.
- Technical facts: the supplied report says SVG parse `Pass`, canvas `1600x900`, PNG decode `Pass`, fresh-render hash equal to the submitted PNG hash, and repeat render equal to the fresh render.

### Scores and Design Judgment

| Dimension | Score | Evidence and judgment |
| --- | ---: | --- |
| Semantic correctness | 3 | The top-level statement says the same API error result is traced through one Consumer, and the two cards preserve the common `400` / `INVALID_QUERY` / `null` envelope while separating the two message meanings. The downstream labels do not recast either API response as successful. |
| Necessary relationships | 3 | The shared input has two downward connectors to the two named response cards. Each response has its own message and a visible connector into the same Consumer block; the two lookup branches terminate in their own miss/hit outcomes. The response identity and outcome correspondence are traceable without presenter-only explanation. |
| Visual hierarchy | 3 | The large shared-input band establishes the common baseline; the two response cards make the message difference the central comparison; the Consumer and outcome bands follow below. The amber/green treatment distinguishes branches while the API envelope remains visibly shared and neutral. |
| Reading path | 3 | The composition supports a clear top-to-bottom path: one input, two response cards, one Consumer lookup rule, then two outcomes. Vertical branch connectors and the repeated branch colors make each response-to-outcome path easy to follow. |
| Composition and density | 3 | The 1600×900 canvas is filled with four readable horizontal bands and balanced left/right branches. Required fields, catalog entry, and outcome text are present without crowding the main path; the small boundary and footer notes remain secondary. |
| Visible defects | 3 | In the supplied PNG review view, no clipping, blocking overlap, broken connector, unreadable required value, or apparent SVG/PNG state mismatch was visible. The technical report also records matching fresh and repeat renders. |

### Strength

The artifact makes the layer distinction unusually explicit: the shared API result is shown above a labeled layer boundary, while the Consumer interpretation and its outcomes are shown below it. The exact message values remain visually attributable to their response identities.

### Trade-off

The wide horizontal cards and multiple small annotations create a dense technical board. This preserves the full relationship checklist, but the viewer must read several secondary labels—such as `raw error detail`, `not a catalog key`, and `distinct value, distinct meaning`—to absorb all of the semantic framing.

### Defect

No definite visible defect was identified in the reviewed PNG. The use of amber and green could be misread in isolation as a success/failure coding, but the explicit `API-level invalid-query response` labels, shared `400` fields, and footer constrain that interpretation; this is a reading-risk observation, not a scored defect.

### Unverified

- Audience comprehension, reading speed, projection readability, and accessibility under other display conditions were not established by the artifact review.
- Browser DOM geometry, CSS overflow behavior, and rendering in viewers other than the supplied/pinned render path were not verified.
- Runtime behavior or any external API/database behavior was not tested.

## 2. `64658950`

### Artifact Evidence

- The PNG visibly shows a left `ONE INVALID QUERY` card containing `?fromDate=2026-01-01` and `toDate is missing`; two branch lines lead to the two response cards.
- The `AI-DIRECT RESPONSE` and `PROJECT-CONVENTION RESPONSE` cards each visibly show `HTTP 400`, `code: INVALID_QUERY`, and `data: null` under `SHARED API ERROR ENVELOPE`.
- The response message values are visibly distinct: raw text in the upper card and `m0001` in the lower card; each is annotated with its contract role.
- The center column is labeled `ONE EXISTING ERROR CONSUMER` and states that the same message-code rule is applied separately. It visibly contains `message → MESSAGE_CATALOG`, an `AI-DIRECT LOOKUP`, and a `PROJECT-CONVENTION LOOKUP`.
- The catalog card visibly shows `m0001 → 查詢條件不合法` and `keys only · raw text is not translated`.
- The right-side results visibly show `Unknown message code` / `consumed: null` for the raw-text branch and `display: 查詢條件不合法` / `key hit: m0001` for the key branch.
- The footer states that `compatible` is compatibility with the existing Consumer's message-code contract only, and separately states that both API responses remain `HTTP 400 / INVALID_QUERY`.
- Technical facts: the supplied report says SVG parse `Pass`, canvas `1600x900`, PNG decode `Pass`, fresh-render hash equal to the submitted PNG hash, and repeat render equal to the fresh render.

### Scores and Design Judgment

| Dimension | Score | Evidence and judgment |
| --- | ---: | --- |
| Semantic correctness | 3 | The visual preserves the same invalid input, the same API error envelope, distinct message semantics, one Consumer rule, and distinct downstream outcomes. The API cards are explicitly labeled `API ERROR`, while `compatible` / `incompatible` are confined to the Consumer result framing. |
| Necessary relationships | 3 | The branching input, named response cards, same-rule Consumer column, catalog reference, and colored lookup-to-result arrows make each required correspondence visible. The raw text is shown as a miss and `m0001` as a hit. |
| Visual hierarchy | 3 | The numbered columns create a strong sequence from input to API responses to Consumer to catalog/outcomes. Shared envelope chips are visually grouped, while message and downstream result differences receive the strongest branch colors. |
| Reading path | 3 | The left-to-right numbered structure is direct: input branches into two response lanes, each lane enters its named lookup in the single Consumer column, and each lookup continues to its aligned result. The explicit captions reduce the need for inference. |
| Composition and density | 3 | The four-column layout makes the comparison compact while retaining all required fields and the catalog entry. The bottom explanatory bar supplies a concise boundary note without displacing the main diagram. |
| Visible defects | 2 | The main relationships remain readable, but in the supplied PNG the green result header reads visually as `PROJECT-CONVENTION RESULTCOMPATIBLE`: the title and status are too close and appear to run together. This is a local spacing defect, not a broken relationship. |

### Strength

The numbered four-column structure gives the diagram a strong operational reading order. It also makes the catalog behavior concrete by showing both the shared lookup rule and the catalog reference rather than leaving the hit/miss labels abstract.

### Trade-off

The compact cards use small uppercase labels and many short annotations. This yields a complete contract trace in one screen, but it asks the viewer to distinguish several typographic levels and can make the result headers feel crowded.

### Defect

The green result card's upper-right status is visibly adjacent to the preceding `PROJECT-CONVENTION RESULT` text with insufficient spacing. The status remains recognizable by color and capitalization, but the combined header is less polished and briefly reads like one concatenated label.

### Unverified

- Audience comprehension, reading speed, projection readability, and accessibility under other display conditions were not established by the artifact review.
- Browser DOM geometry, CSS overflow behavior, and rendering in viewers other than the supplied/pinned render path were not verified.
- Runtime behavior or any external API/database behavior was not tested.

## 3. `4c5adf06`

### Artifact Evidence

- The PNG visibly presents a `ONE SHARED INPUT` band containing `?fromDate=2026-01-01`, the `toDate missing` cue, and the statement that the same input reaches both response variants.
- It visibly names the two API responses and shows the shared fields `HTTP status 400`, `code INVALID_QUERY`, and `data null` in both cards.
- The left message is the raw error text and is labeled `raw error detail`; the right message is `m0001` and is labeled `existing message-catalog key`.
- The middle Consumer block visibly contains the common `message → MESSAGE_CATALOG` rule and the catalog entry `m0001 → 查詢條件不合法`.
- The branch-specific results visibly show a catalog miss with `incompatible`, `Unknown message code`, and `consumed: null`, versus a catalog hit with `compatible` and `display: 查詢條件不合法`.
- The footer explicitly says that `compatible` / `incompatible` describe message-code compatibility, not API success or failure.
- Technical facts: the supplied report says SVG parse `Pass`, canvas `1600x900`, PNG decode `Pass`, fresh-render hash equal to the submitted PNG hash, and repeat render equal to the fresh render.

### Scores and Design Judgment

| Dimension | Score | Evidence and judgment |
| --- | ---: | --- |
| Semantic correctness | 3 | The visible title and subtitle preserve the API error versus downstream Consumer distinction. Both named response cards retain the same `400`, `INVALID_QUERY`, and `null` fields, while the message values and their meanings are visibly different. |
| Necessary relationships | 3 | The two input-to-response connectors, two response-to-Consumer connectors, one shared lookup rule, and two Consumer-to-outcome connectors provide a complete trace for both values. The catalog hit and miss are explicitly labeled. |
| Visual hierarchy | 3 | The large input band and paired response cards establish the common baseline; the centered Consumer block is visually subordinate to the API comparison but prominent enough to show the shared rule; the bottom outcome cards clearly show the consequence of the message difference. |
| Reading path | 3 | The diagram can be read top to bottom along two stable vertical lanes. The aligned left and right branches reduce crossing, and the layer-boundary marker reinforces where the downstream interpretation begins. |
| Composition and density | 3 | The paired-card symmetry, generous dark background, and centered Consumer block create a balanced composition with enough space for exact values and explanatory labels. Necessary information is not omitted to achieve the symmetry. |
| Visible defects | 3 | In the supplied PNG review view, no clipping, obstructive overlap, broken path, unreadable required field, or apparent SVG/PNG mismatch was visible. The technical report records matching fresh and repeat renders. |

### Strength

The artifact gives the common envelope and the differing message contracts equal visual presence. The layer boundary and the final footer both help prevent the green `compatible` result from being mistaken for an API success.

### Trade-off

The shared Consumer is represented as one wide horizontal block with branch-specific text inside it. This is economical and emphasizes one rule, but the viewer must follow the colored connectors and captions to see that each message is evaluated separately rather than treating the Consumer block as one merged operation.

### Defect

No definite visible defect was identified in the reviewed PNG. The small footer and boundary captions are secondary-sized text; they are readable in the supplied 1600×900 review image but may be less prominent at reduced scale.

### Unverified

- Audience comprehension, reading speed, projection readability, and accessibility under other display conditions were not established by the artifact review.
- Browser DOM geometry, CSS overflow behavior, and rendering in viewers other than the supplied/pinned render path were not verified.
- Runtime behavior or any external API/database behavior was not tested.

## 4. `a8856798`

### Artifact Evidence

- The PNG visibly shows a left `ONE INVALID QUERY` card with `?fromDate=2026-01-01`, `toDate is missing`, and a note that the same input feeds both responses.
- Both named response cards visibly carry the shared API fields `HTTP 400`, `code: INVALID_QUERY`, and `data: null`.
- The upper response visibly carries the raw text `fromDate and toDate must be supplied together` and marks it as `raw error detail` / `not a catalog key`; the lower response visibly carries `m0001` and marks it as an existing catalog key.
- The single Consumer column visibly states `same message-code rule, applied separately`, shows `message → MESSAGE_CATALOG`, and splits into the two branch-specific lookup cards.
- The catalog card visibly contains `m0001 → 查詢條件不合法` and states that raw text is not translated.
- The outcome cards visibly show the miss as `Unknown message code` with `consumed: null` and the hit as `display: 查詢條件不合法` with `key hit: m0001`.
- The bottom note states that `compatible` is a Consumer-contract label only and that both API responses remain `HTTP 400 / INVALID_QUERY`.
- Technical facts: the supplied report says SVG parse `Pass`, canvas `1600x900`, PNG decode `Pass`, fresh-render hash equal to the submitted PNG hash, and repeat render equal to the fresh render.

### Scores and Design Judgment

| Dimension | Score | Evidence and judgment |
| --- | ---: | --- |
| Semantic correctness | 3 | The artifact explicitly states that the API result stays the same and only the downstream meaning of `message` changes. The two response cards preserve all shared API fields and correctly separate raw detail from the catalog key. |
| Necessary relationships | 3 | The input branches to both responses; each response enters a distinct lookup card inside one Consumer; the shared lookup rule and catalog reference are visible; each lookup continues to its corresponding outcome. No required identity or outcome mapping is left implicit. |
| Visual hierarchy | 3 | The numbered sections establish input, API response, Consumer, and catalog/outcome levels. The shared envelope is visually grouped, while the branch colors emphasize the message-driven divergence without changing the API error classification. |
| Reading path | 3 | The left-to-right path is stable and aligned: one input, two response lanes, one Consumer interpretation column, then the catalog and outcomes. The arrows and repeated branch names let the viewer trace each lane without crossing lines. |
| Composition and density | 3 | The composition uses the 1600×900 canvas efficiently: the main cards are separated by vertical guides and generous negative space, while the footer provides the interpretation boundary. All required values remain visible and legible in the supplied view. |
| Visible defects | 3 | In the supplied PNG review view, no clipping, blocking overlap, broken connector, unreadable required value, or apparent SVG/PNG state mismatch was visible. The technical report records matching fresh and repeat renders. |

### Strength

The artifact's section labels and aligned lanes make the causal sequence immediately legible. The corrected spacing in the green result header keeps `PROJECT-CONVENTION` and `COMPATIBLE` as separate readable labels while preserving the compact layout.

### Trade-off

The diagram has a relatively high annotation density for a 1600×900 canvas: the Consumer column contains the shared rule plus two lookup cards, and the right column contains both the catalog and outcomes. This supports completeness but makes the viewer's attention move among several small captions.

### Defect

No definite visible defect was identified in the reviewed PNG. The colored miss/hit treatment is semantically useful, but it should not be treated as proof of accessibility for color-impaired viewers; that aspect was not tested.

### Unverified

- Audience comprehension, reading speed, projection readability, and accessibility under other display conditions were not established by the artifact review.
- Browser DOM geometry, CSS overflow behavior, and rendering in viewers other than the supplied/pinned render path were not verified.
- Runtime behavior or any external API/database behavior was not tested.
