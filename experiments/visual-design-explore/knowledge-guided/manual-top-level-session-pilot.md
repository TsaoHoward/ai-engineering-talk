# Manual top-level Session exploratory pilot

Status: **execution method approved; pilot not executed**
Prepared after: P3-E3 `multi_agent_v1` workspace-binding failure
Baseline: `bdb160371af5eda3319a3e7a16296ee42cd8b493`
Scope: candidate execution-method revision; not a protocol, rubric, or Knowledge Package change

This document records the approved minimum operator procedure for a manual exploratory pilot. Approval covers the execution method only; no design run is authorized in this turn. The original E2 A archive and invalid E3 B archive remain unchanged. Do not use `multi_agent_v1` for this pilot.

## Prepared workspaces

The workspaces are outside the research repository and are independent of each other:

| Condition | Absolute workspace | Agent-visible input difference |
|---|---|---|
| A — Baseline | `/tmp/p3-e3-manual-a.oYF9Ke` | Common Input and shared prompts only |
| B — Knowledge-guided | `/tmp/p3-e3-manual-b.VZYoWO` | Same files plus the seven frozen `input/knowledge/*.md` files |

Each workspace contains:

```text
input/
output/                         # empty at preparation time
renderer/
  render-minimal-svg.mjs
  fonts/DejaVuSans.ttf
  fonts/NotoSansSC-Regular.ttf
  node_modules/@resvg/...
controller/                     # operator-only checksum manifests
```

The workspace preparation did not copy the repository, `.git`, research files, S04 graphics, either archived run, A output, or the E3 failure evidence. A has no `input/knowledge/` directory. B has exactly the seven frozen Knowledge Package files.

## Checksum record

Both workspaces have the same frozen shared-input hashes:

```text
eafa5e6f1de20ecafcd2c8336718b8b2401f6bc3a122c154655939b8ff4d6389  input/common-input.md
f7d67631c9d70e1cf3b97a45dfb88d12a0bd9ed1a5eea2659ae6fc6c8e452e51  input/initial-prompt.md
4dbca2be614a2b00cff4d5e8c1e79c952a2dfb37253324685ad4ebcdc90e06e9  input/feedback-prompt.md
```

B additionally has:

```text
5e3cc51b3a14aa6e8156239bb12095b15eb5b17b762877c76f8f44b7264df7a1  input/knowledge/composition.md
113adeccc9ba4ca772e348af8f50171d2daa027394b56191c284221300e8c6d0  input/knowledge/construction.md
a9bf7c4f052a44ab75f02e9025e74d30774dc7a015a2234b6be5f3ef9f54f9fd  input/knowledge/index.md
b8492bb5bb371072c874549123931a6be97ab800b58d79c851a2e0b758d2aea3  input/knowledge/representation.md
65a9f6e1edc3e91f475904dc59892ab5125cde8018cb476a1a574565660bfc83  input/knowledge/semantic.md
4e76f3fa54786872c3c5780e239a4430097719d294663c4b0beecf19312e4c0e  input/knowledge/sequence.md
5ad3786d8f2dad7a74523a7ca03e0f5f3b6368a299da5efe611c30491767d7fc  input/knowledge/verification.md
```

The renderer and runtime match the frozen E2 candidate:

```text
fc8c8a58736dcbe3c1095a99f279ebf7846875704cfd100d141fa86cbd2cfd67  renderer/render-minimal-svg.mjs
ae7b7855e115a5966d8b1b3f80f254ccc117ec86f9965e202ee2940453837280  renderer/fonts/DejaVuSans.ttf
450625c8d46ab3df97b7904ded955ec2746d17ec76740cb1e91d1ba63a0f89af  renderer/fonts/NotoSansSC-Regular.ttf
56c967fa1e26484021a1a32d5b4e6b75cfe789ec396d58ec1bb87f4d7e7d39b8  renderer/node_modules/@resvg/resvg-js-linux-x64-gnu/resvgjs.linux-x64-gnu.node
```

Runtime record: `@resvg/resvg-js@2.6.2`, frozen package digest `2669617af27d91b0dfc0828cc2190ba87b8d8ea6e4cf08619a23784a2f1d8c95`, Node `v22.22.0`, canvas `1600x900`, `loadSystemFonts=false`. The operator manifests are at each workspace's `controller/input-manifest.sha256` and `controller/renderer-manifest.txt`.

## Pre-start operator check

Before sending any design prompt, open a **new top-level Codex Session** for the selected workspace. Do not resume, fork, or attach the research chat, E2 session, E3 session, or another run. Select the absolute workspace as the session's working directory/project root. Do not start a Sub-agent.

In that session's terminal, run the following from the selected workspace, replacing `WORKSPACE` with the exact absolute path:

```bash
cd WORKSPACE
test "$(pwd)" = "WORKSPACE"
sha256sum -c controller/input-manifest.sha256
sha256sum renderer/render-minimal-svg.mjs \
  renderer/fonts/DejaVuSans.ttf \
  renderer/fonts/NotoSansSC-Regular.ttf \
  renderer/node_modules/@resvg/resvg-js-linux-x64-gnu/resvgjs.linux-x64-gnu.node
node --version
find output -mindepth 1 -print
```

The controller records the `pwd` result, the input-manifest result, the renderer hashes, Node version, and an empty-output result before the frozen prompt is sent. Also check the condition-specific tree:

```bash
# A only
test ! -e input/knowledge

# B only
test "$(find input/knowledge -maxdepth 1 -type f | wc -l)" -eq 7
```

If `pwd` is different, any checksum fails, output is non-empty, or the condition-specific tree is wrong, stop before design. Do not repair the workspace during a run and do not send the prompt from a different directory.

Record the observable model alias, reasoning setting, service setting, session identifier, and session creation time if the platform exposes them. If any are not exposed, record `Unverified` or `Unavailable`; do not infer equivalence with E2.

## Minimum manual execution procedure

1. After the pre-start check, send only the exact frozen `input/initial-prompt.md` text. Do not add the research-management prompt, a method choice, a design suggestion, a defect description, or A/B information.
2. Let the top-level Session complete Turn 1. The controller checks that all outputs are under that workspace's `output/`, and preserves `initial.svg`, `initial.png`, the renderer report, and any observable completion/tool/session evidence.
3. Attach that same workspace's `output/initial.png` to the **same** top-level Session as a local image. Do not describe the image or its defects.
4. Send only the exact frozen `input/feedback-prompt.md` text. Do not mention scores, retain/revise preferences, A output, or B output.
5. Let the same Session complete Turn 2. The controller preserves `final.svg`, `final.png`, the renderer report, the completion summary, and available evidence. It does not ask the agent to explain hidden reasoning.

If the UI cannot prove the selected cwd, cannot attach the PNG to the same Session, or cannot preserve the session/tool evidence, mark the corresponding field `Unverified`/`Unavailable` and stop rather than substituting another mechanism.

## Minimum artifact archive procedure

For each independently completed condition, before any later run or cleanup:

1. Create the condition's new archive directory under `experiments/visual-design-explore/knowledge-guided/runs/`.
2. Copy the exact input snapshot, controller event record, session evidence, renderer reports, and `output/` artifacts into that archive. Preserve the absolute workspace path and all hashes.
3. Run the existing objective checks: SVG parse; SVG/PNG `1600x900`; renderer/font checksums; SVG/PNG hash alignment; fresh-render repeatability; and initial/final identity or diff.
4. Record whether Knowledge Package file-read evidence exists. If no file-read/tool trace is exposed, record `Unverified`; do not require an after-the-fact usage explanation.
5. Leave the temporary workspace intact until the archive and checks pass. If an artifact appears in the repository, the other condition, or an unexpected path, preserve the evidence and stop. Do not rerun automatically.

No anonymous quality review, A/B comparison, score, or E4 action is part of this preparation or the minimum archive procedure.

## Scope and limitations

This is the approved manual execution-method revision after the E3 workspace-binding failure. It does not establish a sandbox, an orchestrator, a native workspace binding, or complete filesystem isolation. A top-level Session's hidden context, actual tool policy, model settings, network behavior, and complete wall-clock/usage evidence may remain Unverified or Unavailable. If later executed, the resulting work must remain an exploratory pilot and must not be presented as a formal A/B or gate release without separate authorization.
