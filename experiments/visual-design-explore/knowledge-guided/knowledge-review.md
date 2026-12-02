# P3-E1b Knowledge Review — Researcher Record

## Record status and separation

本文件是研究者專用紀錄，不屬於提供給實驗 Agent 的 Knowledge Package。Agent package 僅指 [`knowledge/`](./knowledge/) 下的七個 Markdown 檔案；本文件不得複製到 A／B execution directory，也不得提供給 artifact reviewer。

本輪完成 **P3-E1b — Knowledge Package Preparation**。已建立通用 Design Knowledge、完成 Knowledge Quality Review 與 Solution Leakage Review，並記錄 package manifest。沒有建立 Skill、固定 Workflow、Orchestrator、MCP、Harness 或執行工具；沒有執行 A/B session、生成圖形或確認 E1c execution environment。

## Preparation basis

| Item | Value / decision |
| --- | --- |
| Repository baseline | `1dcd743e9d7cf164b44be6260b932fdf176ea46f` |
| Branch | `experiment/visual-design-explore` |
| Draft PR | `#21`，OPEN／DRAFT，head 與 baseline 一致 |
| Common Input | [`common-input.md`](./common-input.md)，內容未修改 |
| Common Input SHA-256 | `eafa5e6f1de20ecafcd2c8336718b8b2401f6bc3a122c154655939b8ff4d6389` |
| Knowledge Package boundary | `knowledge/index.md` 加上六份主題文件；不含本 review、Common Input 或 Phase 1／2 研究檔 |
| Experiment status | E1a、E1b 完成；E1c Execution Environment 與 E1d Evaluation & Freeze 尚未完成；尚未宣告整個實驗輸入凍結 |

## Source inventory

### Consolidated sources

- [`research-plan.md`](../research-plan.md)：Phase 2 closeout、責任邊界、證據分類、Phase 3 pilot 定位與非固定 Workflow 限制。
- [`knowledge-guided-experiment-plan.md`](../knowledge-guided-experiment-plan.md)：Common Input、Knowledge Boundary、A／B 隔離、評估與 feasibility criteria；沒有把它改寫成 Knowledge Package 的執行規則。
- [`design-methods.md`](../design-methods.md)：方法／責任索引、條件式依賴、輸入／產物／下游／驗收與 Phase 2 的 method-level 判定。
- [`method-evaluation.md`](../method-evaluation.md)：Phase 1／2 的產物發現、實際取捨、失敗模式、artifact／judgment／unverified 限制與 open questions。

### 必要原始研究紀錄

- Phase 1：[`concept-board.md`](../concept-board.md)、[`develop/design-storyboard.md`](../develop/design-storyboard.md)。取用其對理解模型、連續性、證據邊界、視覺隱喻與形成性 critique 的限制；排除其中的案例答案與既有視覺語言。
- Semantic／Information：[`studies/s04/semantic-model.md`](../studies/s04/semantic-model.md)、[`relationship-scoping.md`](../studies/s04/relationship-scoping.md)、[`information-design.md`](../studies/s04/information-design.md)、[`information-allocation.md`](../studies/s04/information-allocation.md)、[`object-matching.md`](../studies/s04/object-matching.md)。取用 object／attribute／relation、scope、abstraction、carrier、state allocation 與 identity continuity 的操作判斷。
- Representation／Construction：[`representation-study.md`](../studies/s04/representation-study.md)、[`decision-construction.md`](../studies/s04/decision-construction.md)、[`graphic-review.md`](../studies/s04/graphic-review.md)。取用 semantic mapping、shared／independent identity、inherited／construction／gap、factoring／subtraction 與局部構造的取捨。
- Composition／Encoding／Weight／Treatment：[`composition-review.md`](../studies/s04/composition-review.md)、[`visual-encoding-study.md`](../studies/s04/visual-encoding-study.md)、[`space-requirement.md`](../studies/s04/space-requirement.md)。取用完整性／負荷 trade-off、受控變數、空間量測、artifact／perceptual 分離與 Treatment 的條件式邊界。
- Sequence／Verification：[`sequence-review.md`](../studies/s04/sequence-review.md) 及其 Evidence Verification 節。取用理解進展、揭露時間、object continuity、PNG／SVG 證據核對與 blocker 判定限制。

原始 SVG／PNG 只作為上述紀錄所引用的 artifact evidence 邊界；它們沒有被複製進 Knowledge Package，也沒有被轉寫成 Agent 可直接模仿的畫面描述。

## Extraction and rewrite decisions

### 1. 從案例文件改寫為問題導向知識

原始紀錄多以單一案例的物件、值、狀態與交付檔案為中心。本輪改寫成「Problem → Applicability → Input → Method → Output → Verification → Trade-off」的問題導向段落，讓未接觸研究過程的 Agent 能先判斷何時取用，再選擇足夠的操作。這個格式是閱讀輔助，不是要求每個方法必須產生同名文件。

### 2. 保留責任邊界，但不把邊界變成流水線

保留 Semantic Model、Relationship Scoping、Information Design、Representation、Construction、Composition、Encoding、Weight、Treatment、Sequence、Allocation、Matching、Critique 與 Artifact Verification 的概念責任；將 `design-methods.md` 的 dependency graph 改寫為條件式查找索引。移除「先做 X、再做 Y」的強制語氣，並在 index 明確說明可以跳過、合併、回退或只取局部知識。

### 3. 把可操作部分寫成可核對行動

從研究紀錄抽取以下操作性內容：

- 語意層：source guard、objects／attributes／relations、invariant／difference、semantic constraints、abstraction guard。
- 局部問題層：以 understanding objective 定義 scope、shared／independent identity、acceptance 與 coverage。
- 表示層：representational principle、units、semantic mapping、shared rule、interpretation constraints 與 open construction decisions。
- 構造層：visual object identity、inherited／construction／gap 分離、alignment／connection／containment／reference／reuse、factoring／subtraction 檢查與空間量測。
- 構圖層：massing、space、hierarchy、density、reading path，以及 Encoding／Weight／Treatment 的凍結條件與受控變數。
- 連續狀態層：Visible／Spoken／Deferred／Retained、persist／update／enter／exit／reframe 與 invariant continuity。
- 核對層：Observation／Impact／Classification、Artifact／Judgment／Unverified 分離、fresh render、source diff、bytes／pixels 與 hash／blob 的證據界線。

### 4. 以條件與證據限制取代方法效益宣稱

Phase 2 的結論支持的是局部責任、artifact facts、質性取捨與條件式變數控制；沒有支持跨案例效益、觀眾理解、投影可讀性、效率、成本或方法優勝。因此 package 使用「可降低風險」「可作為候選」「在固定條件下可比較」等限制語句，並保留 Unverified。Visual Treatment 特別保留為既有 Composition／Critique 中的條件式局部變數，不把它寫成已驗證的獨立 Workflow。

## Excluded content and leakage decisions

### 排除內容

- S04 的實際輸入值、response／Consumer／catalog 物件名稱、message 值、結果值與 source revision 內容。
- S04 的既有 Top-down／parallel／nested 等具體表示或構圖、面板／卡片／lane 配置、座標、尺寸、間距、連線路徑與揭露答案。
- 既有 SVG／PNG、截圖、色彩、灰階、pattern、字體、圓角、stroke、視覺重量與任何可逆向還原既有圖形的描述。
- A／B condition、A/B 預期結果、pilot rubric、執行環境、session prompt、模型／budget／renderer 決策與研究者預期。
- 要求 Agent 重新跑 Phase 1／2、重做同一研究 sequence、使用所有方法或輸出每項方法的獨立紀錄。

### Solution Leakage Review 結果

| Check | Result | 判定依據 |
| --- | --- | --- |
| 案例值與物件 | Pass | Package 只用通用 design nouns 與 placeholder-level 語言，沒有 S04 exact values、物件名稱或結果。 |
| 既有表示／構圖 | Pass | 沒有提供既有拓撲、面板配置、座標、尺寸、路徑或完整圖形描述。 |
| 樣式與視覺語言 | Pass | 僅在方法層提及可被核對的屬性類別，沒有提供 S04 的 style token、數值或既有 pairing。 |
| 固定 Workflow | Pass | index 把依賴標成 conditional；文件允許省略、合併、回退與只取局部。 |
| A/B 期待 | Pass | 沒有條件標籤、預期 winner、預期品質差異或 run instruction。 |
| Phase 1／2 重演 | Pass | 提供方法問題與核對提示，不提供研究步驟重演要求或原始研究 artifact。 |
| 可逆向恢復 S04 答案 | Pass | 通用提示不足以選出 S04 的 representation、composition、style 或 sequence；Agent 仍需自行設計。 |

Package 使用「shared／independent」「lookup／結果」「response／Consumer」等可重用關係詞，是因為它們描述一般設計責任；沒有把這些詞綁定到 S04 的值、物件或既有圖形。這些通用詞仍可能影響思考方向，但不構成可直接恢復既有答案的 solution leakage。

## Knowledge Quality Review

### 操作性檢查

| 方法／責任 | 是否有問題辨識 | 是否有具體操作 | 是否有產物或可選輸出 | 是否有核對與限制 |
| --- | --- | --- | --- | --- |
| Semantic Model | Yes | Yes：objects／relations／invariants／constraints／source guard | Yes | Yes；含 evidence boundary |
| Relationship Scoping | Yes | Yes：understanding objective、scope、coverage、acceptance | Yes | Yes；防止 scope 偷渡視覺方案 |
| Information Design | Yes | Yes：core／support／omit、exact／summary／conceptual、carrier | Yes | Yes；與 Semantic／Allocation 去重 |
| Visual Representation | Yes | Yes：principle、units、mapping、shared／independent、constraints | Yes | Yes；不含幾何，並標示證據限制 |
| Graphic Construction | Yes | Yes：identity、inherited／construction／gaps、局部構造、factoring／subtraction、量測 | Yes | Yes；語意與檔案雙核對 |
| Composition | Yes | Yes：massing、space、hierarchy、density、path、受控取捨 | Yes | Yes；觀眾／投影效果保留 Unverified |
| Visual Encoding | Yes | Yes：property-to-semantic mapping、單變數控制、冗餘線索 | Yes | Yes；區分 mapping 與 perception |
| Visual Weight | Yes | Yes：priority、focus／weight variants、凍結條件 | Yes | Yes；不把對比當成注意力證明 |
| Visual Treatment | Yes | Yes：固定 mapping／identity／geometry 後的局部受控變體 | Yes | Yes；明示條件式、未驗證耦合 |
| Information Allocation | Yes | Yes：state ladder、visible／spoken／deferred／retained | Yes | Yes；不固定頁數或順序 |
| Object Matching | Yes | Yes：stable identity、persist／update／enter／exit／reframe | Yes | Yes；防止 merge／錯誤 mapping |
| Sequence | Yes | Yes：理解進展、timing、attention transition、load | Yes | Yes；不以檔案一致代替理解 |
| Critique | Yes | Yes：Observation → Impact → Classification | Yes | Yes；Preference／Trade-off／Defect／Uncertainty |
| Artifact Verification | Yes | Yes：source、render、geometry、format、bytes／pixels／hash | Yes | Yes；不支持觀眾或方法效益 |

### Review conclusion

Package 不只是責任分類或抽象原則：每個主要責任至少包含適用情境、輸入、可執行的判斷／操作、可能產物與核對方式；也明確指出何時不該使用、下游不負責什麼，以及哪些結果仍未驗證。知識以查找索引組織，但沒有把查找路徑轉成固定流程。

仍缺乏具體操作知識的部分如下：跨案例的 method selection；Typography 對可讀性的獨立控制；觀眾／投影測試；不同 representation strategy 的成本／品質比較；Factoring 推論成本的量測；以及獨立 Treatment method 的效益。Package 對這些部分只保留研究已支持的 guard 與限制，沒有補造操作規則或效益結論。

## Evidence limitations carried into the package

- 來源證據主要來自單一合成案例、有限 representation／construction 變體與單一 treatment candidate。
- 沒有觀眾、投影、跨案例、replication、盲審一致性或成本／token 的 Phase 1／2 證據。
- Commit／產物先後只能支持工作發生與依賴，不支持某個步驟造成品質改善。
- SVG／PNG、尺寸、bytes、pixels 與 source diff 只能支持 artifact facts；不能單獨證明 semantic correctness、perceptual weight 或 audience understanding。
- Agent 的既有預訓練知識、平台 hidden context 與執行環境仍屬 P3-E1c／後續實驗控制範圍，本 package 不處理隔離。

## Knowledge Package manifest and SHA-256

下列檔案構成提供給 B condition 的 Knowledge Package。Hash 是在所有 package 內容完成並通過本 review 後計算；`knowledge-review.md`、`common-input.md` 與其他研究檔不在此 manifest。

| File | SHA-256 |
| --- | --- |
| `knowledge/index.md` | `9d5196004f71a13f7c54aafded6b8461f670673292ca3ae5f6b8fe3d207afcbf` |
| `knowledge/semantic.md` | `65a9f6e1edc3e91f475904dc59892ab5125cde8018cb476a1a574565660bfc83` |
| `knowledge/representation.md` | `b8492bb5bb371072c874549123931a6be97ab800b58d79c851a2e0b758d2aea3` |
| `knowledge/construction.md` | `113adeccc9ba4ca772e348af8f50171d2daa027394b56191c284221300e8c6d0` |
| `knowledge/composition.md` | `5e3cc51b3a14aa6e8156239bb12095b15eb5b17b762877c76f8f44b7264df7a1` |
| `knowledge/sequence.md` | `4e76f3fa54786872c3c5780e239a4430097719d294663c4b0beecf19312e4c0e` |
| `knowledge/verification.md` | `5ad3786d8f2dad7a74523a7ca03e0f5f3b6368a299da5efe611c30491767d7fc` |

這些 hash 是 Knowledge Package 的版本識別，不是整個實驗輸入的 freeze。E1c 尚未確認檔案隔離、model、renderer、budget、人工介入或其他 execution condition；E1d 尚未完成 Evaluation & Freeze。

## P3-E1d package cleanup delta

E1d freeze preparation 移除了 `knowledge/index.md` 中指向本 researcher-only review 的連結；沒有改寫任何方法知識、主題文件或 package 邊界。上表的 `9d519600...` 是 E1b／E1c／E1d-1 執行時的 historical manifest，保留作為當時 evidence。清理後的 current package hash 為：

| File | Current SHA-256 |
| --- | --- |
| `knowledge/index.md` | `a9bf7c4f052a44ab75f02e9025e74d30774dc7a015a2234b6be5f3ef9f54f9fd` |
| `knowledge/semantic.md` | `65a9f6e1edc3e91f475904dc59892ab5125cde8018cb476a1a574565660bfc83` |
| `knowledge/representation.md` | `b8492bb5bb371072c874549123931a6be97ab800b58d79c851a2e0b758d2aea3` |
| `knowledge/construction.md` | `113adeccc9ba4ca772e348af8f50171d2daa027394b56191c284221300e8c6d0` |
| `knowledge/composition.md` | `5e3cc51b3a14aa6e8156239bb12095b15eb5b17b762877c76f8f44b7264df7a1` |
| `knowledge/sequence.md` | `4e76f3fa54786872c3c5780e239a4430097719d294663c4b0beecf19312e4c0e` |
| `knowledge/verification.md` | `5ad3786d8f2dad7a74523a7ca03e0f5f3b6368a299da5efe611c30491767d7fc` |

The authoritative current manifest is [`run-manifest.md`](./run-manifest.md). This delta does not change the original Execution Gate decision or authorize a run.
