# Execution record

## Input used

This experiment started from `feat/presentation-step5` and used the latest
pre-Step-4 planning material:

- `outline/outline-v0.9-candidate.md` — v0.9.3 candidate outline, audience,
  35–40 minute internal live talk, six-chapter narrative, and the 32-unit
  sequence.
- `docs/presentation-plan.md` — presentation purpose, audience, room and
  aspect-ratio assumptions, core messages, and evidence boundaries.
- `docs/ch01-ch02-ssot-alignment.md` — canonical case source and the explicit
  distinction between verified facts and intended-but-not-yet-aligned claims.
- `examples/order-api/README.md` and `examples/order-api/ts-v1/README.md` —
  case setup and verification scope.
- Canonical case source and tests under `examples/order-api/ts-v1/`, including
  `src/application.ts`, `src/domain.ts`, `src/existing-consumer.ts`,
  `src/main.ts`, and `browser.test.mjs`.

The experiment deliberately did not use the Step 4 slide copy, existing slide
implementation or visual exploration artifacts, PR #21 design research, or
presentation-design skills.

## Design decisions

- 32 slides, 16:9, dark high-contrast stage-friendly palette.
- The story opens with the working browser result, then zooms through
  response contract, module boundaries, work contracts, Skill, and Workflow.
- A recurring five-step zoom rail gives the talk a visible navigation system:
  Code → Module → Contract → Skill → Workflow.
- System View and Work View are shown as two ways to inspect the same delivery
  problem; the handoff pages then widen to SDLC and dependency relationships.
- Dense pages use compact cards, code panels, explicit provenance labels, and
  short footer evidence notes. All visuals are original HTML/CSS/SVG-style
  composition; no external image assets are required.
- The code excerpt component imports the canonical `application.ts` source at
  build time so the displayed service contract stays tied to repository code.
- The deck is intentionally static. There are no click-reveal states, so the
  32 rendered PNGs are the complete state set.

## Evidence limits and unresolved items

- The browser case uses Chromium, an MSW browser worker, and a bounded SQL
  evaluator. It does not connect to a real external API or database.
- The AI-direct comparison is a human-designed synthetic comparison of two
  response shapes; it is not a model benchmark or a claim about an AI run.
- The baseline source on `feat/presentation-step5` uses `message: 'success'`
  and differs in whether `data` is an array or `{ items, totalCount }`. The
  outline's later `m0001` message-code wording is not implemented in that
  source revision, so this deck does not present it as a verified fact.
- The Vue deployment page is labelled as an experience narrative rather than
  Order API evidence; no deployment logs or results were invented.
- Dependency installation reported npm audit findings in the local environment;
  dependency remediation was outside this experiment's scope.

## Verification

Commands run from this directory:

```bash
npm ci
npm run build
npm run qa:render
npm run export:png
```

Results:

- Slidev production build passed.
- Render QA passed for 32/32 slides at 1920×1080; no content crossed the
  footer or viewport bounds.
- `dist/rendered/1.png` through `dist/rendered/32.png` were generated.
- `dist/contact-sheet.png` was generated for rapid visual review.
- The final contact sheet and selected full-size slides were visually checked
  after the last spacing corrections.

`npm run dev` starts the standalone presentation. `npm run export:pdf` is
available for an optional PDF export; the required experiment deliverables are
the source, PNGs, and contact sheet.
