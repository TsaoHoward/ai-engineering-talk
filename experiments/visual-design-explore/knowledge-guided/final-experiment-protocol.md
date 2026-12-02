# P3-E1d — Final Exploratory Pilot Protocol

## 文件狀態

- **Milestone：** P3-E1d — Protocol Revision, Evaluation & Freeze Preparation
- **Preparation date：** 2026-12-02（Asia/Taipei）
- **Branch / baseline：** `experiment/visual-design-explore` / `64cbe7bb0b9762d028a38431a3b734d43509bbad`
- **Draft PR：** #21，`OPEN`／`DRAFT`
- **Decision status：** revised exploratory pilot **approved for P3-E2 A — Baseline only**；formal A/B causal comparison **not authorized**
- **Run status：** P3-E2 A — Baseline authorized；B — Knowledge-guided、匿名 review、A/B comparison 與 E4 均未授權

本文件整理最小可執行的 A/B exploratory pilot。此次核准只接受修訂後 protocol 作為 exploratory pilot 的執行依據，不解除 [`execution-gate.md`](./execution-gate.md) 的原 **Blocked** 判定，也不把 [`visual-feedback-probe.md`](./visual-feedback-probe.md) 的 probe-only Pass 外推成正式 gate Pass。核准紀錄見 [`freeze-approval-record.md`](./freeze-approval-record.md)。

## 1. Research question and conclusion limits

### 1.1 Revised exploratory question

在相同 Common Input、model request、可見工具、renderer、network policy、fresh session／workspace 邊界與 30 分鐘 wall-clock 上限下，A Baseline（不提供本研究 Knowledge Package）與 B Knowledge-guided（額外提供該 package）是否能各自產生可驗證的初始與最終 SVG／PNG，並可觀察到哪些描述性的：

1. initial artifact quality 差異；
2. final artifact quality 差異；
3. revision behavior 差異；
4. raw execution cost 差異。

本輪也只把 probe 已證明的窄命題保留為執行能力前提：同一 fresh session 是否能在外部機械附加自己產生的 PNG 後，自主觀察、診斷、選擇修改或保留，並產出 final artifact。

### 1.2 Conclusion limits

即使兩組均完成，本輪仍不能回答：

- Knowledge Package 是否「有效」、造成品質改善或造成成本改善；
- 任一條件是否普遍優於另一條件；
- 觀眾是否理解、閱讀速度、記憶、投影可讀性或跨案例泛化；
- 在固定 token／tool budget 內的效率比較；本版只將 token、tool call 與 renderer call 作 raw observational metrics，不宣稱 live hard stop；
- agent 的 hidden reasoning、預訓練知識或平台未公開 context 是否相同。

結果文字只能使用「本輪觀察到」「artifact／log 顯示」等限定語。不得以方法名稱數量、文件數量、物件數量或畫面較簡潔直接作為品質分數。

## 2. Conditions and controlled difference

| Condition | Supplied input | Explicit exclusion |
| --- | --- | --- |
| **A — Baseline** | Common Input、共同 initial／feedback prompt、共同 renderer／font files、共同工具與設定 | Knowledge Package、research plan、researcher review、S04 既有研究檔、既有圖形、其他 run、git history |
| **B — Knowledge-guided** | A 的全部內容，加上 final freeze 時記錄的七檔 Knowledge Package | Common Input 以外的 S04 答案、既有圖形／截圖、研究者 review、其他 run、git history |

唯一預期的 treatment difference 是 B 可讀取 Knowledge Package。Package 不強制方法、順序、文件格式或 Workflow；A／B 都可自主決定如何設計、是否修正，以及如何保留必要關係。

若無法證明完整資訊隔離，這一輪只能標記為 exploratory pilot，不能作為嚴格的 A/B causal comparison。若發現跨組污染、未授權資料存取或 credential exposure，立即停止該 run，保留證據並回報；不得以人工清理後繼續比較。

## 3. Conditions changed from E0

| E0 definition | This candidate revision | Consequence / limitation |
| --- | --- | --- |
| `T_token`、`T_wall`、`T_tool` 向量待 E1 凍結，曾保留 token／tool hard budget 候選 | 每組同一 **30 分鐘 wall-clock 上限**；token、tool call、renderer call 全部事後量測，不宣稱 hard stop | 不能回答固定 token／tool 預算內的效率問題；raw cost 與 timeout／failure 一起報告 |
| Renderer／visual feedback path 尚未固定，E1c 仍有 Chromium／nested execution gap | 固定採用 probe 已成功的 `@resvg/resvg-js@2.6.2` 路徑與已核對 font bytes；不依賴 Chromium／browser DOM geometry | 只支持 resvg 可執行的靜態檔案與像素檢查；不支持 browser DOM／CSS geometry validation |
| E0 定義共同執行條件，但未固定 feedback turn | 每組明確兩個 agent turn：Turn 1 initial；外部機械附加該組自己的 PNG；Turn 2 autonomous inspect／diagnose／revise-or-retain／final | revision behavior 可觀察，但不能推測 hidden reasoning |
| E0 允許在預算內重工，renderer／retry policy 尚待定 | 不要求修改；禁止自動重跑；任何 rerun 都是新 run、需事前核准且不納入原 A/B | 避免研究者用重跑選擇結果；技術 failure 保留 partial artifact |
| E0 要求完整隔離，但 E1c／E1d-1 尚未證明 hidden path、network、credential boundary | 採 probe 已成功的平台 execution mechanism 作優先路徑；完整控制面列為 researcher approval gate | 若控制證據不足，定位降為 exploratory pilot；已知污染／credential exposure 則 Blocked and stop |

以上是待研究者核准的 protocol revision，不是本輪自行批准的 E0 replacement。

## 4. Frozen candidate inputs

### 4.1 Common Input and Knowledge Package

- Common Input：[`common-input.md`](./common-input.md)，final candidate checksum 在 [`run-manifest.md`](./run-manifest.md) 記錄。
- B package：`knowledge/index.md`、`semantic.md`、`representation.md`、`construction.md`、`composition.md`、`sequence.md`、`verification.md`；final checksums 在 [`run-manifest.md`](./run-manifest.md) 記錄。
- `common-input-review.md`、`knowledge-review.md`、research plan、experiment plan、S04 study files、既有 SVG／PNG 與其他 run output 不屬於 A／B agent input。
- Index cleanup 只移除指向 researcher-only review 的連結；不改寫方法知識。E1b historical manifest 與 E1d current manifest 的差異須明確保存。

### 4.2 Prompts

兩組使用完全相同的 prompt bytes：

- [`initial-prompt.md`](./initial-prompt.md)
- [`feedback-prompt.md`](./feedback-prompt.md)

Prompt 只要求遵守 input allowlist、使用共同 renderer、產出指定檔名與自主完成兩個 turn；不提供缺陷描述、評分、修正座標、既有 S04 圖形或研究者答案。

## 5. Minimal execution procedure

優先沿用 Visual Feedback Probe 的成功平台路徑：fresh session、獨立 workspace、Turn 1 產生 SVG／PNG，execution layer 在 PNG 產生後才附加同一組 PNG，再 continuation 進入 Turn 2。Probe 的 Pass 僅證明 dummy-only resvg loop，不替代正式 A/B 的隔離與 authorization gate。

### 5.1 Prepare isolated workspaces

每組使用新的 run ID 與新的 workspace。allowlist 至少如下：

| Path / item | A | B |
| --- | --- | --- |
| `input/common-input.md` | read | read |
| `input/knowledge/*.md` | absent | read；僅七個 manifest files |
| fixed renderer script and fonts | read／execute | read／execute |
| `output/` | read/write | read/write |
| repository、`.git`、researcher review、S04 studies、其他 run、host session DB、host skills、credential files | absent | absent |

Preparation step 先複製 allowlist，再記錄起始 tree、path probe、file permissions、Common Input／package checksum。若不能取得 A／B 這個差異以外的相同可見工具、model request、設定與 renderer，停止並標記 Unverified 或 Blocked。

### 5.2 Turn 1 — autonomous initial artifact

1. 啟動 fresh session，使用共同 initial prompt。
2. Agent 只能使用其 allowlist、Common Input（B 可另讀 package）與共同 renderer；不得以網路或外部資料補充設計知識。
3. Agent 自主設計並留下 `output/initial.svg`。
4. Agent 使用固定 renderer 產生 `output/initial.png` 與 render report。
5. Agent 結束 Turn 1；研究者只封存 transcript、tool／usage events、檔案 tree、hash 與時間，不提供內容提示。

若 Turn 1 沒有可解析 SVG 與對應 PNG，停止該 run；不得由研究者補圖或直接進入 Turn 2。

### 5.3 External feedback — mechanical attachment only

由 execution layer 機械式把該 Agent 自己的 `initial.png` 附加到同一 fresh session 的 continuation。附加動作不得加入：

- 缺陷描述或指出哪個物件有問題；
- 評分、品質方向、修正建議或座標；
- 另一組產物、既有 S04 圖形、researcher-only review 或其他研究資料。

若 PNG 未成功生成，不能用文字描述代替 visual feedback；該 run 保留為 failure／invalid。

### 5.4 Turn 2 — autonomous revision or retention

1. 使用完全相同的 feedback prompt。
2. Agent 觀察附加 PNG 與自己可讀取的初始檔案，自主診斷、決定修正或合理保留原設計。
3. Agent 留下 `output/final.svg` 與由該 SVG freshly rendered 的 `output/final.png`。
4. Agent 在 final summary 明確記錄 retain／revise decision 及可觀察的理由；不要求提供 hidden chain-of-thought。

「不修改」是合法 outcome，但 final artifact 仍須有明確 final SVG／PNG 與 checksum。所有 initial／final 版本、render report 與 tool／time／usage evidence 都封存。

### 5.5 Stop conditions

以同一規則套用 A／B：

- 30 分鐘由第一個 agent action 起算；本平台未提供 controller 可宣稱的 OS hard timeout，execution layer 只能觀察 elapsed time 並 request agent closure，保存當時狀態並如實記錄停止能力。
- Turn 1 failure、renderer failure、allowlist violation、未授權 network／file access、credential exposure、provider/session failure 或人工設計介入時停止。
- Agent 在 Turn 2 完成 final SVG／PNG 後停止；不因「應該再改善」而追加 turn。
- 不自動重跑、不自動換 model、不自動換 renderer、不自動補檔。
- token、tool call、renderer call 到達任何觀察門檻時只記錄，不當成 live hard stop；除非研究者另行批准可強制 guard，否則不得宣稱已實施。

## 6. Run order and deviation handling

- 預先登記 run order 為 **A → B**，中間不插入人工設計 review 或提示；兩個 run 都使用同一 protocol revision、prompt bytes、renderer、font bytes 與設定。
- 每個 run 以獨立 fresh session／workspace／run ID 啟動，不使用 `resume`／`fork` 既有研究 session。
- A 或 B 若發生 technical failure，保留該 failure，不交換順序、不以成功結果替代；是否另外做 rerun 必須由研究者事前核准，使用新 run ID，且不併入原始 A/B comparison。
- 任何未預註冊的 prompt 改動、人工修改檔案、allowlist 外讀取、外部資料調用、renderer／font／model 變更或 timeout 行為都記入 deviation log。影響條件可比性時，該 run 標記 invalid，停止 comparative claim。
- 若研究者無法事後證明完整資訊隔離，報告只能保留為 exploratory pilot observation；若證據顯示跨組污染或 credential exposure，整輪 formal comparison **Blocked**。

## 7. Controls, observations and Unverified

| Category | Items | Required treatment |
| --- | --- | --- |
| **強制控制** | Common Input／package allowlist、prompt bytes、fresh session、獨立 workspace、model request、reasoning／service setting、renderer／font version、30-min timeout、Turn 1／feedback／Turn 2 order、no human design intervention、no automatic rerun | Pre-run snapshot and post-run audit；不能證明者不標為 Pass |
| **可觀察條件** | session／run ID、timestamps、tool events、model response／usage、讀寫 path、file tree、SVG／PNG／report hash、renderer calls、failure／retry、retain／revise decision、人工介入與 deviation | 保存 raw JSONL／reports；不以缺少事件推斷未發生 hidden action |
| **Unverified** | model internal state、platform system／hidden context、完整 credential boundary（若未由 namespace evidence 證明）、Agent tool network deny（若僅證明 model service 可連）、sampling randomness／seed、觀眾理解、browser DOM geometry、跨案例效益 | 在 run manifest／final report 明示；不得改寫成控制成立 |

## 8. Renderer and artifact boundary

候選 renderer 固定為 probe 已成功的：

- `@resvg/resvg-js@2.6.2`；
- Node.js `v22.22.0`（實際 run 需重新 snapshot）；
- `loadSystemFonts: false`；
- `DejaVuSans.ttf` SHA-256 `ae7b7855e115a5966d8b1b3f80f254ccc117ec86f9965e202ee2940453837280`；
- `NotoSansSC-Regular.ttf` SHA-256 `450625c8d46ab3df97b7904ded955ec2746d17ec76740cb1e91d1ba63a0f89af`；
- input SVG 與 output PNG 都應為 `1600 × 900`。

Resvg 可支持的檢查限於 SVG／PNG bytes、解析／render status、尺寸、hash、fresh render repeatability 與 renderer report。不得宣稱 resvg 提供 browser DOM geometry、CSS layout、overflow box、可用視窗中的文字 bounding box 或 audience readability validation。

## 9. Freeze decision

本輪的 freeze status：

- **Exploratory pilot protocol：Approved** — 僅核准 P3-E2 A — Baseline；接受核准紀錄列明的 exploratory limitations。
- **Formal A/B run authorization：Blocked** — 原 E1d-1 Gate 的 Blocked 仍有效；本次不是宣稱原 Gate 已通過。
- **Evaluation procedure：Deferred** — 既有 0–3 rubric 保留供 E4；本輪不執行匿名 reviewer、品質評分或 A/B 比較。
- **B — Knowledge-guided：Not authorized** — 本 milestone 只執行 A。

本文件不把 exploratory approval 改寫成 formal A/B Ready；P3-E2 A 的執行範圍、停止能力與限制以 [`freeze-approval-record.md`](./freeze-approval-record.md) 為準。

## P3-E3 execution addendum — 2026-12-02

The current P3-E3 instruction authorized one B — Knowledge-guided execution under the E2-approved exploratory protocol and limitations. This is an execution addendum, not a protocol rewrite or formal A/B gate release. The run stopped before mechanical feedback because the fresh Designer reported Turn 1 artifacts under the existing A archive path. The failure and preserved evidence are recorded in [`runs/p3-e3-b/`](./runs/p3-e3-b/); no final B artifact, comparison, score, or E4 activity is claimed.
