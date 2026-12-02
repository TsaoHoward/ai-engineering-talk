# Composition、Visual Encoding、Visual Weight 與 Visual Treatment

## Composition

### Problem

Composition 將已成立或至少已標明身份的 visual objects 配置到畫布或單一狀態中，處理 massing、空間分配、層級、留白、密度與閱讀路徑。它不應藉「排版」改寫語意、合併不可合併的對象，或刪除必要關係。

### Applicability

當局部物件與關係大致成立，但整張畫面太擁擠、太分散、焦點不清、跨區 mapping 不穩或需要在固定畫布中安排內容時適用。若局部物件身份仍不清，先查 Semantic Model、Representation 或 Construction；若有多個揭露狀態，另查 Sequence。

### Input

- Visual object graph、物件身份、必要 relations 與 Construction constraints。
- Communication／Information guard、內容尺寸、優先級、畫布與呈現環境。
- 需要固定的 semantic mapping、shared／independent identity、geometry 或 state continuity。

### Method

1. 先列出凍結條件與可變條件；不要在同一輪同時改語意、物件、空間、重量與表面外觀而無法判斷原因。
2. 以低精度 massing／space arrangement 先安排區域、相對大小與留白，再填入完整內容；低精度草稿不是答案，只是暴露空間風險的工具。
3. 讓層級與閱讀路徑服務 Information Design 的 core／support guard；跨區路徑要能逐條追蹤，不要用視覺匯合暗示不存在的合併。
4. 對完整性與負荷做受控取捨：可以重複、抽取或延後，但記錄因此增加的推論成本，以及哪些關係仍由畫面直接承載。
5. 用 critique 分開記錄 semantic expressiveness、visual hierarchy、composition、information load、presentation suitability、visible defects 與 uncertainty。

### Output

Massing／space arrangement、rough composition、可比較的 composition variants、局部或整張 SVG／PNG，以及質性 critique record。不存在固定的輸出順序或必然文件集合。

### Verification

- 必要物件、關係、層次與 evidence boundary 未被構圖改寫或隱藏到只能靠口頭補完。
- 對每個缺失、重複、抽取或跨區 mapping 說明其影響與取捨。
- 以實際 render 核對 overflow、overlap、clipping、文字 footprint、間距與路徑遮擋。
- 不把低密度、留白較多或元素較少直接判定為更易懂；觀眾／投影／閱讀速度主張需標成 Unverified，除非有相應資料。

### Trade-off 與限制

完整語意鏈通常增加內容量與 mapping 負荷；低負荷版本可能把關係交給文字、講者或觀眾推論。Massing、空間量測與 Composition critique 可以隔離局部問題，但單一案例的質性選擇不支持普遍最優解。

## Visual Encoding

### Problem

Visual Encoding 指定某個視覺屬性如何承載分類、角色、狀態、關係或差異。它與 Representation 不同：Representation 選擇可解讀的關係結構；Encoding 指定屬性與語意的 mapping。

### Applicability

當物件與關係已知，但觀眾仍需分辨角色／類別／狀態；或需要把同一關係在畫面中用文字、線型、pattern、value、fill 或其他屬性穩定標記時適用。若修改的是物件、路徑或 shared／independent identity，不能把它包裝成 Encoding。

### Input

穩定的 geometry、object identity、semantic mapping、內容優先級，以及候選視覺屬性。需要同時列出可能與 Weight、Grouping、Treatment、Readability 耦合的屬性。

### Method

1. 對每個視覺屬性寫清楚「承載哪個語意」，不要用「看起來更好」作 mapping。
2. 優先選擇在現有幾何中能核對的 mapping；必要時以文字、形狀、線型或 pattern 提供冗餘線索，不把關鍵意義只放在顏色。
3. 若要做受控比較，固定物件、內容、位置、尺寸、path geometry 與其他 encoding，盡量只改一個屬性或一組有明確理由的屬性。
4. 把 changed property、preserved mapping、可能的 perceptual coupling 與 open questions 分開記錄。

### Output

Encoding mapping note、受控 encoding variant、semantic constraints 或 critique record。它不必成為獨立方法文件，也不應取代 Representation Specification。

### Verification

- source／render 可核對 changed property，且 semantic mapping、object identity 與必要文字沒有被意外改寫。
- 對關鍵分類而言，去掉單一顏色後仍有可理解的線索（若案例需要）。
- 明確分開 artifact-level invariants 與觀眾是否正確感知 mapping 的 perceptual claim。

### Trade-off 與限制

同一屬性可能同時承擔 Encoding、Weight、Grouping 或 Treatment；不能只依屬性種類預先歸類。固定幾何下的 source diff 能證明局部變更，不能證明觀眾理解、焦點或投影效果。

## Visual Weight

### Problem

Visual Weight 處理焦點、相對重要性與注意力分配，回答「什麼應先被注意」而非「這個物件代表什麼」。

### Applicability

當必要內容都在場，但焦點散開、次要資訊競爭、比較對象的相對重要性不明，或需要在固定 geometry 下比較 value／contrast／weight 候選時適用。

### Input

穩定的 visual object graph、內容優先級、geometry、semantic mapping，以及可調整的 value／contrast／size／typography 等候選屬性。若候選也會改變語意 mapping，應先處理該耦合。

### Method

1. 先從 Information Design 取得粗粒度優先級；不要由暗色、較大或較粗字體反向決定語意重要性。
2. 固定物件身份、文字與 geometry，建立少量可比較的 focus／weight variants。
3. 記錄哪些屬性變了、哪些相對關係凍結、以及可能影響分組／可讀性的副作用。
4. 用 critique 檢查畫面是否仍保留必要等值或比較平衡；需要時用對比、尺寸與 bounding box 做客觀輔助核對。

### Output

Focus／weight variant、value study、相對 hierarchy decision 與質性 critique。這些是候選與判斷，不是觀眾注意力的測量結果。

### Verification

- artifact-level：物件尺寸、位置、文字、對比或 value 的變更可由 source／render 核對。
- semantic-level：沒有以重量暗示不支持的優劣、成功／失敗或可信度排名。
- perceptual-level：焦點是否真的被看見、比較是否更快、遠距是否更易讀，若無觀眾資料必須標為 Unverified。

### Trade-off 與限制

強焦點能降低掃讀範圍，但也可能讓次要的必要關係消失；等權能保護比較中立，卻可能降低主衝突的立即性。對比合格、灰階不同或尺寸相同不等於觀眾已正確感知 Weight。

## Visual Treatment

### Problem

Visual Treatment 處理在語意 mapping、物件身份、geometry、必要 Encoding 與 Weight 已固定後的局部 surface appearance，例如 surface tint、圓角或其他非語意外觀。它不應重新選擇表示原理、補救缺失的關係或代替構圖。

### Applicability

當主要語意與層級已成立，只需探索局部外觀，且能明確凍結其他變數時適用。若外觀改動會改變分組、Weight、Readability 或 encoding，必須把這些耦合列為風險；若沒有固定邊界，Treatment 不應被視為獨立方法。

### Input

已凍結的 semantic mapping、object identity、geometry、必要 encoding／weight constraints，以及要比較的局部 surface properties。

### Method

1. 先列出固定不變的文字、物件、path、尺寸、位置、mapping 與 hierarchy。
2. 只改一個受控的 appearance candidate，或把一組相互依賴的外觀改動視為同一個明確變體。
3. 以 source diff、render 與格式量測確認改動沒有越界；同時記錄 surface 對 grouping、contrast、weight、readability 的可能影響。
4. 不要把「無新增渲染缺陷」寫成「觀眾更喜歡」或「Weight 沒變」。

### Output

局部 treatment variant、source／render comparison 與質性 critique。它可留在既有 Composition／Critique record，不自動形成新的 Treatment Workflow 或檔案契約。

### Verification

- source-level：文字、path、尺寸、位置、物件數量與 mapping 保持凍結；允許的外觀差異可列舉。
- artifact-level：SVG／PNG 尺寸、render、overflow、clipping、重疊與對比可核對。
- perceptual-level：分組、焦點、等權、可讀性與投影效果不能由 source-level 不變直接推出；沒有測試就標 Unverified。

### Trade-off 與限制

局部 surface 變化容易隔離，但仍可能透過 contrast、圓角或邊界改變 grouping／Weight。現有證據支持「可在條件式固定邊界下調整」；不支持建立獨立 Treatment method 或宣稱一般效益。
