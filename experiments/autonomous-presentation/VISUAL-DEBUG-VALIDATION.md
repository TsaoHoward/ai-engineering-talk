# Visual Debug Environment Reliability Validation

Date: 2026-12-02. Tool baseline: `f8e1f4e`; original presentation baseline: `3861b7c`. Validation is limited to the isolated Slidev experiment. No slide copy, layout, connector, or visual defect was changed.

The measurements and layout findings below record that December 2 tool-validation snapshot. The Final Polish follow-up at the end records the current rendered state and supersedes its Slide 19, Slide 22, and overflow status.

## CSS loading cause and fix

Slidev `53.1.0` compiled the deck's `<style global>` block, embedded before Slide 1 in `slides.md`, into the first slide's generated module stylesheet. Dev only loaded that stylesheet with Slide 1, so later routes lacked the deck rules. A custom `vite.config.ts` `transformIndexHtml` plugin separately copied the raw Markdown block into production `index.html`; that HTML transform did not run for the generated Dev document.

Reproduction at `/19` showed no Markdown style block or injected-style marker in Dev HTML. Before the fix, Dev's `.slide` root was `1698.26 × 472.62px`; the production root was `1688.16 × 917.98px` at the same viewport. At `/22`, Dev's first `.slide` was labeled `21 / 32` with a zero-sized rect, while the second root was the active `22 / 32` page.

The CSS now lives in Slidev's native `styles/index.css`, loaded by the same Vite pipeline in Dev and Build. The Markdown `<style global>` block, explicit setup import, and HTML injection plugin were removed. Moving rules out of Slidev's slide-scoped module changed cascade specificity in two places: the first slide's scoped `h1` reset had beaten the theme heading defaults, and UnoCSS's `.mt-*` utilities beat the deck's same-specificity spacing rules. Explicit `.hero h1` and `.hero .dek` values, plus `.slide .mt-*` selectors, preserve the original computed styles. The Vite `server.fs.allow` setting remains for the deck's source excerpt. The Inspector no longer imports PostCSS, watches `slides.md`, or injects a style shim; its rules identify the actual stylesheet source.

## Dev and Production Build comparison

- Runtime: Node `24.15.0`, Slidev `53.1.0`, Playwright `1.59.0`, Chromium `147.0.7727.15` (revision `1217`).
- `npm ci --offline` completed with the updated lockfile after removing the Inspector's direct PostCSS dependency.
- One Playwright browser context was used for both origins, at `1920 × 1080`, device scale factor `1`. `document.fonts.status` was `loaded`, and `document.fonts.check("70px Inter")` returned `true` for every capture.
- Inspector, renderer, and Render QA wait for `document.fonts.ready` before reading geometry or saving screenshots.
- The active-slide helper selected page markers `19 / 32` and `22 / 32` on both origins. Both Slidev canvases measured `x=0, y=3.208, width=1906, height=1073.584px`; computed logical dimensions were `980 × 552px`.
- Dev and Build screenshots were pixel-identical for both routes. No visible presenter or playback-interface difference was present in these captures.

Screenshots were captured and visually inspected:

- Slide 19 Dev: `/tmp/slidev-debug/dev-slide-19.png`; Build: `/tmp/slidev-debug/build-slide-19.png`. Both SHA-256: `293867f8d22f652667e88bea7f550427ff92f1b8264be8fdf3bf6db19c7e5f41`.
- Slide 22 Dev: `/tmp/slidev-debug/dev-slide-22.png`; Build: `/tmp/slidev-debug/build-slide-22.png`. Both SHA-256: `66804ff2bcebe2faf381ed2a9ba7c80b6ad6dad8cdff587dc342807c404404ba`.

Computed styles, positions, and CSS sources also matched:

- Historical Slide 19 `.divider h1`: `font-size: 70px`, `line-height: 40px`; those earlier line boxes overlapped. The Final Polish follow-up records the corrected computed line height and current line geometry.
- Historical Slide 22 `.verdict` and `.dep-map` measurements showed the verdict behind the footer, detached connector endpoints, and a caption/node collision. Those earlier positions were superseded by the grid diagram repair; see the current measurements below.

## HMR

Using one persistent Inspector session at `http://127.0.0.1:3033/22`, a temporary `.verdict { outline: 2px solid rgb(255, 0, 255) }` rule in `styles/index.css` changed the observed computed style from `outline-style: none` to `solid` and `outline-color: rgb(255, 0, 255)`. Removing the rule restored `outline-style: none`; the same Inspector stayed on `/22`. The temporary rule was fully removed.

## Active-slide selection and Render QA

Before the fix, `npm run qa:render` reported `32/32` PASS. A direct `/22` probe confirmed `document.querySelector('.slide')` selected the hidden `21 / 32` root (`0 × 0px`); the active `22 / 32` root was the next element. Dev Slidev navigation reported `currentSlideNo=22` and `total=32`.

Inspector and QA now share `scripts/active-slide.mjs`. A target is valid only when the requested number matches its page marker, Slidev navigation agrees when available, exactly one matching root is visible, its finite width and height are non-zero, and no ancestor hides it with `display`, `visibility`, or `opacity`. QA also requires a non-zero Slidev canvas and measures overflow against that canvas instead of the browser viewport. It gets the deck count from Slidev navigation when exposed; for the production preview, it falls back to the active page marker rather than a hardcoded count.

`npm run test:tools` passed 5/5 regression tests, covering hidden previous slides, ancestor-hidden non-zero targets, zero-sized targets, navigation mismatch, and production count fallback. In this December 2 snapshot, corrected Render QA checked all pages `1–32`, with non-zero canvas geometry for all `32/32`; it reported these then-current content findings:

- Slide 4: `.evidence-layout` enters the existing 8px footer threshold.
- Slide 6: `.path-note` overlaps the footer.
- Slide 22: `.dep-map` reaches the footer threshold; `.verdict` overlaps the footer by about `23.91px`.
- Slide 25: `.workflow` enters the existing 8px footer threshold.

The Slide 4, 6, 22, and 25 footer findings were corrected in the subsequent visual repair. The current Render QA result is 32/32 PASS, as recorded below.

`node scripts/qa.mjs --probe-overflow` added a browser-only `.qa-overflow-probe` to Slide 1. QA failed and reported its `canvas right overflow`; no source slide was modified. The probe remains an opt-in QA flag and does not persist in the rendered deck.

The earlier text-line and connector findings are not detected by Render QA's bounds-only checks. They were visually repaired and checked with Slidev Inspector; no exclusions or content hiding were added.

## Build, exports, and Pages preview mode

- `npm run build` passed.
- `npm run export:png` rendered all 32 pages and the contact sheet for this historical snapshot.
- The render and QA scripts now ask Vite for an ephemeral preview port and read the started server URL. This avoids the stale fixed-port preview collision observed during validation and reports startup failures instead of connecting to another process.
- `npm run export:pdf` passed for this historical snapshot. Native Slidev PNG export passed for slides 19 and 22 into `/tmp/slidev-native-check-20261202/`.
- The existing Pages preview build arguments were also used unchanged: `--base /ai-engineering-talk/pr-preview/pr-22/ --router-mode hash --out ...`. The build passed, and a local preview at `/ai-engineering-talk/pr-preview/pr-22/#/22` loaded active slide `22 / 32` with the normal Slidev canvas and background CSS.
- Root Pages and PR visual QA workflows were read but not changed. Work remains confined to `experiments/autonomous-presentation/`.

## Final Polish follow-up — 2026-12-18

The deck remains 32 slides with its existing narrative and visual language. This is the current rendered state after the Final Polish edits.

- Slide 1 subtitle now uses `#d8dee8` (13.55:1 against the slide background). The subtitle-to-card gap is 41.7px, with no overlap.
- Slide 2's road line is centered on all five 28px nodes; the line no longer crosses the labels.
- Slide 11 uses equal title and description starts across all three work cards. Arrows sit in dedicated gaps.
- Slide 15 uses the same 20px quote style on both sides, with transparent quote backgrounds and readable light text on the dark cards.
- Slide 19 `.divider h1` computes to `70px / 84px` font size and line height. Its two text line boxes are `y=290.13–430.47px` and `y=433.90–574.24px`, with no overlap.
- Slide 21 uses solid handoff arrows and a dashed return path from maintenance to requirements/design, labeled as feedback.
- Slide 22's contract center is `x=952.98px`; the three activity-node centers are `x=454.17`, `952.98`, and `1451.82px`. Their top edges align with the bus stems. The caption occupies `y=686.50–712.85px`, below the nodes (`bottom=665.97px`); the verdict ends at `819.63px`, above the footer (`top=925.66px`).
- Slide 30 shows only `案例片段 · Vue 部署學習`. The evidence limits are in its speaker notes and are present in the built Slidev output.
- Slide 32 now reads “工程師不只要寫好程式，更要學會設計工作。” and keeps “AI 也可以成為學習工程判斷的工具。” as the support line.
- The deck-wide faint text color is `#8894a4`, with contrast ratios of 5.95:1 on `#10151c`, 5.45:1 on `#171e27`, and 4.96:1 on `#1d2631`.
- Slidev Inspector screenshots and the production renderer produced byte-identical PNGs for all 32 slides at 1920×1080. The contact sheet was visually checked across all 32 pages, with full-size inspection of the edited and previously flagged slides.
- `npm run test:tools`: 5/5 passed. `npm run qa:render`: 32/32 passed within canvas and footer bounds.
- `npm run export:png` regenerated 32 PNGs and `dist/contact-sheet.png`. `npm run export:pdf` produced a valid 32-page PDF 1.7 at `dist/autonomous-presentation.pdf`.
