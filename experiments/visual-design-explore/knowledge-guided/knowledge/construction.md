# Graphic Construction

## Problem

Graphic Construction 將已界定的語意與表示原理落成可辨識、可追蹤的 visual objects 及其局部關係。它處理物件身份、容器、連線、對齊、包含、引用／重用與局部幾何，不負責整張畫面的 global hierarchy、完整閱讀路徑或連續狀態。

## Applicability

當 Representation 原理已選但尚未落地；或已有 visual object graph，仍需處理局部連接、共享物件、factoring／subtraction、尺寸與文字換行時適用。若問題其實是「哪一種關係原理較能被理解」，先回到 Visual Representation；若問題是整張畫面的留白與焦點，查 Composition。

## Input

- Semantic objects、必要 relations、semantic constraints。
- 已選的 Representation Specification 與 semantic mapping。
- Shared／independent identity、inherited constraints 與下游畫布限制。
- 實際內容、文字、字體／字級、可用寬高、畫布邊界，以及是否需要 SVG／PNG 交付。

## Method

1. **分開三種決策。** 在草稿或 handoff 中分列 inherited decisions（上游必須保留）、construction decisions（本輪新增的幾何與連接）與 handoff gaps（仍未決或假設）。
2. **建立 visual object identity。** 為每個可辨識物件指定穩定名稱／角色；區分 domain object、visual object、shared object 與比較容器。容器包住兩個物件，不代表它本身就是一個被比較的 domain instance。
3. **選用局部構造關係。** 依 semantic mapping 選擇 alignment、connection、containment、reference／reuse 等構造；連線方向、端點與標籤要服務既有關係，不新增未支持的 domain relation。
4. **謹慎使用 factoring。** 只有在共同欄位確實適用於多個獨立對象，且從屬關係仍可被追蹤時才抽取；抽取後要明確標記「共用內容」與「不是同一個 instance」。
5. **對 subtraction 做關係檢查。** 每刪除一個物件、標籤或連線，都檢查必要的中間操作、共同基準、適用對象與因果鏈是否仍可從畫面重建。更少元素不等於更好構造。
6. **先處理局部空間可行性。** 用實際渲染環境量測 bounding box、換行、高度、間距與可用寬度；允許 auto-height 或其他明確策略，但不要把一次可渲染誤稱為最佳配置。
7. **在局部構造完成後交給 Composition。** 若需要整張圖的分區、層級、留白、焦點或跨區閱讀路徑，記錄為未決的 Composition 問題，不由 Construction 偷偷決定。

## Output

可供下游使用的 visual object graph、局部 SVG／構造 variant、物件身份與 inherited constraints，以及必要的 Handoff Record。Handoff Record 的最小內容是：繼承什麼、這輪構造改了什麼、哪些假設仍未核對。

## Verification

### 語意與構造核對

- 每個必要 visual object、共享／獨立身份與局部關係均可追蹤。
- 連線不製造錯誤匯合、錯誤方向或不屬於案例的因果關係。
- Factoring 後能看出適用對象與從屬關係；Subtraction 後必要關係沒有只剩標題或講者補充。
- Construction 沒有重選上游 Representation，也沒有把可選的局部形式提升為固定 Workflow。

### 檔案與渲染核對

對交付的 SVG／PNG 另查 Artifact Verification：尺寸／viewBox、page load、文字溢出、overlap、clipping、箭頭與主要文字的交疊，以及需要時的 source／render 一致性。這些只能支持構造與檔案事實，不能單獨支持觀眾理解或整體構圖品質。

## Trade-off 與限制

直接重複共同欄位較容易看出從屬關係，但會增加密度；抽取或重用能減少重複，卻可能增加推論成本。局部連線越直接不一定越好，因為可能造成交叉、標籤擁擠或錯誤閱讀路徑。量測結果受字體、瀏覽器與畫布限制影響；一個 representation strategy 下的一個 construction 不能證明獨立 Construction method 的成本或品質效益。
