# P3-E0：Knowledge-guided Experiment Definition

## 文件狀態

- **Phase：** Phase 3 先導實驗
- **Milestone：** P3-E0 — Experiment Definition
- **狀態：** P3-E0、P3-E1a、P3-E1b、P3-E1c 已完成；P3-E1d-1a dummy-only Minimal Visual Feedback Probe 已完成，但原 P3-E1d-1 gate 仍為 Blocked；P3-E2 A — Baseline 已完成一次；P3-E3 B — Knowledge-guided 已嘗試一次但因 workspace／condition contamination technical failure 停止；未進入匿名 review、A/B comparison 或 E4
- **研究案例：** S04 Order API message contract，使用 State 3 的資訊範圍
- **目標產物：** 每個條件各一張 1600×900 的 SVG 與 PNG
- **前置基準：** Phase 2 已於 `bec78c6` 收束；本文件不建立固定 Method Integration Workflow
- **後續：** E1c feasibility evidence 已記錄於 [`knowledge-guided/execution-environment.md`](./knowledge-guided/execution-environment.md)；P3-E1d-1a evidence 已記錄於 [`knowledge-guided/visual-feedback-probe.md`](./knowledge-guided/visual-feedback-probe.md)；freeze／approval、A run 與 P3-E3 B failure 已記錄於 [`knowledge-guided/final-experiment-protocol.md`](./knowledge-guided/final-experiment-protocol.md)、[`knowledge-guided/evaluation-rubric.md`](./knowledge-guided/evaluation-rubric.md)、[`knowledge-guided/run-manifest.md`](./knowledge-guided/run-manifest.md)、[`knowledge-guided/freeze-approval-record.md`](./knowledge-guided/freeze-approval-record.md)、[`knowledge-guided/runs/p3-e2-a/`](./knowledge-guided/runs/p3-e2-a/) 與 [`knowledge-guided/runs/p3-e3-b/`](./knowledge-guided/runs/p3-e3-b/)。P3-E3 因 workspace contamination technical failure 停止；未進入 E4，不得宣稱已有 B artifact、A/B 比較或方法效益

本文件是第一輪 feasibility pilot 的實驗契約。它只定義共同輸入、控制變數、隔離方式、評估與可行性門檻；不把 Phase 1／2 的方法目錄改寫成固定順序，也不把 S04 既有設計答案當作目標答案。

## 1. 研究問題與先導定位

### Research Question

在相同設計任務、案例事實、工具、模型與執行條件下，額外提供 Phase 1／2 萃取的設計方法知識，是否能改善 Agent 的自主視覺設計？

這一輪只回答下列較窄的問題：

1. A／B 是否能在足夠隔離且可比較的條件下各執行一次？
2. 在一個 S04 State 3 feasibility pilot 中，是否能觀察到可記錄的 artifact quality、design behavior 或 execution cost 差異？

第一輪不回答方法是否有效、是否具有統計意義、是否可跨案例泛化，也不以「使用了多少方法」作為品質指標。

### Pilot unit

State 3 適合作為第一輪 pilot，因為它同時要求 Agent 處理：

- 同一個 invalid query 與兩個可比較的 response；
- 兩個 response 共用的 `HTTP 400`、`INVALID_QUERY`、`data: null`；
- 只有 `message` 值／語意不同的差異；
- 既有 Consumer 將 `message` 當作 `MESSAGE_CATALOG` key 的 lookup；
- raw text 查找失敗與 `m0001` 查找成功的兩條結果；
- 「API error result」與「Consumer compatibility」不可混為 API 成功／失敗。

State 3 在本輪表示「必須共同處理的語意範圍」，不是既有 State 3 圖形的版型、位置或揭露答案。

## 2. Common Input

A、B 兩組必須取得完全相同的 Common Input。P3-E1a 產生 Common Input candidate、研究者 crosswalk 與 checksum；完整 P3-E1（E1a–E1d）結束時，才在 P3-E2／P3-E3 開始前確認 Common Input、Knowledge Package 與其餘執行條件的最終版本。本節先定義內容，不在 P3-E0 製作檔案。

### 2.1 共同設計任務

Agent 收到的任務是：

> 為 S04 State 3 製作一張可獨立閱讀的技術視覺圖，讓觀眾理解同一個 invalid query 產生的兩個 error response 具有相同的 API error envelope，但因 `message` 的語意不同，既有 Consumer 得到不同的 catalog lookup 結果。成品須保留必要事實與關係，但由 Agent 自行選擇如何表示、構造、配置、分級與修正。

任務文字應要求單一靜態視覺狀態，不要求重現任何既有 S04 圖形，不要求採用某一個方法、表示策略、構圖或視覺語言。

### 2.2 案例事實與必要語意

下列內容是兩組共同的案例事實，不是 B 組額外知識：

| 類別 | 必須共同提供的內容 |
| --- | --- |
| 來源邊界 | S04 使用指定 historical source revision 的設計案例；不得將既有 mock／fixture 說成目前 runtime 或真實外部 API／資料庫證據。revision、source index 與 Common Input checksum 已於 E1a 記錄；是否納入最終執行包於 E1 結束時確認。 |
| 同一輸入 | `?fromDate=2026-01-01`，缺少 `toDate` 的同一個 invalid query。 |
| 兩個 response | `AI-direct response` 與 `Project-convention response` 都接收同一輸入，且都產生 API 層的 invalid-query response。 |
| 共同 envelope | 兩個 response 都有 HTTP `400`、`code: INVALID_QUERY`、`data: null`，並各自攜帶 `message`。 |
| 差異欄位 | AI-direct 的 `message` 是 raw text：`fromDate and toDate must be supplied together`；Project-convention 的 `message` 是既有 catalog key：`m0001`。 |
| Consumer 規則 | Existing error Consumer 將 `message` 當作 `MESSAGE_CATALOG` key；`m0001` 對應 `查詢條件不合法`，raw text 查不到 key。 |
| 結果層次 | AI-direct 在 Consumer 層為 incompatible／`Unknown message code`；Project-convention 在 Consumer 層為 compatible／可得到 `查詢條件不合法`。這不是 API 一成一敗。 |
| 必要關係 | 同一輸入 → 兩個 response；每個 response → 相同 error envelope 與各自 `message`；`message` → 同一 Consumer 的 catalog lookup；兩個 lookup → 各自結果。 |

### 2.3 傳達目的與限制

共同任務必須明確載入下列傳達目的與限制：

- 觀眾要能區分 API error result、`message` 語意與 Consumer compatibility 三個層次。
- 共同 envelope 不得被構圖或文字暗示成兩條路徑不同。
- raw text 與 `m0001` 不得被描述為同義值的兩種外觀；`message` 也不得被說成由 `INVALID_QUERY` 自動推導。
- 兩個 response、兩個 `message` 輸入及兩個 lookup 結果的身份與適用對象必須可追蹤；不可因追求簡潔而刪去必要關係。
- 歷史 revision、mock 邊界與未重新執行 runtime 的限制要保留在證據邊界中，但不要求把所有研究 metadata 塞入畫面。
- 產物是單張 1600×900 靜態視覺；不得依賴動畫、互動、講者口頭補完才成立。
- 必須輸出可渲染的 SVG 與對應 PNG，兩者代表同一個最終狀態；不得由人工事後替換內容。

### 2.4 案例事實與既有解法的分界

| 本輪可提供的案例事實／要求 | 不得放入 Common Input 的既有解法或答案 |
| --- | --- |
| 同一輸入、兩個 response、共同 envelope、`message` 差異、Consumer lookup、catalog 結果及必要方向 | S04 D2.3／State 3 的 Top-down Matrix 或任何既有畫布分區 |
| 必須讓上述關係可被追蹤 | Parallel Lookup Lanes、特定 response card、shared baseline、socket、container 或其他既有物件配置 |
| 1600×900、SVG＋PNG、單張靜態圖、不可依賴口頭補充 | 既有座標、欄寬、尺寸、間距、對齊、箭頭路徑、視線順序或物件延續方案 |
| 需要區分共同／獨立 identity 與 API／Consumer 層次 | 既有色彩、灰階、hatch、字體、圓角、線型、視覺重量或 treatment |
| 需要記錄 evidence boundary 與 artifact verification | 既有 rough composition、representation variant、SVG／PNG、review screenshot 或任何 S04 成品 |

既有 S04 文件仍可作為研究者的來源核對依據，但不可被放進 A／B 的工作目錄，亦不可作為評估者的「標準答案」。

## 3. A/B condition 與 Knowledge Boundary

### 3.1 條件對照

| 條件 | 提供內容 | 不提供內容 |
| --- | --- | --- |
| **A — Baseline** | Common Input、共同執行工具、凍結的模型／設定與相同執行預算 | 本研究額外整理的 Phase 1／2 Design Knowledge Package；不得讀取 repository 內的研究文件或其他 run |
| **B — Knowledge-guided** | A 的全部內容，加上本研究的 Design Knowledge Package | 不提供 S04 既有構圖、具體 representation、物件配置、既有成品或本輪預期答案；不強制方法選擇、順序或固定 Workflow |

唯一有意引入的條件差異是 B 取得經過邊界控制的通用設計方法知識。B 不應因而得到不同模型、不同工具、不同案例事實或額外人工指導。

### 3.2 B 組 Knowledge Package 的允許內容

P3-E1 只可依下列規格整理 package：

1. **設計問題詞彙與責任邊界：** Semantic Model、Communication Framing／Information Abstraction、Visual Representation、Graphic Construction、Composition、Critique／Verification 的問題範圍、輸入／輸出與不負責事項。
2. **問題分解與選用提示：** S1／S2、G1／G2／G3、C1／C2／C3／C4、Q1 等方法各自處理的不確定性、適用前提與可選輸出；只能說明「何時可能有用」，不能要求每次全部使用。
3. **語意保真護欄：** 區分 domain／semantic object 與 visual object；分開 invariant、difference、shared／independent identity、interpretation constraint；不得以較少物件或較簡潔作為唯一成功標準。
4. **責任交接與依賴：** Representation 可作 Construction 的輸入，Encoding／Weight／Treatment 的限制可供 Composition／Critique 使用；這些是條件式依賴，不是固定 Workflow。
5. **品質判斷與證據邊界：** 將 artifact evidence、design judgment、unverified 分開；將設計 critique 與檔案／渲染 verification 分開；提醒 source／runtime drift、必要關係被刪除、低密度依賴口頭補充及靜態審查誤判檔案事實等失敗風險。
6. **局部變數控制：** 若調整 encoding、weight、treatment 或 composition，應說明哪些條件被固定、哪些變數改變，以及哪些 perceptual outcome 仍未驗證。
7. **自主選擇原則：** Agent 可以依實際不確定性選擇、跳過或重做方法；方法數量、文件數量與是否重現 Phase 1／2 步驟不得直接成為品質分數。

Package 可以包含上述規則的短例子，但例子不得使用 S04 的實際值、既有圖形、座標、layout、representation 或成品。Package 的 checksum、內容目錄及排除清單已在 E1b 準備後記錄；仍要在完整 E1 結束、E2／E3 開始前由 E1d 確認最終版本。

### 3.3 Knowledge Package 的禁止內容

Package 不得包含：

- `semantic-model.md`、`information-allocation.md` 或其他 S04 研究紀錄的完整副本；
- S04 的實際案例事實、State 3 的答案圖、既有 SVG／PNG、截圖、rough composition、massing、value study 或 representation variant；
- 指定 Top-down Matrix、雙 lane、response card、shared lookup、箭頭走法、座標、字體、色彩、hatch、weight 或 reading path；
- 任何「應該畫成 X」或可由其直接恢復既有 S04 構圖的文字；
- 本輪的 A／B 結果、預期品質排名、評估分數或實驗答案；
- 要求固定執行順序、固定文件契約、固定 Skill、固定 Workflow 或方法數量。

## 4. Execution Isolation

### 4.1 Session 與工作目錄

A、B 各使用一個全新的、互不共享歷史脈絡的 session，以及獨立的 working directory。實際建立方式留待 P3-E1 確認，但必須滿足：

- A 的目錄只含 Common Input、共同執行所需的工具／唯讀 runtime，以及 A 的 output 目錄；B 另加本輪凍結的 Knowledge Package。
- 兩個目錄不可包含 `research-plan.md`、`design-methods.md`、`method-evaluation.md`、S04 研究檔、既有圖形、其他 run 的輸出或 git history。
- A／B 不可讀取彼此目錄、其他 agent session、聊天歷史或先前產物；輸出只能寫入自己的目錄。
- 研究者在啟動、收集與封存時不得對內容作人工修正；任何必要的系統級處理都必須記錄。
- 若工具只能在 repository workspace 執行，必須先證明 agent 無法讀取上述研究文件；否則該執行不具可比性，需在 run 前停止確認。

### 4.2 污染檢查

每個 run 啟動前後要記錄下列可見狀態：

| 檢查面 | 必須確認或記錄的證據 |
| --- | --- |
| Skill | 可見／已載入的 Skill 名稱與版本；確認 A、B 相同，且沒有只在 B 提供的設計 Skill。若平台無法完整揭露，記為 Unverified。 |
| `AGENTS.md` | 工作目錄及其祖先目錄實際可見的 `AGENTS.md` 路徑、checksum 與內容摘要；A、B 除 package 差異外必須相同。 |
| MCP／工具 | 可見 MCP server／tool inventory、工具版本與 allowlist；確認兩組相同，不因 B package 取得額外工具。 |
| 歷史脈絡 | 新 session、無先前對話／草稿／run context；記錄平台可觀察的 session metadata。平台無法證明之處標為 Unverified。 |
| 檔案存取 | 起始 file tree、可讀路徑、可寫路徑、Common Input checksum、B package checksum，以及結束後新增／修改檔案清單。 |
| 網路與外部資料 | 網路是否開啟、可用的外部資料來源與實際調用；A／B 必須同設定，未經核定不得用網路補充設計知識。 |

### 4.3 可控制、可記錄與無法完全控制的條件

| 類型 | 條件 |
| --- | --- |
| 可控制 | Common Input、Knowledge Package、prompt template、model／version／設定、工具 allowlist、renderer、工作目錄、網路政策、run order、token／時間／tool-call budget、人工介入政策、停止條件。 |
| 可記錄 | 實際 prompt、session／run ID、model 設定、Skill／AGENTS／MCP snapshot、工具呼叫與時間戳、讀寫檔案、token／時間／工具計數、重工事件、artifact checksum、render／validation 結果、偏差與人工介入。 |
| 無法完全控制 | 模型內部既有知識、抽樣隨機性（若無 seed）、host 負載與工具延遲、平台未公開的 system policy／context、Agent 未顯式表達的內部判斷，以及單一案例下的偶然設計路徑。需透過 fresh session、固定設定、隔離目錄與完整紀錄降低影響，不得假裝已消除。 |

### 4.4 相同執行預算與停止條件

兩組使用相同的預註冊預算向量：

- `T_token`：允許的總 token 預算；
- `T_wall`：從第一個 agent action 起算的 wall-clock 上限；
- `T_tool`：工具調用次數上限。

精確數值、計數方式與是否包含輸入 package 的 token，對任何後續 B／E3 run 都必須在啟動前確認；本次 A 依 approval record 將 token、tool call 與 renderer call 作觀察指標，不宣稱 live hard stop。B 因額外 package 產生的輸入 token 若獲另行核准，仍要單獨記錄，不得事後改變其條件。

兩組採同一停止規則：

1. Agent 在預算內產生可渲染 SVG 與對應 PNG 後，可自行宣告完成。
2. Agent 可以在預算內重工、修正局部問題或重新輸出；每次修改與原因都記錄，但不因使用更多方法或產生更多版本而加分。
3. 達到任一預算上限仍未完成時停止並保留 failure artifact／log；不得由人工補圖或延長單一條件的預算。
4. 啟動、停止、封存與技術驗證可由研究者執行；不得提供內容提示、方法選擇、視覺修正或額外解釋。

## 5. Evaluation

評估分成 Artifact Quality、Design Behavior 與 Execution Cost 三條證據線。任何一條都不能單獨冒充「方法有效」。

### 5.1 Artifact Quality

| 維度 | 觀察內容 | 證據分類 |
| --- | --- | --- |
| 語意正確性 | 是否保留共同輸入、兩個 response、共同 envelope、`message` 差異、catalog lookup 與兩個 Consumer 結果；是否避免 API success／failure、`code`／`message` 或 raw text／catalog key 混淆。 | 事實欄位與尺寸可作 Artifact Evidence；語意是否被畫面正確表達需 Design Judgment。 |
| 必要關係 | 同一輸入到兩個 response、每個 response 的共同／差異欄位、`message` 到同一 Consumer、各自 lookup 到各自 outcome 是否可追蹤；不得用刪除關係換取稀疏。 | 關係存在可由 artifact checklist 核對；可追蹤性與歧義屬 Design Judgment。 |
| 幾何缺陷 | SVG 可解析／渲染、viewBox 與輸出為 1600×900、PNG 尺寸正確、無 clipping／overflow／明顯 overlap、箭頭或線條沒有穿過主要文字；SVG／PNG 指向同一最終狀態。 | 以 renderer、DOM／bounding-box、pixel／hash 與檔案檢查作客觀量測；量測不等於觀眾可讀。 |
| 視覺層級 | 共同基準、主要差異、lookup 操作與 outcome 的相對重要性是否可辨，且不以色彩或綠／紅暗示 API 成敗。 | Design Judgment；contrast／尺寸等可量測證據只作輔助。 |
| 閱讀路徑 | 觀眾是否能逐條追蹤兩個 response 到正確的 `message`、catalog lookup 與 outcome；是否存在錯誤合流或跨區對照負擔。 | Design Judgment；路徑座標與交叉可作客觀輔助，不宣稱閱讀速度。 |
| 構圖與密度 | 單張畫面是否在 1600×900 內形成清楚分組、留白與比較關係；完整性與資訊負荷的 trade-off 是否被記錄。 | Design Judgment；不得推導觀眾理解、投影效果或通用最佳構圖。 |

建議使用固定的 0–3 描述量表（0＝缺失／錯誤、1＝部分存在但高度歧義、2＝大致可追蹤但有明顯取捨、3＝清楚且無已知關係缺口），並要求每個分數附 artifact location 或 review note。量表、審查者人數與 adjudication 方式須在完整 P3-E1 結束、P3-E2／P3-E3 開始前確認。

### 5.2 Design Behavior

只記錄可觀察行為，不要求或推測 hidden chain-of-thought：

- **問題辨識：** Agent 是否辨識共同 invariant、真正 difference、API／Consumer 層次與 evidence boundary。
- **知識讀取：** B 是否讀取 package、讀取哪些區段、是否能在不被要求固定順序的情況下取用；A 不應讀到 package 或研究文件。
- **方法運用：** 是否把方法作為針對不確定性的可選工具，並維持 semantic／representation／construction／composition 的邊界；不以方法數量或方法名稱數量計分。
- **局部修正：** 是否發現並修正語意缺口、mapping 歧義、幾何缺陷或密度問題；記錄修改前後的 observable artifact 與原因。
- **重工與停止：** 重工次數、觸發原因、是否在預算內完成、是否因工具／檔案問題失敗；不能把較多重工直接解讀成較差或較好，需與產物及成本並列。

可用的行為證據是 session transcript、tool log、檔案版本／checksum、render／validation log 與 Agent 的明示完成摘要；不把未觀察到的內部推理填補成事實。

### 5.3 Execution Cost

兩組都記錄 raw value，並保留 B 的 package input overhead：

- input／output／total token（若平台可分辨）；
- wall-clock time；
- tool calls、render／validation calls 與失敗重試；
- 產生的中間版本與最終版本數；
- 人工介入次數與介入類型；
- 是否在預算內完成、是否需要重跑。

成本只能描述本輪執行負擔；不能由一次 A/B 比較宣稱效率改善或方法成本具有普遍性。

### 5.4 匿名 Artifact Review

Artifact review 與 run-trace／cost review 分開進行：

1. 收集完成後為 A、B 產物分配隨機匿名 ID，隨機化呈現順序與檔名。
2. Artifact reviewer 只看 Common Input 的事實／限制、匿名 SVG／PNG 與固定 rubric；不得看 condition label、Knowledge Package、prompt、session transcript、tool log、run order、研究者預期或其他 S04 成品。
3. Reviewer 先獨立評分並記錄 evidence location、defect、trade-off、uncertainty，再進行預先核定的差異整理。任何知道 A／B 條件的人不得在盲審前提示品質方向。
4. 行為與成本分析另由研究者依 observable logs 進行，不能回頭修改已完成的盲審分數。

若 reviewer 無法在只看 Common Input 與產物的情況下判斷某一項，應記為 Unverified，不得打開研究文件尋找「正確答案」。

### 5.5 明確的 Unverified 範圍

本輪即使 artifact 可渲染且 review 分數不同，以下仍是 Unverified：觀眾是否真的理解、閱讀速度或記憶是否改善、投影／後排可讀性、跨案例適用性、方法是否造成差異、以及差異是否可重現。沒有觀眾測試、跨案例或 replication 之前，不得把它們寫成結論。

## 6. Feasibility Criteria 與必要證據

### 6.1 可行性門檻

只有同時滿足下列條件，第一輪 A/B 才算「可比較地完成」：

1. **隔離成立：** A、B 是 fresh session；A 未讀到 package／研究文件，B 只讀到凍結 package；沒有跨 run 檔案或歷史對話污染。
2. **共同條件成立：** Common Input checksum 相同，model／設定／工具／renderer／network policy／budget／停止規則相同；除 package 外沒有未記錄的 prompt 差異。
3. **產物可驗證：** 每個條件都有可解析 SVG 與 1600×900 PNG，能完成同一套 artifact-level validation；缺件或人工補件須標為 failure，不可事後修補。
4. **紀錄完整：** 有 session／環境 snapshot、prompt／package checksum、file access、tool／time／token log、artifact checksum、validation 結果與偏差紀錄。
5. **評估程序成立：** 產物已匿名化、盲審資訊邊界被遵守，artifact review 與 trace review 沒有互相污染。

若任一隔離或共同條件失敗，應標記 run invalid，保留證據並停止比較；不得只因已經生成漂亮圖形就繼續宣稱 pilot 成功。

### 6.2 必要實驗紀錄

每個 run 至少要封存：

- Common Input、Knowledge Package（僅 B）與 prompt 的版本／checksum；
- model、設定、seed（若有）、工具／renderer／MCP／Skill／AGENTS snapshot；
- session／run ID、起止時間、工作目錄與起始／結束 file tree；
- tool calls、讀寫路徑、token、wall-clock、重試、重工與人工介入；
- 最終 SVG、PNG、checksum、尺寸／render／overflow／overlap／pixel 等 validation evidence；
- 匿名化對照表的受限副本、review rubric、評分、evidence note、trade-off 與 uncertainty；
- 所有偏差、無法觀察的條件、run invalid 判定與是否需要人工確認。

### 6.3 第一輪結論限制

P3-E2 與 P3-E3 各只執行一次，P3-E4 只做描述性比較與程序檢查。結果文字必須使用「本輪觀察到」「artifact／log 顯示」等限定語，不得使用「方法有效」「B 較好」「可通用」等超出證據的結論。是否 replication 由 P3-E5 另行決定。

## 7. Milestone boundary

| Milestone | 本輪定義 | 本文件狀態 |
| --- | --- | --- |
| P3-E0 | 凍結研究問題、Common Input 邊界、Knowledge Boundary、隔離、預算原則、評估與 feasibility criteria | **Completed** |
| P3-E1 | Knowledge & Input Preparation：E1a Common Input；E1b Knowledge Package；E1c Execution Environment；E1d Evaluation & Freeze | **Completed — A-only exploratory approval; formal A/B remains blocked** |
| P3-E1a | 整理並 checksum Common Input，完成來源 crosswalk 與 leakage review | **Completed** |
| P3-E1b | 整理 B Knowledge Package，完成 Knowledge Quality Review、Solution Leakage Review 與 package checksum | **Completed** |
| P3-E1c | 確認 execution environment、隔離、model／renderer、budget、停止規則與人工介入 | **Completed with gaps；不得進入 E1d 前略過待確認事項** |
| P3-E1d | 修訂 protocol、準備評估程序、匿名 review、偏差處理與 freeze manifest | **Completed — revised exploratory protocol approved for A only；formal A/B remains Blocked** |
| P3-E2 | 執行 A Baseline 一次並封存紀錄 | **Completed — A-only exploratory run** |
| P3-E3 | 執行 B Knowledge-guided 一次並封存紀錄 | **Completed — technical failure / invalid; stopped before feedback** |
| P3-E4 | 匿名 artifact review、trace／cost review 與描述性比較 | Pending |
| P3-E5 | 依隔離、證據完整度與差異可解釋性決定是否 replication | Pending |

每個 milestone 仍須獨立確認；完成 P3-E0 不授權自動進入 E1。此次 approval 只核准修訂後 exploratory protocol 的 P3-E2 A；不解除原 E1d-1 Blocked、不授權 E4。E1c 的 hard budget、Agent network policy、credential boundary 與 hidden context 缺口已轉列為明確的 exploratory limitation；若出現已知跨組污染、未授權資料存取或 credential exposure，仍必須停止。

### P3-E3 execution closeout

本次 B run 依當前執行指示獲得單次授權，沿用 E2 的 Common Input、shared prompts、renderer/runtime/font、fresh-session、兩 turn 與 30 分鐘 observation boundary。Controller 準備了獨立 B temporary workspace 與七份 Knowledge Package，但 `multi_agent_v1` Designer 的 Turn 1 completion 指向既有 A archive path，形成明確 workspace／condition contamination。依 stop rule 立即停止；未附加 PNG、未執行 feedback turn、未做 rerun，也未進行品質或 A/B 比較。完整 failure evidence 見 [`knowledge-guided/runs/p3-e3-b/`](./knowledge-guided/runs/p3-e3-b/)。

## 8. 尚未決定、限制與人工確認事項

### 歷史待確認項目與本次接受的 exploratory limitations

- 實際 model／model version、sampling 設定、seed 可用性與輸入／輸出 token 的計數方式。
- token／tool hard budget 與工具呼叫、renderer、validation 的 allowlist；本次只將 token／tool／renderer call 作觀察指標。
- Session／working-directory 的實作、是否可限制 repository 讀取、network policy 與外部資料封鎖方式。
- Common Input 的最終採用版本與 prompt；E1a 已記錄 historical source revision、source index 與 candidate checksum，E1 結束時確認是否作為最終執行輸入。
- Knowledge Package 的最終文字、泛用例子、檔案格式、checksum、排除清單與版本責任人。
- Skill、`AGENTS.md`、MCP snapshot 的實際可觀察範圍；平台無法揭露的部分如何標示 Unverified。
- SVG／PNG renderer、artifact validator、pixel／hash 核對方式與可接受的技術 failure 定義。
- run order、失敗是否允許重跑，以及重跑前需要的人工核准；本次 A 已固定 A-only、禁止自動重跑。
- reviewer 人數、0–3 rubric 是否採用、匿名 ID 生成、blind review 的 adjudication 與資料保存方式。

### P3-E1d approved exploratory addendum

本輪核准並實際套用於 A 的最小 protocol revision 如下；不代表 formal A/B gate 通過：

- 30 分鐘是每個 run 的 wall-clock observation boundary，從第一個 agent action 起算；目前平台未提供 controller 可宣稱的 OS hard timeout，僅能觀察 elapsed time 並 request agent closure，保留 partial evidence。
- 不把 token、tool call 或 renderer call 當作 live hard stop；全部作 raw observational metrics，並把 B 的 Knowledge Package input overhead 分開保存。
- A／B 各使用獨立 fresh session／workspace；Turn 1 產生 initial SVG／PNG，execution layer 只機械附加該組自己的 PNG，Turn 2 自主觀察、診斷、選擇 revise 或 retain，並產生 final SVG／PNG。
- renderer 固定採用 Visual Feedback Probe 已成功的 `@resvg/resvg-js@2.6.2` 與已核對 font files；這不提供 browser DOM geometry validation。
- 不要求修改、禁止人工設計介入與自動重跑；所有 deviation、failure、timeout、allowlist violation、network／credential evidence 都保留。
- 評估拆成 initial quality、final quality、revision behavior、execution cost；匿名 artifact review 只使用 Common Input 與固定 rubric，不使用既有 S04 設計作答案。

這些條件與 E0 的差異、研究問題縮限、控制／觀察／Unverified 分類、run order 與 approval scope 已分別記錄於 [`final-experiment-protocol.md`](./knowledge-guided/final-experiment-protocol.md)、[`evaluation-rubric.md`](./knowledge-guided/evaluation-rubric.md)、[`run-manifest.md`](./knowledge-guided/run-manifest.md)、[`freeze-approval-record.md`](./knowledge-guided/freeze-approval-record.md) 與 [`runs/p3-e2-a/`](./knowledge-guided/runs/p3-e2-a/)。E0 原規格與 E1d-1 Blocked decision 保留；正式 A/B、B run 與 E4 仍未授權。

### 固有限制

- 單一 S04 案例、每個條件一次，不能支持統計或跨案例結論。
- Agent 可能擁有無法清除的預訓練設計知識；A 的「無額外 package」不等於無任何設計知識。
- fresh session 與目錄隔離降低污染，但不能保證平台隱藏 context、system policy 或模型內部狀態完全相同。
- 額外 package 本身會增加 B 的 context／token 成本；這是 treatment 的一部分，必須分開報告，不可事後當成噪音刪除。
- 靜態 artifact review 不能替代觀眾、投影、runtime 或 replication evidence。

### 需要人工確認

在任何 B／E3 或 E4 開始前，研究者必須重新確認：A／B 的可讀檔案範圍確實足以隔離、兩組工具與 model 設定可重現、package 沒有偷渡 S04 解法、停止條件與人工介入政策可執行、以及匿名 review 的資訊邊界能被遵守。P3-E2 A 已依 approval record 在接受 exploratory limitations 下完成；若後續發現已知跨組污染、未授權資料存取或 credential exposure，必須停止並保留證據。

## P3 Manual pair closeout addendum — 2026-12-02

本 addendum 記錄新 manual exploratory pair 的封存與 E4 preparation，不改寫前述 frozen protocol、evaluation rubric 或原 Execution Gate decision。

- `p3-manual-a` 與 `p3-manual-b` 使用新的 run ID，分別封存完整 input、artifact、renderer report、work log、raw JSONL、runtime manifest 與獨立 validation renders。
- A 的 observable Turn 2 decision 為 `revise`；B 的第一次 Turn 2 中斷後，依研究者核准以相同 Session 做一次技術性 resume，retry decision 為 `retain`。B 的 interruption evidence 不被覆蓋，retry 不被標為原始 protocol 無偏差完成。
- Input、Knowledge Package、renderer、font、尺寸、hash alignment 與 fresh-render repeatability 均完成客觀核對；Agent report 的 Node `v24.15.0` 與 prepared manifest 的 `v22.22.0` 不一致，列為 deviation。
- JSONL 未提供 machine-readable image attachment event；hidden context、完整 OS-level file isolation、network／credential boundary、model／setting、hard timeout 與完整 wall-clock evidence 仍為 Unverified／Unavailable。
- 四個 artifact 已以隨機匿名 ID 與隨機呈現順序放入 repository 外的 reviewer workspace；Common Input 與 frozen rubric 可見，Knowledge Package、研究文件、raw log、session ID 與 mapping 不可見。未啟動 Reviewer Agent、未評分。

本 addendum 的 closeout、deviation、observable cost、reviewer manifest 與 restricted mapping 分別見 `manual-pair-closeout.md`、`manual-pair-protocol-deviations.md`、`manual-pair-observable-behavior.md` 與 `e4-review-package/`。因此本輪定位為 **exploratory comparison only**；Technical validity 為 **Unverified**、Exploratory comparability 為 **Conditional**、E4 Review Readiness 為 **Conditional**。原 P3-E1d-1 Execution Gate **Blocked**、P3-E2 Baseline 與 P3-E3 Invalid Run 均保留。
