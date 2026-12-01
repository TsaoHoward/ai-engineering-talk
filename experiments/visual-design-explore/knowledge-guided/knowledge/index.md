# Design Knowledge Package

## 目的與使用邊界

這是一份供設計 Agent 按需查找的 Design Knowledge。它整理已完成研究中可重用的問題判斷、操作提示、產物選項與核對方式；它不是 Skill、固定 Workflow、Orchestrator、評分標準或任何研究案例的參考答案。

使用時先從實際問題查找相關段落，只取用能降低目前不確定性的知識。方法可以省略、合併、重做或回退；文件中的依賴是條件式依賴，不是執行順序，也不要求每次產生獨立規格或紀錄。

## 問題索引

| 你正在處理的問題 | 優先查閱 | 主要決策問題 |
| --- | --- | --- |
| 案例事實、必要關係或語意層次容易混淆 | [semantic.md](./semantic.md) | 哪些物件、屬性、invariant、difference 與限制必須保留？ |
| 關係太多，尚不知道應拆哪一個局部問題 | [semantic.md](./semantic.md#relationship-scoping) | 目前要讓觀眾理解的封閉局部關係是什麼？ |
| 不確定哪些內容應進畫面、可摘要或交給補充材料 | [semantic.md](./semantic.md#information-design) | 哪些內容是 core、support、omit，以及哪些不能交給講者補完？ |
| 已知關係，但不知道用什麼結構讓關係可解讀 | [representation.md](./representation.md) | 這是流程、比較、共享規則、獨立輸入或其他關係原理？ |
| 表示原理已選，仍需做物件、連線、容器或幾何 | [construction.md](./construction.md) | 如何建立可追蹤的 visual object graph，而不重選上游語意？ |
| 物件已成立，但整張畫面太擠、太散或層級不明 | [composition.md](./composition.md#composition) | 如何配置空間、焦點、留白、路徑與密度？ |
| 需要讓分類、關係或角色由外觀屬性承載 | [composition.md](./composition.md#visual-encoding) | 哪個視覺屬性承擔哪個 semantic mapping？ |
| 需要調整焦點或相對重要性 | [composition.md](./composition.md#visual-weight) | 哪些內容應先被注意，且如何區分判斷與感知證據？ |
| 語意與層級固定後，只需調整表面外觀 | [composition.md](./composition.md#visual-treatment) | 這是受控的局部外觀變數，還是意外改變 grouping／weight？ |
| 有多個狀態、動畫或逐步揭露 | [sequence.md](./sequence.md) | 每個狀態新增什麼、保留什麼，物件如何持續？ |
| 需要規劃畫面／講者／延後資訊的揭露 | [sequence.md](./sequence.md#information-allocation) | 這個狀態要讓觀眾保留什麼理解，何時揭露結果？ |
| 相鄰狀態的物件身份容易漂移、合併或消失 | [sequence.md](./sequence.md#object-matching) | 哪些物件 persist、update、enter、exit 或只 reframe？ |
| 需要質性判斷畫面是否有語意、層級或負荷問題 | [verification.md](./verification.md#critique) | 觀察、影響、取捨、缺陷與未驗證風險如何分開記錄？ |
| 需要核對 SVG／PNG、尺寸、渲染或受控變更 | [verification.md](./verification.md#artifact-verification) | 哪些檔案事實可由 source、render、bytes 或 pixels 直接支持？ |

## 條件式依賴

```text
案例事實與證據邊界
        ├─ 語意或溝通範圍不清 → Semantic Model / Information Design
        ├─ 局部關係不清 → Relationship Scoping → Visual Representation
        ├─ 表示已定但落地不清 → Graphic Construction
        ├─ 整張畫面需配置 → Composition / Encoding / Weight / Treatment
        └─ 有多個狀態 → Information Allocation / Object Matching / Sequence

任何可交付 SVG／PNG ─────────────→ Artifact Verification
任何需要設計判斷的草稿或變體 ───→ Critique
```

這個圖只表示「遇到某種不確定性時可查找什麼」。例如，已有穩定的 visual object graph 時不必重新做 Representation；沒有連續狀態時不必使用 Sequence；Composition 可以在局部 Construction 尚未完全定稿時先處理空間問題，但必須標明未決依賴。

## 證據語言

- **Artifact Evidence**：可由來源、規格、SVG／PNG、量測、source diff、fresh render、bytes 或 pixels 直接核對的事實。
- **Design Judgment**：對語意清楚度、層級、密度、取捨或下游用途的質性判斷。
- **Unverified**：需要觀眾、投影、跨案例、反向控制或成本資料，但目前沒有這些證據的命題。

設計判斷可以提出風險與下一個檢查問題，但不能把局部成功、文件數量、物件較少或渲染無錯誤改寫成方法有效、觀眾看懂或跨案例通用。

## 取用原則

1. 先確認目前要解決的是語意、表示、構造、構圖、序列或交付核對問題；同一個物件可能同時涉及多個責任。
2. 保留必要關係，再決定是否抽象、共享、重複或刪除；「更少物件」不是單獨的成功標準。
3. 若採用受控變體，明確寫下凍結條件與唯一改變的變數；視覺屬性可能同時影響 Encoding、Weight、Grouping 或可讀性。
4. 對質性發現與檔案事實分開核對。Critique 不能替代 Artifact Verification，Artifact Verification 也不能證明觀眾理解。
5. 需要留下紀錄時，記錄足以讓下一個人知道「已繼承什麼、這次改了什麼、還缺什麼」即可，不把文件格式變成額外流程。

## 不包含的內容

本 package 不包含研究案例的實際值、案例物件名稱、既有構圖、座標、尺寸、色彩、字體、連線路徑、既有 SVG／PNG、A/B 預期結果或要求 Agent 重現 Phase 1／2 研究過程。研究者專用的來源、改寫決策、排除項目與 checksum 位於上層 [`knowledge-review.md`](../knowledge-review.md)，不屬於 Agent package。
