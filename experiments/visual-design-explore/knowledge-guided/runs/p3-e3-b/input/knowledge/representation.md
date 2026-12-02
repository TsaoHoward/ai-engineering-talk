# Visual Representation

## Problem

Semantic relation 已經被確認，但還沒有決定要以什麼可解讀的結構呈現。若直接進入幾何與樣式，可能讓 Construction 意外重選關係原理，或把 shared rule、independent input 與結果身份混成一個物件。

## Applicability

當一個局部關係的 understanding objective 已清楚，但仍有兩個以上合理的表示原理；當需要明確區分 shared／independent identity；或當下游 Construction 需要一份不含座標的交接界線時適用。若表示原理已經穩定且只是量測、排版或渲染問題，不必重做。

## Input

- Semantic Model 與 Relationship Scoping 的局部關係。
- 物件身份、必要語意 mapping、共享／獨立限制。
- 必須避免的 interpretation constraints。
- Communication／Information guard 與 evidence boundary。

## Method

1. **命名理解原理。** 說明觀眾是透過流程／轉換、欄位對照、空間對齊、連接、包含、引用／重用或其他原理理解關係；原理名稱不是對構圖的指定。
2. **列出 representational units。** 說明哪些是輸入、規則、共享資源、獨立紀錄、操作、結果或限制。不要把 domain object 自動等同於 visual object。
3. **寫 semantic mapping。** 對每個 unit 與 relation 說明它代表什麼、來源／目的為何、哪些值或角色必須保持 exact。
4. **處理 shared／independent identity。** 指定哪些規則只建立一次但可被多個輸入引用；同時保留每個輸入、lookup／操作與結果的獨立身份。
5. **寫 interpretation constraints。** 明確排除常見誤讀，例如並列不等於時間順序、引用不等於資料合併、compatible 不等於上游成功。這些限制應依案例語意制定，不要泛化成所有系統的規則。
6. **留下 open construction decisions。** 未決的座標、尺寸、路徑、容器、文字層級、字體、色彩、視覺重量與揭露方式都留給下游。
7. 在有真正不確定性時，可以建立兩個或多個低精度 representation variants；比較的是理解原理與 trade-off，不是先把其中一個宣稱為最佳答案。

## Output

一個或多個低精度 representation variant、Representation Specification、semantic mapping、shared／independent constraints、interpretation constraints，以及交給 Construction 的 open decisions。若下游不需要正式交接，這些內容可以是短表格或段落。

## Verification

- 每個必要關係都有對應的 representational unit 與 semantic mapping。
- shared rule／resource 只表達「共享規則」；獨立輸入、不同 lookup／操作與結果沒有被合併或複製成兩套規則。
- 表示原理可以在不看座標、樣式或完整畫面時被說明。
- Construction 接手時不需要猜測「為何共用」「為何分開」；但仍保有完成幾何與排版的自由。
- 低精度變體的差異是原理或解讀方式，不只是換色、換框或換位置。

## Trade-off 與限制

Representation Specification 能降低下游猜測與語意漂移，但會增加交接與維護成本。它可能比直接畫圖更慢，且不會自動解決空間、密度、字體或觀眾閱讀問題。單一案例中的一個 variant、一次 handoff 或一次渲染成功，只能支持局部 artifact fact 或 design judgment，不足以證明某種表示策略普遍較快、較準確或較易懂。
