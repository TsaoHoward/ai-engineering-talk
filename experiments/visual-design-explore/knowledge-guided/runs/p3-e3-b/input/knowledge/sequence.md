# Sequence、Information Allocation 與 Object Matching

本文件只在存在多個靜態狀態、動畫或逐步揭露時使用。單張圖不需要為了看起來完整而建立 sequence。

## Sequence

### Problem

Sequence 將一個理解目標分配到多個狀態，處理理解進展、揭露時間、物件延續、注意力轉移與狀態間的資訊負荷。它不是把每一張圖都做成完整答案，也不是固定 click 數或動畫規格。

### Applicability

當觀眾需要先建立共同基準，再看差異、操作或結果；當內容一次放入會過載；或當同一 visual object 必須跨狀態被辨識時適用。若只有單張靜態視覺，使用 Composition 與 Verification 即可。

### Input

- Semantic Model、必要 invariants／differences 與 evidence boundary。
- 每個狀態的 understanding objective。
- Visual object identity、可持續的 geometry／位置、以及允許的 visible／spoken／deferred content。
- 靜態或動畫交付限制與渲染條件。

### Method

1. 先寫理解階梯：觀眾在狀態 1、2、3 各需保留什麼，下一個狀態新增什麼，哪些結果必須延後。
2. 為每個狀態分列 Visible Information、Spoken Information、Deferred Information、Retained Understanding。
3. 用 Object Matching 標記 persist、update、enter、exit、reframe；不要用樣式改變或空白形狀假裝物件連續。
4. 凍結必要 invariants。若下一狀態只改變一個語意變數，就讓其他可核對條件持續可見或以精簡基準保留。
5. 設計 attention transition：新增內容應把焦點移向下一個理解問題，不要在結果尚未解釋前用樣式先宣布結論。
6. 檢查每個狀態的資訊負荷與完整性；低負荷若是由刪除 invariant 取得，不應直接判定為較佳分配。

### Output

State-by-state allocation table、object matching map、狀態 SVG／PNG 或動畫草稿，以及 sequence critique。只產生實際需要的部分。

### Verification

- 每個狀態只揭露其允許的內容，且不提前暗示未解釋的結果。
- 必要 invariant 不被不必要地 Exit；獨立 response／lane／輸入不被 Merge。
- 物件身份、標籤、值與比較身份可跨狀態追蹤。
- 每個狀態的 SVG／PNG 代表同一個最終狀態；需要時以 fresh render、bytes 或 pixels 核對。
- 檔案一致只能支持交付事實，不支持觀眾已理解連續敘事。

### Trade-off 與限制

持續顯示共同基準增加畫面負荷，但能讓「只有某個變數改變」可被核對；移除基準可以讓焦點更尖，卻可能把理解連接交給記憶或講者。序列檢查支持時間與物件一致性，不等於觀眾測試、播放效果或投影可讀性。

## Information Allocation

### Problem

Information Allocation 決定每個狀態承載哪些資訊、何時加入或延後，以及畫面／講者／補充資料如何分工。它比 Information Design 更時間化，但不決定圖形形式。

### Applicability

當一個理解目標需要逐步揭露，或同一資訊在不同狀態有不同的必要精度時適用。若沒有狀態，將它縮成 Information Design 的 carrier guard 即可。

### Input

Understanding ladder、semantic invariants／differences、audience context、state constraints、可用的視覺與講述載體。

### Method

1. 先讓共同基準成立，再揭露比較差異，再揭露下游操作／結果；若案例的理解關係不同，依實際 causal dependency 改寫，不把這個順序當成通用模板。
2. 每項資訊指定首次出現、持續、更新或延後的狀態，並寫 retained understanding。
3. 把「可由講者補充」與「不可缺少的畫面關係」分開；必要因果鏈不應只在口頭說明。
4. 對每個狀態記錄不應出現的資訊，避免標題、顏色、箭頭或結果框提前洩漏答案。

### Output

狀態分配表、carrier responsibility、retained understanding 與 deferred information 清單。它不要求固定頁數、click 數或動畫工具。

### Verification

- 每個狀態都能回答其 understanding objective。
- 狀態間的保留與新增沒有改寫語意或使必要關係斷裂。
- 講者補充不是用來掩蓋畫面中的必要缺口。
- 實際播放的檔案與分配表一致；若不一致，先標為 artifact／scope defect，不用美學偏好掩蓋。

### Trade-off 與限制

細緻分配有助於控制認知負荷，但會增加狀態與維護成本；粗略分配較快，可能讓中間狀態失去必要基準。沒有觀眾資料時，不能從「看起來順」推導理解改善。

## Object Matching

### Problem

Object Matching 在狀態之間維持物件身份與關係，避免同一物件被誤讀為新物件、兩個物件被合併，或結果失去來源對應。

### Applicability

當有 persist／update／enter／exit／reframe；當左右、上下或多條 lane 必須維持對應；或當視覺 treatment 變化可能掩蓋物件連續性時適用。

### Input

穩定物件命名、State allocation、Semantic Model 的 identity constraints、各狀態 visual objects 與允許的變形／重組。

### Method

1. 為每個跨狀態物件指定穩定名稱、角色與辨識特徵。
2. 對每一個 state transition 標記 Persist、Update、Enter、Exit 或 Reframe，並寫 invariant。
3. 不使用 Merge 來處理必須獨立比較的輸入、response、lookup 或結果；不使用 Exit 移除下一狀態仍需的共同基準。
4. 若只改變注意力 treatment、容器或分區，明確說明它不是新 instance，也不要把容器與 domain object 混為一談。
5. 對 coverage 做反查：每個下一狀態的結果都能回溯到對應來源，不依賴左右位置的猜測。

### Output

Object naming table、transition map、invariants、state-to-state handoff notes。這些可以直接整合在 sequence record，不需獨立長期文件。

### Verification

- 不同物件沒有因對齊、抽取或共享容器而被合併。
- 物件改名、改值、換位置或換樣式時，仍可解釋身份是否保持。
- 每個結果能追溯到正確來源與操作；沒有錯誤匯流。
- 用 SVG source／render 核對 geometry 與文字只支持 object continuity 的 artifact facts；觀眾是否感知連續仍需測試。

### Trade-off 與限制

保持完整物件與幾何連續會增加畫面負荷；重組或 reframe 可以聚焦，但會提高身份推論成本。一次 matching table 能支持本輪狀態的連續性判斷，不證明任何動畫語言或跨案例 continuity 一定有效。
