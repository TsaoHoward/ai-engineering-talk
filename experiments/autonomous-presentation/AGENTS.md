# Agent Guidance

These instructions apply to this isolated Slidev experiment.

## Development tools

- Reuse the pinned local Slidev and Playwright tools. Initialize with `npm ci`, then run `npm run setup:browser` once to install the Chromium build selected by the lockfile.
- Start `npm run dev` and use Slidev's HMR for iteration. Open slides directly at `http://127.0.0.1:3030/<slide-number>`.
- Put deck-wide CSS in Slidev's native `styles/index.css`; Dev, HMR, and Production Build must use that same stylesheet. Do not add an Inspector CSS shim or HTML style injection.
- Run `npm run inspect` in a second terminal for a persistent Chromium session. Its `slide`, `shot`, `canvas`, `box`, `lines`, `style`, and `rules` commands inspect any slide; screenshots go to `/tmp/slidev-debug/` by default. Inspector and Render QA share `scripts/active-slide.mjs`; a requested route must match its page marker and resolve to one visible slide root with non-zero geometry.
- Use Slidev's native `npm run export:pdf` for PDF output. Use the existing `npm run export:png`, `npm run test:tools`, and `npm run qa:render` when the experiment's PNG export, tool regression tests, or render QA is needed.
- Do not install duplicate browser packages or create another renderer when these tools cover the task.

## Layout and geometry

- Prefer declarative, relationship-based layout with Flexbox, Grid, intrinsic sizing, `gap`, and shared constraints where they fit the design.
- Derive positions and sizes from existing elements, containers, anchors, and shared coordinate systems where possible. Avoid duplicating dependent geometry as unrelated coordinates, lengths, and rotations.
- Measure text, bounds, spacing, coordinates, and connector endpoints in the browser when they can be measured. Do not guess those values.
- Prefer Slidev's canvas and scaling behavior; avoid unnecessary whole-page scale compensation and accumulated one-off offsets.
- Fixed dimensions, absolute positioning, and precise SVG coordinates are allowed when they serve a clear visual purpose. Confirm them in the rendered slide.

## Visual feedback and verification

- Inspect the rendered image of every affected slide. Check text overlap, clipping, overflow, alignment, connector attachment, and readability; inspect affected reveal states if a slide has reveals.
- When geometry or styling is uncertain, use the browser inspector to measure bounds, computed styles, and matched CSS rules before changing values.
- Before delivery, run the existing render QA. A successful build, DOM snapshot, or automated QA result does not replace visual inspection.
- Render QA measures overflow against the active Slidev canvas and checks content against the footer. It can exit with failure when it finds existing slide issues; report these as diagnoses and do not change slide content to force a pass. Its browser-only overflow probe verifies that failures are detected.
- If you cannot read the rendered image, report that limitation; producing a PNG alone is not visual verification.

## Design freedom

These rules set implementation and verification quality. They do not prescribe visual methods, composition, page layouts, design steps, or intermediate artifacts. Choose the design freely.
