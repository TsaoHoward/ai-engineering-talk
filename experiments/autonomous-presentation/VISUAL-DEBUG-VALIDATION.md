# Visual Debug Environment Reliability Validation

Date: 2026-12-02. Tool baseline: `f8e1f4e`; original presentation baseline: `3861b7c`. Validation is limited to the isolated Slidev experiment. No slide copy, layout, connector, or visual defect was changed.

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

- Slide 19 `.divider h1`: `font-size: 70px`, `line-height: 40px`, Inter/Noto Sans TC family. The deck rule is from `styles/index.css` (`.divider h1`); the inherited `40px` line-height comes from Slidev's `@slidev/client/styles/layouts-base.css` rule `.slidev-layout h1` (`2.5rem`). Dev and Build apply these same rules, so the known title line overlap remains visible and unchanged. The two rendered text lines occupy y `327.78–468.13px` and `396.24–536.59px`.
- Slide 22 `.verdict`: `font-size: 16px`, `line-height: 22.4px`, color `rgb(246, 193, 183)`, background `rgba(242, 142, 120, 0.08)`. In Dev its matched rule source is `styles/index.css`; in Build it is the generated `dist/assets/index-*.css` bundle from that same source. Footer and verdict geometry is identical in both modes: footer top `925.66px`, verdict top `927.16px`, bottom `1006.56px`.
- Slide 22 `.dep-map` measures `x=204.76, y=388.03, width=1496.47, height=539.13px`. Contract node: `x=773.41–1567.12, y=446.22–540.36`; API: `x=324.46–598.30, y=631.07–770.37`; consumer: `x=788.38–1140.63, y=764.57–903.87`; verification: `x=1197.86–1581.54, y=631.07–770.37`. The three rendered line centerlines are `(698.79, 546.35)→(920.00, 659.01)`, `(938.31, 551.48)→(721.67, 661.82)`, and `(924.21, 569.45)→(924.21, 785.10)`. These positions and their deck CSS sources (`styles/index.css` in Dev, the generated `dist/assets/index-*.css` bundle in Build) match across modes. The existing connector misses and caption/node overlap remain unchanged.

## HMR

Using one persistent Inspector session at `http://127.0.0.1:3033/22`, a temporary `.verdict { outline: 2px solid rgb(255, 0, 255) }` rule in `styles/index.css` changed the observed computed style from `outline-style: none` to `solid` and `outline-color: rgb(255, 0, 255)`. Removing the rule restored `outline-style: none`; the same Inspector stayed on `/22`. The temporary rule was fully removed.

## Active-slide selection and Render QA

Before the fix, `npm run qa:render` reported `32/32` PASS. A direct `/22` probe confirmed `document.querySelector('.slide')` selected the hidden `21 / 32` root (`0 × 0px`); the active `22 / 32` root was the next element. Dev Slidev navigation reported `currentSlideNo=22` and `total=32`.

Inspector and QA now share `scripts/active-slide.mjs`. A target is valid only when the requested number matches its page marker, Slidev navigation agrees when available, exactly one matching root is visible, its finite width and height are non-zero, and no ancestor hides it with `display`, `visibility`, or `opacity`. QA also requires a non-zero Slidev canvas and measures overflow against that canvas instead of the browser viewport. It gets the deck count from Slidev navigation when exposed; for the production preview, it falls back to the active page marker rather than a hardcoded count.

`npm run test:tools` passed 5/5 regression tests, covering hidden previous slides, ancestor-hidden non-zero targets, zero-sized targets, navigation mismatch, and production count fallback. The corrected Render QA checked all pages `1–32`, with non-zero canvas geometry for all `32/32`; it correctly exited FAIL for existing content findings:

- Slide 4: `.evidence-layout` enters the existing 8px footer threshold.
- Slide 6: `.path-note` overlaps the footer.
- Slide 22: `.dep-map` reaches the footer threshold; `.verdict` overlaps the footer by about `23.91px`.
- Slide 25: `.workflow` enters the existing 8px footer threshold.

`node scripts/qa.mjs --probe-overflow` added a browser-only `.qa-overflow-probe` to Slide 1. QA failed and reported its `canvas right overflow`; no source slide was modified. The probe remains an opt-in QA flag and does not persist in the rendered deck.

Slide 19's text-line overlap and Slide 22's connector/caption placement are intentionally outside this QA's responsibilities. They remain visible and are not excluded from rendering.

## Build, exports, and Pages preview mode

- `npm run build` passed.
- `npm run export:png` rendered all 32 pages and the contact sheet. Every committed PNG and the contact sheet were byte-identical to the original baseline after preserving the original CSS cascade.
- The render and QA scripts now ask Vite for an ephemeral preview port and read the started server URL. This avoids the stale fixed-port preview collision observed during validation and reports startup failures instead of connecting to another process.
- `npm run export:pdf` passed. Native Slidev PNG export passed for slides 19 and 22 into `/tmp/slidev-native-check-20261202/`.
- The existing Pages preview build arguments were also used unchanged: `--base /ai-engineering-talk/pr-preview/pr-22/ --router-mode hash --out ...`. The build passed, and a local preview at `/ai-engineering-talk/pr-preview/pr-22/#/22` loaded active slide `22 / 32` with the normal Slidev canvas and background CSS.
- Root Pages and PR visual QA workflows were read but not changed. Work remains confined to `experiments/autonomous-presentation/`.
