# Autonomous Presentation Experiment

This isolated Slidev deck started from the pre-Step-4 planning baseline. It does not modify the formal presentation, shared components, skills, or shared CI.

## Initialize once per checkout

Use Node.js `24.15.0` (`nvm use` reads `.nvmrc`), then install the lockfile exactly and install its matching Chromium runtime:

```bash
npm ci
npm run setup:browser
```

The project pins Slidev CLI `53.1.0`, `@slidev/theme-default` `0.25.0`, Playwright `1.59.0`, and PostCSS `8.5.34`. Playwright 1.59.0 selects Chromium `147.0.7727.15` (revision `1217`). The browser is stored in Playwright's user cache and can be reused across sessions. Run `npm run setup:browser` again only after changing the Playwright pin or when setting up another machine.

## Develop and inspect

Start the local Dev Server; edits to `slides.md` and `styles/index.css` update through HMR:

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

`canvas` returns the active Slidev canvas boundary. `box` returns viewport-relative bounding boxes and transformed connector endpoints. `lines` measures each rendered text line with DOM Range geometry. `style` reports final computed values; use `--` before an optional comma-separated property list. `rules` uses Chrome DevTools Protocol to list matched CSS rules, selector specificity, declarations, cascade order, and source. The Dev Server's requested-slide DOM omits this deck's Markdown style block, so the inspector copies that block into its browser session, scopes its selectors to `.slidev-layout`, and watches `slides.md` for changes. This shim does not edit the deck, and its rules are labeled as inspector-injected. The browser stays open while source changes arrive through HMR; rerun inspector commands to read the updated page. By default, `shot` writes `/tmp/slidev-debug/slide-N.png`. Set `SLIDEV_URL` or pass `--url http://127.0.0.1:3030` if the server uses another address.

When inspecting a built preview that already contains the deck CSS, pass `--no-style-shim` to avoid injecting the development copy a second time.

```bash
npm run build
npx vite preview --host 127.0.0.1 --port 4178 --strictPort
```

In another terminal, connect the inspector with `npm run inspect -- --url http://127.0.0.1:4178 --no-style-shim`.

## Build, QA, and export

```bash
npm run build
npm run qa:render
npm run export:png
npm run export:pdf
```

`export:pdf` uses Slidev's native `slidev export`. Slidev's native PNG exporter is also available, for example `npx slidev export --format png --range 19,22 --output /tmp/slidev-native-check`; it writes `19.png` and `22.png` inside that output directory. The existing `export:png` and render QA scripts use the pinned Playwright browser. Their rendered PNGs and contact sheet are written under `dist/`.

The code panels read excerpts from the canonical synthetic Order API source under `../../examples/order-api/ts-v1/` at build time. The deck uses original CSS/SVG/HTML visual assets.

See [VISUAL-DEBUG-VALIDATION.md](VISUAL-DEBUG-VALIDATION.md) for the tool validation commands, Slide 19/22 browser evidence, and environment limits.
