# Visual Repair Log

Baseline: `bafdd07` · Draft PR [#22](https://github.com/TsaoHoward/ai-engineering-talk/pull/22) · 32 slides

## Fixes

| Slides | Root cause | Repair |
| --- | --- | --- |
| 3, 8, 14, 19, 23, 29, 32 | The theme's fixed `h1` line height overrode the larger headline styling, causing adjacent title lines to collide. | Set a headline line height at the slide level; adjusted only the closing headline size so its final phrase stays with the statement. |
| 4, 6, 22, 25 | Content sat too close to or behind the shared footer: evidence layout spacing, an overlong path note, the dependency diagram/verdict stack, and workflow spacing. | Recovered a small amount of local vertical space in the affected layouts and checked the resulting footer clearance in the browser. |
| 22 | Independently positioned nodes and rotated absolute connector lines did not share node geometry, producing detached crossings. | Rebuilt the diagram as a three-column grid with a centered contract node, shared bus, and stems aligned to each consumer column. |
| 11 | The shared path note also affected the matching layout on this slide. | Checked the resulting card and note spacing after tightening the shared note margin. |

## Before / after frames

The “before” links point to the committed baseline PNGs at `bafdd07`; “after” links point to the regenerated PNGs in this change.

| Slide | Before | After |
| --- | --- | --- |
| 6 · footer overlap | [Baseline PNG](https://raw.githubusercontent.com/TsaoHoward/ai-engineering-talk/bafdd072126da2aee651474132d03586946c9208/experiments/autonomous-presentation/dist/rendered/6.png) | [Repaired PNG](dist/rendered/6.png) |
| 19 · heading collision | [Baseline PNG](https://raw.githubusercontent.com/TsaoHoward/ai-engineering-talk/bafdd072126da2aee651474132d03586946c9208/experiments/autonomous-presentation/dist/rendered/19.png) | [Repaired PNG](dist/rendered/19.png) |
| 22 · diagram and footer | [Baseline PNG](https://raw.githubusercontent.com/TsaoHoward/ai-engineering-talk/bafdd072126da2aee651474132d03586946c9208/experiments/autonomous-presentation/dist/rendered/22.png) | [Repaired PNG](dist/rendered/22.png) |
| 29 · heading collision | [Baseline PNG](https://raw.githubusercontent.com/TsaoHoward/ai-engineering-talk/bafdd072126da2aee651474132d03586946c9208/experiments/autonomous-presentation/dist/rendered/29.png) | [Repaired PNG](dist/rendered/29.png) |
| 32 · closing headline | [Baseline PNG](https://raw.githubusercontent.com/TsaoHoward/ai-engineering-talk/bafdd072126da2aee651474132d03586946c9208/experiments/autonomous-presentation/dist/rendered/32.png) | [Repaired PNG](dist/rendered/32.png) |

## Verification

- Inspected screenshots for all 32 active slides with the existing Slidev Inspector, including computed styles, CSS rules, DOM boxes, line boxes, and screenshots on affected slides.
- `npm run qa:render`: passed, 32/32 slides within the canvas and footer bounds.
- `npm run test:tools`: passed, 5/5.
- `npm run build`: passed.
- `npm run export:png`: rendered all 32 slides and regenerated the contact sheet at `dist/contact-sheet.png`.
- `npm run export:pdf`: passed; generated a valid PDF 1.7 export.
- Reopened the regenerated contact sheet and full-size frames for the repaired slides. No unresolved visual defects were found.

## Tool notes

The default port 3030 was already serving a different four-slide deck, so the Inspector and browser checks used this deck's existing server on an available ephemeral port. The isolated worktree's installed packages did not include the pinned `@slidev/theme-default`; the already installed exact v0.25.0 package was linked locally for this validation. No slide image was inaccessible, and no QA rule, element exclusion, or content hiding was used.
