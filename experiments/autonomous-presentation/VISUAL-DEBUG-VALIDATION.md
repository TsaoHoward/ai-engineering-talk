# Visual Debug Environment Validation

Date: 2026-12-02. Baseline: `3861b7c`. This validates the tools against the existing Slide 19 and Slide 22 defects; it does not change either slide.

## Setup and commands

- Runtime: Node `24.15.0`, Slidev CLI `53.1.0`, `@slidev/theme-default` `0.25.0`, `playwright-chromium` `1.59.0`, PostCSS `8.5.34`; Playwright Chromium `147.0.7727.15` (revision `1217`). `.nvmrc` and `package-lock.json` pin the project versions. The explicit default-theme dependency fixes a clean-install build that otherwise reported the theme as missing.
- `npm ci --offline` completed successfully. `npm run setup:browser` completed from the existing browser cache without downloading another runtime.
- `npm run dev -- --port 3033` started the Slidev HMR server. Port `3030` was already occupied in this environment.
- `npm run inspect -- --url http://127.0.0.1:3033 --slide 19` opened one reusable Chromium session. `slide 19`, `slide 22`, `shot`, `canvas`, `box`, `lines`, `style`, and `rules` worked in that session. Screenshots default to `/tmp/slidev-debug/slide-N.png`.
- Slidev's requested-slide development DOM did not contain this deck's Markdown style block. The inspector copies that block into its browser session, keeps it separate from the project files, and watches `slides.md` so HMR style edits are reflected. For built previews, use `--no-style-shim` to inspect their existing CSS without adding the development copy.
- HMR probe: temporarily added `outline: 2px solid rgb(255, 0, 255)` to `.verdict` in `slides.md`; the same browser session reported `outline-color: rgb(255, 0, 255)`. After restoring the source, it reported `outline-style: none`; `slides.md` has no diff.
- Production geometry was read without the shim using `npm run inspect -- --url http://127.0.0.1:4178 --slide 22 --no-style-shim` against `npx vite preview --host 127.0.0.1 --port 4178 --strictPort`.
- Dev and built-preview canvas bounds differ slightly at the same nominal `1920 × 1080` viewport: dev shim `x=1.30, y=0, 1917.39 × 1080`; built preview `x=0, y=3.21, 1906 × 1073.58`. Use Dev Server/HMR for iteration and the built preview with `--no-style-shim` when production geometry is the subject of a measurement.

## Slide 19 — title overlap

The production preview screenshot was captured and visually read. Browser measurements for the `h1`:

- Computed styles: `font-size: 70px`, `line-height: 40px`; family: `Inter, "Noto Sans TC", "system-ui", "sans-serif", ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, "Noto Sans", sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji"`.
- First line `一個 Skill 的外面，`: x `198.77`, y `327.78`, right `1153.42`, bottom `468.13` CSS px.
- Second line `還有整體交付`: x `198.77`, y `396.24`, right `878.08`, bottom `536.59` CSS px. The rendered glyph rectangles overlap vertically by about `71.88px`.
- Cascade evidence: `slides.md:77` sets `h1` to `font-size: 51px; line-height: 1.05` (specificity `(0,0,1)`). Slidev's later `.slidev-layout h1` rule has specificity `(0,1,1)` and sets `line-height: 2.5rem` (`40px`). `slides.md:182` `.divider h1` has specificity `(0,1,1)`, sets `font-size: 70px`, and leaves `line-height` unset. The theme line-height therefore remains `40px` while the title uses `70px` text; this explains the overlap.

## Slide 22 — connector and footer overlap

The production preview screenshot was captured and visually read. Viewport: `1920 × 1080` CSS px.

- Slidev canvas (`.slidev-page`): x `0`, y `3.21`, width `1906`, height `1073.58`; computed logical size `980 × 552px`.
- `.slide`: x `108.91`, y `81.00`, right `1797.08`, bottom `998.99`; computed `overflow: hidden` and `transform: scale(.88)`.
- `.dep-map`: `position: relative`, logical width `874.359px`, height `315px`; rendered bounds x `204.76`–`1701.23`, y `388.03`–`927.16`.
- Nodes: contract x `773.41`–`1567.12`, y `446.22`–`540.36`; API x `324.46`–`598.30`, y `631.07`–`770.37`; consumer x `788.38`–`1140.63`, y `764.57`–`903.87`; verification x `1197.86`–`1581.54`, y `631.07`–`770.37`.
- The lines are absolute children of `.dep-map`, whose computed position is `relative`. Their measured rendered centerline endpoints are: line one `(698.79, 546.35)` → `(920.00, 659.01)`; line two `(938.31, 551.48)` → `(721.67, 661.82)`; line three `(924.21, 569.45)` → `(924.21, 785.10)`. The first two miss the contract and destination nodes; line three extends about `20.54px` into the consumer node. Source declarations are `slides.md:298–301`; the inspector also reports each line's computed `left`, `top`, `width`, `height`, `transform`, and `transform-origin`.
- Caption bounds x `1393.16`–`1701.23`, y `413.71`–`466.39` intersect the contract node by about `173.96 × 20.16px`.
- Footer bounds y `925.66`–`951.07` intersect the verdict bounds y `927.16`–`1006.56` by about `23.91px`. The verdict extends `7.57px` past `.slide`'s bottom and `.slide` clips overflow. `.footer` is absolute with `bottom: 28px`; `.verdict` is in normal flow inside `.dep-map`.

## Build, QA, exports, and limits

- `npm run build` passed on Slidev `53.1.0`.
- `npm run qa:render` returned pass for 32 slides. A browser probe of the existing script found a coverage limitation: at `/22`, its `document.querySelector('.slide')` selects the first hidden slide (slide 21), whose bounds are all zero. The pass does not validate the active slide's overlaps; the inspector measurements and read screenshots expose these defects. The QA script was not changed.
- `npm run export:png` rendered 32 slides and a contact sheet. All 32 PNGs and the contact sheet are byte-identical to the committed baseline artifacts.
- Native exports passed: `npm run export:pdf` created `dist/autonomous-presentation.pdf`; `npx slidev export --format png --range 19,22 --output /tmp/slidev-native-check --wait 300` created `19.png` and `22.png` in the output directory.
- No `v-click`, `v-after`, or `clicks:` markers were found in `slides.md`, so this deck has no reveal states to inspect.
- The repository Pages workflows and root package files were not changed. The work is confined to `experiments/autonomous-presentation/`; its build and committed render outputs match the baseline.

The Slide 19 and Slide 22 visual defects remain unchanged by design and are not fixed in this task.
