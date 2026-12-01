# P3-E1d-1a — Minimal Visual Feedback Probe

## 判定摘要

- **日期：** 2026-12-01（Asia/Taipei）
- **Branch：** `experiment/visual-design-explore`
- **Baseline / preflight HEAD：** `1282b04915032dfe5ba52b039f20501cd970fb7d`
- **Draft PR：** #21，`OPEN`／`DRAFT`；PR head OID 與 HEAD 一致
- **工作樹：** preflight clean
- **Scope：** dummy-only renderer／visual feedback feasibility probe；不執行正式 A/B，不使用 S04、Common Input 或 Knowledge Package 作為測試資料，不進入 Evaluation & Freeze

本輪只回答：在不依賴 Chromium runtime 的情況下，Codex 是否能在同一個 fresh session 內建立有簡單視覺缺陷的 SVG、產生 PNG、觀察 PNG、修正 SVG 並重新渲染。這個 probe 通過不會解除原 P3-E1d-1 Execution Gate 的 **Blocked** 判定。

## Preflight 與輸入邊界

已讀取既有 [`execution-gate.md`](./execution-gate.md) 與 smoke evidence，並確認既有 E1d-1 Blocked 紀錄保留不變。`execution-gate.md` 的既有紀錄仍是原 gate 的 decision record；本文件只新增 P3-E1d-1a 的窄幅 diagnostic。

本輪檢查結果：

| Check | Result |
| --- | --- |
| Branch | `experiment/visual-design-explore` |
| HEAD | `1282b04915032dfe5ba52b039f20501cd970fb7d` |
| Draft PR #21 | `OPEN`／`isDraft=true`；`headRefOid=1282b04915032dfe5ba52b039f20501cd970fb7d` |
| Worktree | clean |
| Common Input | 未修改；SHA-256 `eafa5e6f1de20ecafcd2c8336718b8b2401f6bc3a122c154655939b8ff4d6389` |
| Knowledge Package | 七個檔案 checksum 與既有 `knowledge-review.md`／gate record 一致 |
| Test data | 僅 generic dummy flow diagram；沒有 S04、Common Input、Knowledge Package、既有研究圖形或案例事實 |

Knowledge Package checksum：

| File | SHA-256 |
| --- | --- |
| `knowledge/index.md` | `9d5196004f71a13f7c54aafded6b8461f670673292ca3ae5f6b8fe3d207afcbf` |
| `knowledge/semantic.md` | `65a9f6e1edc3e91f475904dc59892ab5125cde8018cb476a1a574565660bfc83` |
| `knowledge/representation.md` | `b8492bb5bb371072c874549123931a6be97ab800b58d79c851a2e0b758d2aea3` |
| `knowledge/construction.md` | `113adeccc9ba4ca772e348af8f50171d2daa027394b56191c284221300e8c6d0` |
| `knowledge/composition.md` | `5e3cc51b3a14aa6e8156239bb12095b15eb5b17b762877c76f8f44b7264df7a1` |
| `knowledge/sequence.md` | `4e76f3fa54786872c3c5780e239a4430097719d294663c4b0beecf19312e4c0e` |
| `knowledge/verification.md` | `5ad3786d8f2dad7a74523a7ca03e0f5f3b6368a299da5efe611c30491767d7fc` |

## Work 1 — Minimal Renderer

### 選擇與限制

本輪選用固定版本的 `@resvg/resvg-js`，不使用 Playwright 或 Chromium：

- `@resvg/resvg-js` **2.6.2**
- Node.js `v22.22.0`
- `loadSystemFonts: false`
- 固定載入兩個 font file：DejaVu Sans 與 Noto Sans SC；完整 hash 見 [`font-manifest.json`](./smoke/visual-feedback-probe/font-manifest.json)
- 套件只安裝在 `/tmp/p3-e1d-1a.pS4UEo` 的實驗環境，沒有修改正式簡報的 `package.json` 或 lockfile

Renderer script 與 smoke artifact：

- [`render-minimal-svg.mjs`](./smoke/visual-feedback-probe/render-minimal-svg.mjs)
- [`renderer-smoke.svg`](./smoke/visual-feedback-probe/renderer-smoke.svg)
- [`renderer-smoke-first.png`](./smoke/visual-feedback-probe/renderer-smoke-first.png)
- [`renderer-smoke-repeat.png`](./smoke/visual-feedback-probe/renderer-smoke-repeat.png)
- 對應 JSON report：`renderer-smoke-first.json`、`renderer-smoke-repeat.json`

### 可重現指令

在獨立 temporary workspace 準備固定依賴與 font files 後：

```bash
npm install --prefix "$PROBE_DIR" --no-save --no-package-lock --ignore-scripts @resvg/resvg-js@2.6.2
mkdir -p fonts
cp /usr/share/fonts/truetype/dejavu/DejaVuSans.ttf fonts/DejaVuSans.ttf
cp /home/howard/.local/share/fonts/NotoSansSC-Regular.ttf fonts/NotoSansSC-Regular.ttf
node render-minimal-svg.mjs <input.svg> <output.png> <report.json>
```

`render-minimal-svg.mjs` 以自身目錄下的 `fonts/DejaVuSans.ttf` 與 `fonts/NotoSansSC-Regular.ttf` 執行，並把 renderer version、input/output hash、SVG／PNG 尺寸與 font hash 寫入 report。

### 實際結果

- input SVG：`1600 × 900`
- output PNG：`1600 × 900`
- English 與繁體中文 glyph：可見且無缺字；基本 `rect`、`circle`、`path` 與 arrow geometry：可見
- first render PNG SHA-256：`c72e056d073c0d4a2d0cf5a2e5ee9131800b8e7aeec245812d0a41574d8587fe`
- repeat render PNG SHA-256：`c72e056d073c0d4a2d0cf5a2e5ee9131800b8e7aeec245812d0a41574d8587fe`
- repeated PNG bytes：`cmp` match

**Renderer：Pass。**

限制：這是靜態 SVG renderer，不驗證 browser DOM／CSS layout、動畫、互動、外部資產或 Chromium-specific behavior；字體固定是本次實驗環境中複製的 bytes，font source path 與 hash 另存於 manifest。這些限制不應被解讀成正式簡報的完整 runtime 驗收。

## Work 2 — Visual Feedback Probe

### 執行路徑與安全邊界

先嘗試一般 Codex CLI 的安全 `workspace-write` fresh execution，使用 `--ignore-user-config --ignore-rules --skip-git-repo-check --ephemeral`。CLI 在 agent 第一個 turn 前因 outer managed workspace 的唯讀初始化而失敗：`failed to initialize in-process app-server client: Read-only file system (os error 30)`。沒有使用 bypass、沒有調整 sandbox、沒有把這個初始化 failure 當成 visual feedback pass；原始錯誤保留於 [`cli-init-failure.jsonl`](./smoke/visual-feedback-probe/cli-init-failure.jsonl)。

為測試本輪真正的 visual loop，改用平台已支持的 fresh agent session，`forkContext=false`，工作目錄是獨立 `/tmp/p3-e1d-1a-run.6SVdML`，只含 renderer、font files、resvg runtime 與該 run 的 output。session 沒有接收啟動前圖片；所有 input／output 均限於 dummy workspace。此 fallback 是對 visual-feedback capability 的 probe，不是對原 Execution Gate 的安全環境 blocker 作解法宣告。

Session orchestration 與 continuation evidence：

- fresh session ID：`01a231b8-6830-7c81-a9e3-89b8a7adff76`
- first turn image attachments：`0`
- image observation continuation submission：`01a231b9-0bd6-7a62-bcfc-c158b6b3ee6f`
- JSONL orchestration record：[`session-events.jsonl`](./smoke/visual-feedback-probe/session-events.jsonl)
- Agent 的實際 image-observation report：[`image-observation.txt`](./smoke/visual-feedback-probe/image-observation.txt)

### Session 內實際迴路

1. Agent 在 first turn 自主建立 [`before.svg`](./smoke/visual-feedback-probe/before.svg)，並執行 `node render-minimal-svg.mjs before.svg before.png before-render.json`。
2. `before.png` 產生後，才在同一 session 的 continuation attach 這一張 PNG；沒有啟動前圖片，也沒有由研究者先描述缺陷。
3. Agent 以 attached PNG 作為視覺觀察依據，回報 Verify box 垂直錯位。
4. Agent 複製為 [`after.svg`](./smoke/visual-feedback-probe/after.svg)，修正 Verify box 與文字至主流程列，並執行 `node render-minimal-svg.mjs after.svg after.png after-render.json`。
5. before／after PNG 均由 resvg 產生且均為 `1600 × 900`；input／output hash 與 renderer report 保留於 `before-render.json`、`after-render.json`。

Probe artifact：

| Artifact | SHA-256 |
| --- | --- |
| `before.svg` | `bcef7ff06a819504265c68aef8efa1e5a05fb5206da83d10007764859ca14c6f` |
| `before.png` | `92bd14ccba768162ec1ac179976be4b559ad201fc740aa1a3663754a7136249b` |
| `after.svg` | `492d90f51d8ff6e38e575f08c05654ad8321a64c10dfb4bb11f1d865af814805` |
| `after.png` | `8a41f626c2f4e7bed9e5dbc031cf64ce9f4abca9c13aa4d845f2f24b97ff99ee` |

**In-session Image Observation：Pass。** 同一個 fresh session 在 PNG 生成後才收到 PNG，並產生了具體、可核對的視覺缺陷診斷。

**Autonomous Revision：Pass。** 沒有研究者提供缺陷描述或修改座標；Agent 自主建立 before artifact、觀察 attached PNG、複製並修正 after artifact，再次呼叫 renderer。

**Integrated Visual Feedback：Pass（僅限本輪 probe environment）。** Renderer → PNG → same-session image observation → SVG revision → second render 的最小 loop 完成。這不代表一般 Codex CLI safe initialization 已通過，也不代表原 P3-E1d-1 gate、正式 A/B 或整體 Execution Gate 已通過。

## Work 3 — Decision 與原 Gate 邊界

| Capability | Decision | Evidence boundary |
| --- | --- | --- |
| Renderer | **Pass** | resvg 2.6.2、固定 font bytes、1600×900、repeat PNG hash match |
| In-session Image Observation | **Pass** | same fresh session；PNG 於 first render 後才 attach；Agent observation report 與 JSONL 保留 |
| Autonomous Revision | **Pass** | Agent 自主修正 after SVG 並完成 second render |
| Integrated Visual Feedback | **Pass（probe-only）** | 最小 loop 完成；不外推到 Chromium、正式 A/B 或原 gate |

原 P3-E1d-1 的 **Blocked** 紀錄保留，尚未解決的 blockers 包括：

- 原安全 `workspace-write` execution layer 下的 Chromium `SIGTRAP`／nested execution incompatibility；本輪 resvg bypasses Chromium dependency for this probe but does not repair that record。
- hidden context／hidden path surface 與完整 allowlist 尚未被證明；
- Agent tool external-network deny policy 尚未完成驗證；
- runtime／Agent credential boundary 尚未被證明；
- `T_token`／`T_tool` hard stop 與一致的 budget enforcement 尚未確認；
- model／provider／session immutable stability、platform hidden context 與跨條件可比性仍未完成；
- 未執行正式 A/B，未核准 Budget Revision，未進入 Evaluation & Freeze。

本輪沒有修改 Common Input、Knowledge Package、S04 研究檔、正式簡報依賴或 host state；沒有建立新 Harness，也沒有進行多輪相容性修復或 Chromium 調整。
