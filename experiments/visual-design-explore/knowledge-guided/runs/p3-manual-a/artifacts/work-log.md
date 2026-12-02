# Observable work log

- Read `input/common-input.md` for the fixed case facts and semantic constraints.
- Built `initial.svg` as a two-lane contract trace: one shared invalid query, two repeated API error envelopes, one Consumer lookup rule, and separate outcomes.
- Rendered `initial.png` from `initial.svg` with the supplied fixed renderer and fonts.
- Verified the renderer report records 1600 × 900 for both SVG and PNG.
- Turn 2 decision: revise; the lower outcome header was visibly colliding with `COMPATIBLE`.
- Created `final.svg` with that header separated, then freshly rendered `final.png` and recorded `final-renderer-report.json`.
