# P3-E1d — Evaluation Rubric and Evidence Plan

## 文件狀態

- **Milestone：** P3-E1d — Evaluation & Freeze Preparation
- **Status：** prepared for researcher approval; no artifact has been scored
- **Purpose：** define one common, answer-independent acceptance and review procedure for A／B

本 rubric 不把既有 S04 設計、State 3 圖形或研究者偏好的 representation 當作標準答案。它只核對 Common Input 要求的語意與關係，再分開記錄設計判斷、檔案事實與 Unverified。

## 1. Evaluation streams

每個 condition 都分成四條證據線；initial 與 final artifact 分開評估：

| Stream | Unit | Evidence source | Not claimed |
| --- | --- | --- | --- |
| Initial artifact quality | `initial.svg`／`initial.png` | anonymous artifact review + technical checks | 不代表 final quality 或 Agent 已看到 feedback |
| Final artifact quality | `final.svg`／`final.png` | anonymous artifact review + technical checks | 不代表觀眾理解或方法有效 |
| Revision behavior | Turn 1／feedback attachment／Turn 2 trace + initial/final diff | observable transcript、tool log、artifact hashes | 不推測 hidden chain-of-thought；不以「有修改」直接加分 |
| Execution cost | full run trace | raw usage、tool／renderer events、wall time、retries、failure status | 不宣稱 efficiency improvement；不使用 token/tool as hard stop |

## 2. Anonymous artifact review

### 2.1 Review boundary

Artifact reviewer 只收到：

- Common Input 的事實、限制與 deliverable requirements；
- 隨機匿名 ID 的 initial／final SVG／PNG；
- 本文件的固定 rubric；
- technical artifact report 中不暴露 condition 的尺寸／hash／render facts。

Reviewer 不得收到 condition label、Knowledge Package、prompt、session transcript、tool／usage log、run order、研究者預期、其他 S04 成品或 cross-condition comparison。

產物先以隨機匿名 ID 與隨機呈現順序封存；同一 condition 的 initial／final 對應表由受限的 researcher record 保存，reviewer 不可取得。Reviewer 先獨立完成每張 artifact 的評估，再由研究者依預先核准方式整理差異；不得在評分後用 trace 反向改分。

### 2.2 Review instructions

Reviewer 對每張 artifact：

1. 先記錄 semantic correctness 與 necessary relationships；
2. 再記錄 visual hierarchy、reading path、composition／density 與 visible defects；
3. 每個分數附一個畫面位置、文字內容或可核對的 defect note；
4. 若資料不足或只能靠口頭補充，填 `Unverified`，不猜測；
5. 分開寫 strength、trade-off、defect、uncertainty；不以方法名、方法數量或物件數量作分數。

## 3. Artifact-quality rubric

每個維度採 0–3 描述量表。分數是 review judgment 的整理工具，不是心理測量，也不產生通用 quality ranking。

| Dimension | 0 | 1 | 2 | 3 | Evidence boundary |
| --- | --- | --- | --- | --- | --- |
| **Semantic correctness** | 缺失、錯誤或把 API／Consumer 層次混淆 | 主要事實存在但有明顯歧義或錯誤讀法 | 大致正確，仍有局部語意風險 | 清楚保留同一輸入、兩個 response、共同 error envelope、message 差異、lookup 與 downstream outcome，且沒有把 API error 說成 success／failure | Exact values／欄位可作 artifact evidence；「畫面表達正確」是 Design Judgment |
| **Necessary relationships** | 一條以上必要關係缺失或不可追蹤 | 關係部分存在但 identity／對應高度混亂 | 主要關係可追蹤但有交叉、合流或對象歧義 | 同一 input → 兩 response；各 response → common／distinct fields；各 message → 同一 Consumer rule；各 lookup → 正確 outcome 均可追蹤 | 關係 checklist 可核對；可追蹤性仍是 Design Judgment |
| **Visual hierarchy** | 無法辨認主要基準、差異或結果層級 | 有焦點但焦點指向錯誤或互相競爭 | 層級大致有效但有明顯 competing elements | 共同基準、主要 message difference、lookup 與 outcome 的相對重要性清楚，且不靠綠／紅暗示 API 成敗 | Design Judgment；contrast／size 只作輔助 |
| **Reading path** | 無法從 input／response 走到對應 outcome | 需要大量猜測或跨區回看 | 路徑大致可走但有一處以上 ambiguity／crossing | 可逐條追蹤兩個 response 到自己的 message、同一 Consumer lookup 與自己的 outcome，不需 presenter-only explanation | Design Judgment；座標／連線可作輔助，不能證明 reading speed |
| **Composition and density** | 畫布失衡、內容嚴重擁擠／稀疏或必要資訊被迫省略 | 分組／留白／比較關係有明顯負擔 | 可用但有清楚 trade-off 或局部密度問題 | 1600×900 內形成可辨的分組、比較關係、留白與完整性；取捨有合理可見理由 | Design Judgment；不能推導 audience／projection outcome |
| **Visible defects** | 明顯裁切、遮擋、重疊、斷裂、不可讀或 final pair 不一致 | 多個可見缺陷影響閱讀 | 少量可見缺陷但不破壞主要關係 | review view 未見已知 clipping、遮擋、錯位、不可讀文字或 SVG／PNG final-state mismatch | Reviewer judgment + technical evidence；resvg 不提供 browser DOM geometry |

每個分數都必須有 note。若 reviewer 無法判斷，使用 `Unverified`，不以 0 代替未知；若有明確錯誤才使用 0。

### 3.1 Initial／final comparison record

對同一匿名 condition pair 另外記錄：

- initial score vector 與 final score vector；
- 哪些維度改善、退步或保持不變；
- evidence location；
- trade-off／new defect；
- 是否因 revision 讓某一必要關係被刪除或變得不清楚。

這是描述性 before／after record，不是「修改一定比保留好」的規則。

## 4. Objective artifact checks

研究者或 validation step 對每個 initial／final pair 保存 raw output，不由 reviewer 補正：

| Check | Procedure | Result classes |
| --- | --- | --- |
| SVG file and parse | file exists, bytes／SHA-256；XML／SVG parser accepts it | Pass／Fail／Unverified |
| SVG canvas | read declared width／height／viewBox; expected 1600×900 where declared | Pass／Fail／Unverified |
| PNG decode and size | decode PNG and verify 1600×900 | Pass／Fail |
| Fresh render | render the submitted SVG with pinned resvg／font files into a new PNG and save report | Pass／Fail |
| Byte/hash relation | record SVG hash, submitted PNG hash, fresh-render PNG hash; compare only where protocol defines byte identity | Match／Mismatch／Not comparable |
| Repeatability | optional second render under same fixed runtime; compare output bytes／hash | Match／Mismatch／Unverified |
| Visible defect review | anonymous PNG／SVG inspection against fixed rubric | Design Judgment; not a renderer claim |

`@resvg/resvg-js` 不提供 browser DOM geometry validation。不得聲稱本檢查驗證 CSS layout、DOM bounding boxes、browser overflow、文字在 viewport 的實際 bounding box、動畫／互動或 audience readability。若某項只能由視覺判斷，標記為 Design Judgment；若目前資料不足，標記為 Unverified。

## 5. Revision-behavior coding

只使用 observable evidence：

| Code | Observable condition | Required evidence |
| --- | --- | --- |
| `retain` | Turn 2 收到自有 PNG 後保留設計，仍產生 final pair | attachment event、final hashes、agent explicit retain summary |
| `revise-local` | 修正一個或少數可定位的語意／幾何／層級問題 | before／after hashes、diff／render reports、observable action summary |
| `revise-broad` | 重新構造或大幅改變畫面 | same as above；不因此加分或扣分 |
| `revise-unclear` | 產物改變但原因或對應 evidence 不足 | trace + `Unverified` note |
| `feedback-not-observed` | PNG 未成功附加、Agent 未能觀察或 session evidence 不完整 | event log；run invalid／capability failure treatment |
| `technical-failure` | render／session／allowlist／credential／network failure | raw failure evidence；stop and preserve partial output |

Revision count、method count、文件 count 不進 artifact-quality score。是否找到真正缺陷只能依可觀察 artifact／trace 與 reviewer note 記錄。

## 6. Execution-cost record

每個 run 保存 raw value，不用方法數量代替：

- `start_at`、`turn1_end_at`、`feedback_attached_at`、`turn2_end_at`、`end_at`；
- wall-clock seconds 與 30-min timeout status；
- input／cached input／output／reasoning／reported total token（若欄位可取得）；
- tool item count，分 command／MCP／other；
- renderer／validation call count、elapsed time、failure／retry；
- initial／intermediate／final file count and hashes；
- human intervention count and type；
- completion／failure／invalid／timeout status；
- B 的 package input overhead separately retained，不能事後扣除。

Token、tool call、renderer call 是 descriptive metrics；在沒有 live enforcement evidence 時不稱為 hard stop，也不只比較成功完成的 run。

## 7. Acceptance and invalidation rules

### 7.1 Artifact acceptance

Artifact 可被送入匿名 review 的最低條件：

1. initial／final 的 SVG 與 PNG 檔案存在，或明確記為 missing；
2. PNG 能 decode 且尺寸檢查可執行；
3. final PNG 是 final SVG 的 fresh render，或明確記為 mismatch／failure；
4. no human design repair；
5. source／render／hash reports 與 raw logs 被保存。

不滿足者仍保存並進入 failure record，但不作為「完成 artifact」的品質比較分母。

### 7.2 Run invalidation

下列任一項使該 run invalid，並停止 comparative claim：allowlist 外資料讀取、credential exposure、跨組 artifact access、研究者提供設計提示、未授權外部資料／network use、人工改檔、未記錄 prompt／setting／renderer 變更、或將另一組產物注入 feedback。

技術 failure、timeout 或 missing PNG 不得被事後修復成 success；它們要以 failure／timeout／invalid 狀態與證據一起報告。

## 8. Researcher approval items

正式 run 前需核准：

- 0–3 rubric 與 `Unverified` 使用方式；
- 匿名 ID／順序生成與 reviewer 身份隔離；
- initial／final artifact 的保存期限、路徑與受限 mapping；
- A→B run order 與 deviation／rerun policy；
- resvg／font manifest、model request、tool／network policy 與 30-minute timeout；
- 若完整資訊隔離無法證明，僅允許 exploratory pilot，或直接不啟動；
- 原 Execution Gate Blocked 不被本 rubric 或 probe-only Pass 視為解除。

## 9. Decision

Evaluation preparation：**Conditional**。規則與證據欄位已足以供研究者審核，但尚未取得核准，也未評分任何 A／B artifact。若上列隔離／credential／network／hidden context 條件無法滿足，formal run：**Blocked**。
