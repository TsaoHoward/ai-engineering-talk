# Semantic Model、Relationship Scoping 與 Information Design

本文件處理「要讓觀眾理解什麼」以及「哪些語意不可被下游設計改寫」。它不決定圖形形式、座標、顏色、完整構圖或固定揭露順序。

## Semantic Model

### Problem

技術視覺常同時包含 domain fact、API／系統結果、欄位語意、下游 Consumer 解讀與證據限制。若不先分開，視覺可能把 invariant 畫成 difference、把下游相容性畫成上游成功／失敗，或把歷史案例說成目前 runtime 事實。

### Applicability

在以下情況優先使用：同一案例有兩個以上可比較對象；多個層次共享相似名詞；某個欄位的意義取決於既有 Consumer；來源 revision、mock 邊界或未重新執行狀態可能影響主張；或「簡潔」很容易刪掉必要關係。資訊很少且只有單一明確事實時，可以只保留輕量語意 guard。

### Input

- 指定的 source revision、案例資料與可追溯來源。
- 可能接收該結果的 Consumer、規格或契約。
- Communication Objective、Audience Context 與 Presentation Context。
- Evidence Boundary：哪些是 Artifact Evidence，哪些只是 Design Judgment 或尚未驗證。

### Method

1. **先做 source guard。** 記下來源版本、是否重新執行、mock／fixture／外部系統邊界；不要用目前檔案默認替代指定歷史證據。
2. **列出語意物件與屬性。** 分開必要物件、可省略背景、必要屬性與可省略屬性。不要因畫面不放某項資訊，就把它從案例事實中刪除。
3. **寫出必要關係與方向。** 對每條關係說明來源、目的、關係動詞與適用範圍；區分「共同接收」與「共享同一個 visual object」。
4. **分離 invariants 與 differences。** Invariant 是比較時必須保持相同的條件；difference 是真正需要被解釋的變數。把欄位值、解讀規則與下游結果分層，不用結果反推原因。
5. **列出 semantic constraints。** 寫下不能暗示的關係，例如不可把下游 compatibility 說成 API success、不可把兩個獨立輸入合併、不可把一個欄位說成由另一欄位自動推導。
6. **建立抽象 guard。** 若要摘要或省略，標明保留的是 exact value、summary、conceptual label 還是 support context，並確認摘要沒有改變案例事實或必要因果。

### Output

可供下游查找的 semantic object／attribute／relation 清單、invariant／difference 表、semantic constraints、source guard 與必要的 abstraction guard。它可以是短表格或一段結構化筆記，不必成為長期 SSOT；案例事實仍應只有一個可信來源。

### Verification

- 能回答「比較對象是否由同一輸入或同一案例產生」以及「哪些欄位真的相同／不同」。
- 每條下游必要關係都能追溯到來源或被標成 Design Judgment／Unverified。
- 不把 API 層、欄位語意、Consumer 解讀、架構優劣或證據強度混成一層。
- 對下游圖形的要求仍描述語意，不偷偷指定卡片、箭頭、容器、排列或樣式。
- 省略或摘要後，觀眾仍能理解本次設計問題；不能由講者補完的關係不可只放在 speaker notes。

### Trade-off 與限制

Semantic Model 能降低語意漂移與 source drift 風險，但也會重述部分既有規格與後續 Information Design。它不證明觀眾一定理解，也不自動決定視覺形式；跨案例適用性、抽象收益與文件維護成本仍可能是 Unverified。

## Relationship Scoping

### Problem

一張視覺同時承載共同基準、差異、操作規則與結果時，直接處理整張畫面容易把不同不確定性混在一起。Relationship Scoping 將「觀眾需要理解的關係」拆成可獨立思考的局部問題，但不把拆解直接變成圖形方案。

### Applicability

當關係邊界不清、需要比較多個局部表示方案、某條關係可獨立驗收，或團隊需要交接一個有限範圍的設計問題時適用。若語意模型已經把單一局部關係完整定義，直接處理 Representation 也可以；不要為了產生更多問題卡而拆分。

### Input

- 已核對的 Semantic Model。
- 這張圖或這個狀態的 understanding objective。
- 必要物件、屬性、關係方向、共享／獨立身份與 evidence boundary。

### Method

1. 以 **understanding objective** 命名局部問題，而不是以「畫卡片／畫箭頭」命名。
2. 為該問題寫出 scope：必要物件、必要屬性、關係、限制、依賴與可省略背景。
3. 明確標記 shared objects 與 independent objects；共享規則不等於輸入、結果或 visual object 必須合併。
4. 為局部問題寫 acceptance：不看整張畫面時，觀眾需要能回答哪個問題？哪些語意不可由完整構圖補回？
5. 建立 coverage mapping，檢查整個理解目標的必要語意是否被某一個或多個局部問題承接。
6. 把未決項目留在 open decisions；不要在 scope 中偷渡位置、尺寸、顏色、外框、連線或揭露順序。

### Output

一組可按需取用的局部問題描述、scope／dependencies／constraints、acceptance 與 coverage map。它們可以直接交給 Representation 或 Construction，也可以只用作設計者的思考清單。

### Verification

- 每個局部問題有清楚的 understanding objective，且不只是視覺形式的別名。
- 局部 scope 可以獨立描述與驗收，不依賴「看完整答案才知道要畫什麼」。
- coverage map 能找出未被承接的必要關係與重複維護的關係。
- 既有 Semantic Model 的關係方向與限制沒有被 scope 改寫。

### Trade-off 與限制

拆解可降低局部決策混淆與交接成本，但會增加文件重複、同步與重新整合成本。局部方案成立不代表整張構圖成立；不同局部問題之間仍可能共享 visual object、space、weight 或 reading path，不能把局部驗收當成整體品質證明。

## Information Design

### Problem

案例中「存在的資訊」不一定等於「本次溝通必須在畫面上承載的資訊」。需要在不改寫語意的前提下決定 core、support、omit／supplement，以及 exact value、summary 或 conceptual label 的適當精度。

### Applicability

當觀眾、傳達目標、畫面限制或 evidence boundary 改變；當下游可能為了稀疏而刪除必要語意；或當講者、畫面與補充資料的責任不清時適用。它保留的是輕量 framing guard，不是獨立長期 SSOT，也不取代 Information Allocation 的狀態規劃。

### Input

Semantic Model、Communication Objective、Audience Context、Presentation Context、Evidence Boundary，以及可用的畫面／講者／補充載體。

### Method

1. 對每項資訊標成 **core／support／omit or supplement**，並寫保留理由。
2. 指定資訊精度：exact、summary、conceptual；對不可改寫的值與可概念化的結果分開標記。
3. 指定 carrier responsibility：畫面必須承載、講者可補充、或只留在來源／研究記錄。必要因果關係若不能由觀眾從畫面重建，不可只分配給講者。
4. 明確列出不負責的事項：視覺形式、座標、字級、視覺重量、動畫與完整閱讀路徑留給下游問題。
5. 與 Semantic Model 做差異檢查：這份 framing 是傳達 view，不是另一份案例事實清單；與 Information Allocation 做差異檢查：它是 carrier intent，不是逐狀態揭露表。

### Output

輕量的內容／抽象／承載 guard，必要時加上不可誤讀清單。若資訊已由 Semantic Model 與既有狀態規格充分涵蓋，輸出可以只是幾行核對，而不必新增文件。

### Verification

- 任何被摘要或省略的內容都沒有改變必要語意、關係方向或 evidence claim。
- 核心關係與不可由講者補完的內容有明確承載責任。
- 沒有以資訊清單偷偷指定版型、排列、顏色或 fixed workflow。
- 沒有與 Semantic Model、Information Allocation 維護兩份互相競爭的 SSOT。

### Trade-off 與限制

Information Design 可降低下游查找成本、明確 abstraction boundary，但在語意密集案例中會與 Semantic Model、Information Allocation 高度重疊。Core／support 分類通常只是最低保留門檻，不足以證明焦點、理解速度或重工改善；這些效益需要另行驗證。
