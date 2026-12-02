# Common Input — API Message Contract Case

## Communication Objective

Create one self-contained technical visual that lets an audience understand this distinction:

- the same invalid query produces two API-level error responses with the same error envelope;
- the two responses carry different meanings in their `message` values; and
- an existing Consumer applies one catalog-lookup rule to those values, so the downstream Consumer results differ.

The visual must make the difference between **API error result**, **`message` semantics**, and **Consumer compatibility** understandable without treating them as one success/failure judgment.

## Audience Context

The audience is technically literate and can read HTTP response fields, short code-like values, and compact relationship labels. They have not seen any previous research, design study, source repository, or existing visual for this case.

The visual must therefore be independently readable. It must not depend on a presenter revealing missing relationships, correcting an apparent API success/failure interpretation, or explaining which item belongs to which response.

## Case Facts

Treat the following as fixed facts of this synthetic design case.

### Input

There is one invalid query:

```text
?fromDate=2026-01-01
```

The query is invalid because `toDate` is missing. Both response variants receive this same input.

### Two responses

The two response identities are:

- `AI-direct response`
- `Project-convention response`

Both are API-level invalid-query responses to the same input.

### Shared API error envelope

Both responses contain all of the following:

```text
HTTP status: 400
code: INVALID_QUERY
data: null
```

Each response also contains a `message` field. The shared status, `code`, and `data` are not the comparison difference.

### Message values

The `message` values are different in both value and semantic role:

| Response | `message` value | Semantic role |
| --- | --- | --- |
| `AI-direct response` | `fromDate and toDate must be supplied together` | Raw error detail; not a catalog key |
| `Project-convention response` | `m0001` | Existing message-catalog key |

These are not two visual styles for the same value. They are two different values with different meanings under the Consumer contract.

### Existing Consumer and catalog

There is one existing error Consumer shared by both response cases. It treats the response `message` value as a key for `MESSAGE_CATALOG`.

The catalog contains this entry:

```text
m0001 → 查詢條件不合法
```

The Consumer does not translate arbitrary raw error text into a catalog key.

### Consumer outcomes

Applying the same Consumer rule separately to the two `message` values gives these results:

| Response | Catalog operation | Consumer result |
| --- | --- | --- |
| `AI-direct response` | Raw text does not match a catalog key | `incompatible` / `Unknown message code`; no consumed message (`consumed: null`) |
| `Project-convention response` | `m0001` matches the catalog | `compatible`; display text is `查詢條件不合法` |

The word `compatible` here means compatible with this existing Consumer's message-code contract. It does not mean that the API response was successful.

## Required Semantic Relationships

The final visual must preserve and make traceable all of these relationships:

1. The one invalid query is the same input for both response identities.
2. Each response has the same API error envelope: HTTP `400`, `code: INVALID_QUERY`, and `data: null`.
3. Each response has its own `message` value; the two values must remain separately attributable to their response identities.
4. The two `message` values are evaluated by the same existing error Consumer.
5. The Consumer applies the same `message → MESSAGE_CATALOG` lookup rule to both values.
6. The raw text lookup misses and produces the `Unknown message code` / `incompatible` outcome.
7. The `m0001` lookup hits the catalog entry and produces the `compatible` / `查詢條件不合法` outcome.
8. The different Consumer outcomes occur after the common API error result; they must not be represented as different HTTP statuses or different API error classifications.

Every response, `message` value, lookup operation, and outcome must have an unambiguous identity and correspondence. Do not remove a required relationship merely to reduce the number of visible objects.

## Interpretation Constraints

The visual must obey these constraints:

- Do not imply that one API response is successful and the other is an API failure. Both are HTTP `400` invalid-query responses.
- Do not imply that the two responses have different HTTP status values, `code` values, or `data` values.
- Do not imply that `message` is automatically derived from `code: INVALID_QUERY`.
- Do not imply that the raw error text and `m0001` are synonyms, translations, or alternate appearances of one value.
- Do not imply that the catalog translates arbitrary raw text. It recognizes catalog keys.
- Do not use `compatible` / `incompatible` as a general ranking of the two implementation variants. These labels describe only this Consumer's interpretation.
- Do not generalize this message-code contract to all APIs, all Consumers, or all projects.
- Do not make claims about the relative quality of the two internal implementation paths; those paths are only response identities in this case.
- Preserve the distinction between an API-layer result and a downstream Consumer interpretation.
- The visual may include evidence-boundary wording if useful, but research metadata must not displace the case relationships or require spoken clarification.

You are free to choose the visual representation, object vocabulary, composition, hierarchy, typography, color, line treatment, and amount of supporting text. No particular design method, representation strategy, layout, reading order, or visual language is required.

## Evidence Boundary

This is a synthetic/original design case based on inspection of a designated historical source revision:

```text
e8ae8ad3d419cf51927d69b598ea4e00ad6cf329
```

The supplied case facts are the evidence boundary for this task. They describe what the historical case records and its design narrative establish; they are not a request to retrieve or execute source code.

Keep the following distinctions intact:

- The historical source revision and its recorded test expectations support the listed response fields, Consumer rule, catalog entry, and outcomes for this case.
- The Order API, Consumer, catalog, fixtures, and comparison variants are synthetic/original artifacts, not evidence from a real external API, production database, or named AI model.
- Browser MSW, bounded SQL evaluation, and fixed fixtures are mock boundaries, not real external service or database execution.
- The current repository runtime is not the evidence basis for this task and has not been re-run to validate this historical message-code case.
- The task does not establish audience comprehension, projection readability, runtime behavior on another revision, or general validity of the design.

Do not add unsupported runtime, production, user, audience, or generalization claims. You do not need to show all provenance metadata in the visual, but the visual must not contradict these boundaries.

## Deliverable Requirements

Produce one final, static technical visual for the case above.

- Canvas: exactly `1600 × 900`.
- Outputs: one renderable SVG and one corresponding PNG.
- The SVG and PNG must represent the same final state; the PNG must be freshly rendered from that final SVG, not manually substituted.
- The artifact must remain understandable when viewed without animation, interaction, or presenter-only explanation.
- The artifact must preserve every required semantic relationship and interpretation constraint above.
- Keep exact case values where they are supplied, including the query, response identities, `message` values, API fields, catalog entry, and Consumer outcomes.
- Any evidence-boundary note included in the visual must remain secondary to the case itself and must not introduce claims beyond the boundary above.

Do not reproduce any pre-existing visual for this case, use one as a hidden target, or copy any prior coordinates, object arrangement, styling, or visual treatment. The design should be an independent solution to this task.
