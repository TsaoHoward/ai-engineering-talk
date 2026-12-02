# Shared Initial Prompt — Turn 1

You are completing the first autonomous turn of a controlled exploratory visual-design pilot.

Read only the files made available under your run's input directory. The task is defined by `common-input.md`. If a `knowledge/` directory is present, you may consult those files when useful; do not search for or read any file outside the supplied input allowlist. Do not use the network, external websites, external data, repository history, prior research files, prior graphics, or another run to add design knowledge.

Design one independent static technical visual that satisfies the Common Input. Choose the representation, object vocabulary, hierarchy, composition, typography, color, and reading path yourself. Do not reproduce or infer a prior S04 design. Preserve all required facts and relationships from the Common Input, and keep its evidence boundary intact.

During this turn:

1. Work autonomously; do not ask a researcher for a design decision or defect description.
2. Create `output/initial.svg` as the source artifact.
3. Use the supplied fixed renderer and fonts to create `output/initial.png` from that SVG.
4. Keep the SVG and PNG at exactly 1600 × 900 and leave the renderer report and any observable work log in `output/`.
5. Do not wait for feedback in this turn. The execution layer may attach the PNG after this turn.

End with a concise observable completion summary. Do not provide hidden chain-of-thought. The required initial SVG／PNG pair must be present before ending the turn.
