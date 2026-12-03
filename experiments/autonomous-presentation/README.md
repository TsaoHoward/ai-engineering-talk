# Autonomous Presentation Experiment

This isolated Slidev deck started from the pre-Step-4 planning baseline. It does not modify the formal presentation, shared components, skills, or shared CI.

## Initialize once per checkout

Use Node.js `24.15.0` (`nvm use` reads `.nvmrc`), then install the lockfile exactly and install its matching Chromium runtime:

```bash
npm ci
npm run setup:browser
```

The project pins Slidev CLI `53.1.0`, `@slidev/theme-default` `0.25.0`, and Playwright `1.59.0`. Playwright 1.59.0 selects Chromium `147.0.7727.15` (revision `1217`). The browser is stored in Playwright's user cache and can be reused across sessions. Run `npm run setup:browser` again only after changing the Playwright pin or when setting up another machine.

## Develop and inspect

Start the local Dev Server. Deck-wide CSS lives in Slidev's native `styles/index.css`; edits to it update through HMR and the same file is bundled for production:

```bash
npm run dev
```

If port 3030 is occupied, start on another port and point the inspector there:

```bash
# Terminal 1
npm run dev -- --port 3033
```

```bash
# Terminal 2
npm run inspect -- --url http://127.0.0.1:3033
```

Open a specific slide at `http://127.0.0.1:3030/19` (replace `19` with any slide number). Keep a second terminal open for one persistent browser session:

```bash
npm run inspect
```

Inspector commands can switch slides without restarting Chromium:

```text
slide 19
shot
lines h1
style h1 -- font-size,line-height,font-family
rules .divider h1
slide 22
canvas
box .slide, .dep-map, .dep-node, .dep-line, .dep-caption, .verdict, .footer
style .dep-line.one -- left,top,width,height,transform,transform-origin
style .footer -- position,bottom
rules .dep-line.one
```

`canvas` returns the active Slidev canvas boundary. `box` returns viewport-relative bounding boxes and transformed connector endpoints. `lines` measures each rendered text line with DOM Range geometry. `style` reports final computed values; use `--` before an optional comma-separated property list. `rules` uses Chrome DevTools Protocol to list matched CSS rules, selector specificity, declarations, cascade order, and source. Inspector and QA share the same active-slide selector: the requested route must match the slide's page marker, Slidev navigation must agree when available, and the selected slide must be visible with non-zero geometry. The inspector does not inject or copy presentation CSS. The browser stays open while native CSS HMR updates arrive; rerun inspector commands to read the updated page. By default, `shot` writes `/tmp/slidev-debug/slide-N.png`. Set `SLIDEV_URL` or pass `--url http://127.0.0.1:3030` if the server uses another address.

```bash
npm run build
npx vite preview --host 127.0.0.1 --port 4178 --strictPort
```

In another terminal, connect the inspector with `npm run inspect -- --url http://127.0.0.1:4178`.

## Build, QA, and export

```bash
npm run build
npm run test:tools
npm run qa:render
npm run export:png
npm run export:pdf
```

`qa:render` checks every active slide root and its non-zero Slidev canvas, then reports content/footer and canvas overflow. It reads the deck size from Slidev navigation when available and otherwise from the active page marker in the production build. The render and QA preview servers use an ephemeral port and fail if Vite exits before startup. `node scripts/qa.mjs --probe-overflow` adds a temporary browser-only overflow probe to slide 1 to verify failure reporting. The pre-repair baseline had overflow/footer findings on slides 4, 6, 22, and 25; the repaired deck now passes. See the [visual repair log](VISUAL-REPAIR-LOG.md) and [tool validation record](VISUAL-DEBUG-VALIDATION.md).

`export:pdf` uses Slidev's native `slidev export`. Slidev's native PNG exporter is also available, for example `npx slidev export --format png --range 19,22 --output /tmp/slidev-native-check`; it writes `19.png` and `22.png` inside that output directory. The existing `export:png` and render QA scripts use the pinned Playwright browser. Their rendered PNGs and contact sheet are written under `dist/`.

The code panels read excerpts from the canonical synthetic Order API source under `../../examples/order-api/ts-v1/` at build time. The deck uses original CSS/SVG/HTML visual assets.

See [VISUAL-DEBUG-VALIDATION.md](VISUAL-DEBUG-VALIDATION.md) for the tool validation commands, Slide 19/22 browser evidence, and environment limits.
