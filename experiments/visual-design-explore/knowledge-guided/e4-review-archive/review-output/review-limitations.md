# Review limitations

## Actual image observation

- Each of the four supplied PNGs was opened and visually inspected in the required order: `069a415b`, `64658950`, `4c5adf06`, `a8856798`.
- The review used the PNG as the primary evidence for visual hierarchy, reading path, composition/density, and visible defects.
- For each anonymous ID, the corresponding technical JSON was checked for the supplied objective facts. The corresponding SVG was checked only as needed to confirm the declared canvas/render context and exact visible content.
- The technical reports state `1600x900`, SVG parse `Pass`, PNG decode `Pass`, and matching fresh/repeat render hashes for all four reviewed IDs. These facts do not replace the PNG observations.

## Scope limits

- Only `input/common-input.md`, `input/evaluation-rubric.md`, `artifacts/`, and `technical/` were used as review inputs. No repository, session, research record, external information, or files outside that approved scope were consulted.
- No design was regenerated, repaired, substituted, or compared against an external or hidden target.
- This is an artifact-quality review, not a comprehension study. Audience understanding, reading speed, presenter independence in a live setting, projection readability, and general usability were not measured.
- Accessibility was not formally tested. In particular, color-vision accessibility, contrast under other display conditions, screen-reader semantics, and localization behavior remain unverified.
- The technical reports use a pinned render path. Browser DOM geometry, CSS layout/overflow behavior, browser-specific font fallback, animation, interaction, and viewport behavior were not verified.
- The supplied case is synthetic. Runtime behavior of an API, Consumer, catalog, database, or external service was not executed or independently validated.
- The review does not infer artifact source, condition, grouping, generation order, design method, researcher expectation, or why any artifact has a particular quality level.

## Unverified matters

The following were not converted into a score of 0 because the supplied static artifact review cannot establish them:

- Actual audience comprehension or whether a viewer would read the diagram at a particular speed.
- Behavior outside the supplied 1600×900 PNG and pinned SVG render environment.
- Any claim about production correctness, external API behavior, or general validity beyond the fixed synthetic case facts.
