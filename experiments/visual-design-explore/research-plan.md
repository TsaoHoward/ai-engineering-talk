# Visual Design Method Research Plan

> **目前進度：** Phase 1 與 Phase 2 已完成；Phase 3 已完成 P3-E0、P3-E1a Common Input Preparation、P3-E1b Knowledge Package Preparation、P3-E1c Execution Environment feasibility review、P3-E2 A — Baseline、P3-E3 B — Knowledge-guided 的一次失敗執行，以及新的 manual exploratory pair、E4 anonymous review 與 comparative analysis。P3-E1d-1 Execution Gate 的原 decision record 仍判定 **Blocked**；P3-E1d-1a Minimal Visual Feedback Probe 已在 dummy-only fresh agent session 以 resvg 完成最小 visual feedback loop，但不解除 nested execution、Agent network policy、credential boundary、token／tool hard budget 與 hidden context 等 blocking gaps。E4 結果僅為受 protocol deviations 限制的 exploratory descriptive record，不宣稱 Knowledge Package 的因果效果、普遍優劣或效率改善；不進入 E5，也不修改正式簡報。詳見 [`knowledge-guided/execution-gate.md`](./knowledge-guided/execution-gate.md)、[`knowledge-guided/visual-feedback-probe.md`](./knowledge-guided/visual-feedback-probe.md)、[`knowledge-guided/freeze-approval-record.md`](./knowledge-guided/freeze-approval-record.md)、[`knowledge-guided/e4-comparative-analysis.md`](./knowledge-guided/e4-comparative-analysis.md) 與 [`knowledge-guided/e4-findings.md`](./knowledge-guided/e4-findings.md)。

## 1. 研究目的

建立可由 Agent 與設計者共同使用的視覺設計方法，確認不同設計工作的責任邊界、適用條件、產物依賴及驗收方式。

研究以實際設計問題為出發點，不追求建立完整的設計學分類體系，也不預先假定所有設計工作都需要獨立拆分。

## 2. 研究基準

- Baseline commit：`77c4542`
- Branch：`experiment/visual-design-explore`
- Draft PR：#21
- 方法基準：`design-methods.md`
- 實驗回顧：`method-evaluation.md`
- 既有研究案例：S04 Order API message contract

Phase 1 的既有產物作為研究基準，不要求重新執行或修改。

## 3. 研究階段

| Phase | 主題 | 研究目的 |
|---|---|---|
| 1 | Method Exploration | 辨識設計問題並探索局部方法（已完成） |
| 2 | Boundary Consolidation | 確認仍需分離的工作責任 |
| 3 | Method Integration（先導：Knowledge-guided Feasibility Pilot） | 在不建立固定 Workflow 的前提下，控制是否提供設計方法知識，觀察 Agent 自主視覺設計的可行性與初步差異 |
| 4 | Cross-case Validation | 確認方法的適用範圍與限制 |
| 5 | Method Engineering | 建立方法選擇、工具及 Skill |

本計畫只核定 Phase 2 的執行範圍。Phase 3–5 為暫定研究方向，其具體內容須於各階段開始前另行確認。

## 4. Phase 2：Boundary Consolidation

### 4.1 研究問題

| ID | 研究對象 | 核心問題 |
|---|---|---|
| P2-A | Information Design / Semantic Model | 資訊選擇、抽象與優先級是否需要獨立處理？ |
| P2-B | Visual Representation / Graphic Construction | 表示策略與具體圖形構造是否需要分離？ |
| P2-C | Visual Encoding / Visual Treatment | 語意編碼與視覺外觀處理是否需要分離？ |

三項研究統一沿用 S04 案例及既有產物。

### 4.2 實驗結構

每項實驗包含：

1. **Boundary Definition**：定義研究問題、責任邊界與固定條件。
2. **Controlled Experiment**：控制其他變數，比較目標設計變數。
3. **Comparison**：檢查責任獨立性、依賴關係與拆分成本。
4. **Decision**：形成拆分、合併或延後的結論。

各項實驗的具體操作方式與驗收條件，於執行前單獨確認。

### 4.3 拆分判定標準

- 責任獨立性：是否處理不同的設計問題？
- 變數獨立性：是否能在維持其他條件下獨立調整？
- 產物獨立性：是否能提供具有下游用途的產物？
- 驗收獨立性：是否具有可區分的驗收標準？
- 拆分效益：是否能降低複雜度、重工或控制成本？

概念上的差異不足以單獨構成拆分理由。

實驗允許以下三種結論：

- **Separate**：具有獨立處理價值。
- **Retain**：維持既有方法或責任歸屬。
- **Defer**：現有證據不足，暫不決定。

## 5. Scope Control

| 維度 | 限制 |
|---|---|
| 研究案例 | 固定 S04 |
| 研究問題 | P2-A、P2-B、P2-C |
| 拆分深度 | 一層，不遞迴拆分 |
| 實驗輪次 | 原則上每項一輪 |
| 比較規模 | 原則上每項兩個候選 |
| 產物 | 優先重用既有文件與圖形 |
| 新發現 | 記入 Backlog，不自動展開 |
| 正式簡報 | 不修改 |
| Runtime | 不實作 |
| Skill / Workflow | 不建立 |
| Visual Refinement | 限研究問題所需程度 |

若實驗需要超出上述限制，應停止並重新確認範圍，不得自行擴張研究。

若現有證據已足以回答研究問題，可以省略重複的實驗操作。

## 6. Evidence Requirements

研究結論須區分：

- **Artifact Evidence**：可由產物、原始碼或量測直接核對。
- **Design Judgment**：設計者或 Agent 的質性判斷。
- **Unverified**：現有證據尚不足以回答的問題。

不以局部實驗成功推導整體方法有效，也不以圖形數量、文件數量或視覺簡潔程度直接判定設計品質。

## 7. Research Backlog

| 主題 | 可能的處理時機 |
|---|---|
| Topology / Layout / Routing | 構造與構圖整合；比較同一 Representation Strategy 下的多種 Construction，以及有／無 Representation Specification 的成本、品質與重工差異 |
| Typography | 文字層級與可讀性研究；檢查視覺屬性對可讀性的影響 |
| Motion & Timing | 連續畫面與動態轉換 |
| Visual System | 跨畫面共用需求；控制 Encoding／Treatment 的反向變數，並研究視覺屬性對感知 Weight、分組與可讀性的影響 |
| Presentation Context | 實際呈現與觀眾驗證；包含觀眾理解、投影效果與跨案例有效性 |
| Method Selection | 整合與跨案例驗證後；評估 Information Design 的跨案例適用性、abstraction／priority 效益，以及整體方法使用成本與效益 |

Backlog 僅記錄潛在研究問題，不代表已核定的工作。

## 8. Phase 2 Exit Criteria

- [x] P2-A、P2-B、P2-C 均已形成研究結論。
- [x] 每項均有 Separate、Retain 或 Defer 判定。
- [x] 已確認相關方法的責任、必要輸入與預期產物。
- [x] 已記錄拆分成本、限制與未解決問題。
- [x] 已依研究結論更新 `design-methods.md`。

### Exit Criteria 核對

| Criteria | 可追溯證據 | 狀態 |
|---|---|---|
| P2-A、P2-B、P2-C 均形成研究結論 | [`information-design.md`](./studies/s04/information-design.md#62-p2-a-結論)、[`representation-study.md`](./studies/s04/representation-study.md#7-boundary-decision)、[`visual-encoding-study.md`](./studies/s04/visual-encoding-study.md#52-conceptmethodartifact-decision) | Completed |
| 每項有 Separate、Retain 或 Defer 判定 | 三份研究文件的 Boundary Decision，以及本計畫第 10 節的 Milestone Status | Completed |
| 責任、必要輸入與預期產物已確認 | `design-methods.md` 第 1、2、6.2 節的責任表、方法索引與輸入／產物表 | Completed |
| 拆分成本、限制與未解決問題已記錄 | 三份研究文件的 limitations／evidence boundary、`design-methods.md` 第 6.3 節與本計畫第 7 節 Backlog | Completed |
| `design-methods.md` 已依研究結論更新 | `design-methods.md` 第 6 節 Phase 2 Boundary Consolidation 與第 5 節證據索引 | Completed |

達成上述條件後即結束 Phase 2。

Backlog 尚有未解決問題，不構成延長 Phase 2 的理由。

## 9. Phase 2 Closeout Summary

Phase 2 實際完成 S04 單一案例上的三項責任邊界研究與本次方法目錄整合：P2-A Information Design、P2-B Visual Representation／Graphic Construction，以及 P2-C Visual Encoding／Visual Treatment。沒有重新執行既有實驗，也沒有把局部產物改寫成新的 Workflow。

三項 Method-level 結論如下：

- **P2-A：Retain。** 保留 Communication Framing、Information Abstraction 與粗粒度資訊優先的概念責任；Semantic Model 維持案例事實與必要語意的 SSOT，Information Allocation 維持狀態、揭露順序及畫面／講者／補充分配。不建立獨立 Information Design 階段或長期文件契約。
- **P2-B：Defer（Method-level）。** Representation 與 Graphic Construction 的概念責任可分開，Representation Specification 與 Handoff Record 具有已核對的本案例交接價值；保留 G1、G2、G3，不宣稱每次都應拆成獨立方法。
- **P2-C：Encoding Retain／Treatment Defer（Method-level）。** Visual Encoding 的概念責任與既有 G1／G2／C2 產物保留；Visual Treatment 可在固定 mapping、identity、geometry 與必要 Weight 條件下作既有 Composition／Critique 的受控局部變數，但不建立獨立 Treatment Workflow。

本輪新增或明確化的概念責任包括：communication framing 與 abstraction guard、Representation 的 semantic mapping／shared／independent identity／interpretation constraints、Construction 的局部幾何與交接決策、Encoding 的視覺屬性—語意 mapping，以及 Weight／Treatment 可能跨責任耦合的限制。已確認的交接價值集中在 Representation Specification 與 Handoff Record 的 inherited decisions、construction decisions、handoff gaps 區分；不延伸為固定產物契約。

證據仍受單一 S04 案例、每種 Representation Strategy 各一個 Construction、單一 Treatment Variant、沒有觀眾／投影／跨案例測試，以及沒有有／無規格或獨立方法成本／品質對照的限制。觀眾理解、感知 Weight、分組、可讀性、跨案例適用性與整體方法效益均保留為 Deferred／Backlog，不宣稱已驗證。

**Phase 2 結束狀態：Completed。** 所有 Exit Criteria 均已由實際研究文件與 `design-methods.md` 的整合內容核對完成；Phase 3–5 維持原先暫定方向，未在本輪規劃具體實驗、流程或交付物。

## 10. Execution Control

| Milestone | 工作 | Status |
|---|---|---|
| P2-0 | Research Plan | Completed |
| P2-A | Information Design | Completed — Retain |
| P2-B | Visual Representation | Completed — Defer（Method-level） |
| P2-C | Visual Encoding / Treatment | Completed — Encoding Retain / Treatment Defer（Method-level） |
| P2-R | Method Consolidation & Closeout | Completed |

每次只執行一個已確認的 Milestone；P2-R 已完成，完成後停止並提交審查。

維持 Draft PR #21，不自動合併、不自動進入下一個 Milestone。

## 11. Phase 3 先導實驗定位與進度

Phase 2 的結論是方法責任與邊界的整理，不是固定 Method Integration Workflow。Phase 3 因此先以控制變數的 feasibility pilot 開始：在相同 S04 State 3 設計任務、案例事實、工具、模型與執行條件下，比較不額外提供本研究 Design Knowledge 的 A Baseline，與額外提供受邊界控制的 Knowledge Package、但不強制方法選擇或執行順序的 B Knowledge-guided。

本階段第一輪只各執行一次，目的限於確認隔離、可比性、紀錄與評估流程是否成立，以及描述性觀察可能的初步差異。它不宣稱方法有效、品質改善、成本改善或跨案例通用性；既有 Phase 1／2 研究結論與 S04 既有產物不被改寫成實驗答案。

### Phase 3 Milestone Status

| Milestone | 工作 | Status | 範圍界線 |
|---|---|---|---|
| P3-E0 | Experiment Definition | **Completed** | 已定義 Common Input、Knowledge Boundary、Execution Isolation、Evaluation、Feasibility Criteria；不執行 run。 |
| P3-E1 | Knowledge & Input Preparation | **Completed — revised exploratory protocol approved for A; formal A/B remains blocked** | E1a 已完成 Common Input；E1b 已完成 Knowledge Package、quality／leakage review 與 package checksum；E1c 已完成環境 feasibility review；E1d-1 仍為 Blocked；本輪完成 freeze、approval record 與 A-only execution authorization。 |
| P3-E1a | Common Input Preparation | **Completed** | 已建立 [`common-input.md`](./knowledge-guided/common-input.md)、研究者專用 [`common-input-review.md`](./knowledge-guided/common-input-review.md)，並記錄 Common Input SHA-256；本輪不宣告整個實驗輸入凍結。 |
| P3-E1b | Knowledge Package Preparation | **Completed** | 已建立 [`knowledge/`](./knowledge-guided/knowledge/) 下的 Agent-facing Knowledge Package、研究者專用 [`knowledge-review.md`](./knowledge-guided/knowledge-review.md)，完成 Knowledge Quality Review、Solution Leakage Review 與逐檔 SHA-256；不包含 execution environment。 |
| P3-E1c | Execution Environment | **Completed with gaps** | 已核對 Codex／Playwright／Chromium／font、renderer、PNG observation、JSONL usage／tool events，並以 dummy namespace 實測 allowlist isolation；原生 nested sandbox、Agent tool network deny、token／tool hard stop 與 host hidden context 尚未完全可控，詳見 [`execution-environment.md`](./knowledge-guided/execution-environment.md)。 |
| P3-E1d-1 | Execution Gate | **Completed — Blocked** | 已在不使用 S04／Common Input／Knowledge Package 的 dummy task 上驗證 sentinel、fresh session、Agent SVG creation、JSONL evidence 與外層 direct renderer；安全 Agent-native renderer 仍因 Chromium `SIGTRAP` 失敗，沒有同 session PNG observation／after artifact，且 nested hidden paths 與 network／credential boundary 未完成，詳見 [`knowledge-guided/execution-gate.md`](./knowledge-guided/execution-gate.md)。 |
| P3-E1d-1a | Minimal Visual Feedback Probe | **Completed — Probe Pass; Gate remains Blocked** | 以固定 `@resvg/resvg-js@2.6.2` 排除 Chromium dependency，在 dummy-only fresh agent session 完成 before SVG → PNG → same-session image observation → after SVG → PNG；不修改原 E1d-1 Blocked decision，也不代表 safe CLI initialization、完整隔離、budget 或正式 A/B 已通過，詳見 [`knowledge-guided/visual-feedback-probe.md`](./knowledge-guided/visual-feedback-probe.md)。 |
| P3-E1d | Evaluation & Freeze | **Completed — revised exploratory protocol approved for A only** | 已完成 freeze、approval record 與 current package manifest；接受 hidden context、完整 file isolation、Agent network／credential boundary 的 exploratory limitations；原 E1d-1 Blocked 保留。 |
| P3-E2 | Baseline Run | **Completed — exploratory A only** | A 完成兩個 turn、mechanical self-PNG feedback、initial/final artifacts 與 objective checks；Agent 選擇 retain。未執行 B、評分或比較；紀錄見 [`knowledge-guided/runs/p3-e2-a/`](./knowledge-guided/runs/p3-e2-a/)。 |
| P3-E3 | Knowledge-guided Run | **Completed — technical failure / invalid** | 已啟動一個 fresh `multi_agent_v1` B session；Turn 1 將產物寫入既有 A archive path，觸發 workspace／condition contamination stop。未附加 PNG、未進入 Turn 2、未重跑；failure evidence 見 [`knowledge-guided/runs/p3-e3-b/`](./knowledge-guided/runs/p3-e3-b/)。 |
| P3-E4 | Comparative Evaluation | **Completed — exploratory anonymous review and comparative analysis** | 已封存 anonymous review、PNG observation、technical facts 與 raw execution evidence；A/B 只作描述性分析，保留 ceiling effect 與既有 protocol deviations，不作 causal claim。 |
| P3-E5 | Replication Decision | Pending | 尚未決定 replication。 |

P3-E0 的完整規格、隔離污染檢查、可控制／可記錄／無法完全控制的條件、相同預算原則、Artifact Quality／Design Behavior／Execution Cost 評估，以及尚未決定的實驗條件，均記錄於 [`knowledge-guided-experiment-plan.md`](./knowledge-guided-experiment-plan.md)。該 E1d freeze 與 A-only approval milestone 的實際紀錄位於 [`final-experiment-protocol.md`](./knowledge-guided/final-experiment-protocol.md)、[`evaluation-rubric.md`](./knowledge-guided/evaluation-rubric.md)、[`run-manifest.md`](./knowledge-guided/run-manifest.md)、[`freeze-approval-record.md`](./knowledge-guided/freeze-approval-record.md)、[`initial-prompt.md`](./knowledge-guided/initial-prompt.md) 與 [`feedback-prompt.md`](./knowledge-guided/feedback-prompt.md)。不能以 Common Input／Knowledge Package checksum、probe-only renderer success 或本次 A artifact success 代替 original Execution Gate 的 Blocked decision、完整 isolation 或 formal A/B authorization；該 approval milestone 只完成 A，未在其範圍內啟動 B／E4。

### P3-E1d decision summary

| Decision surface | Status | Reason |
|---|---|---|
| Protocol candidate | **Approved for exploratory A only** | 30-minute observation boundary、resvg 2.6.2、兩 turn、mechanical self-PNG feedback、no human design intervention 與 no automatic rerun 已核准；token／tool／renderer call 僅事後量測，平台未提供 OS hard timeout。 |
| Evaluation preparation | **Deferred to E4** | initial／final quality、revision behavior、execution cost 分開，匿名 0–3 rubric 與 evidence boundary 保留；本輪不執行 reviewer、評分或比較。 |
| Formal A/B authorization | **Blocked** | 原 E1d-1 Gate 必須保留；完整 isolation、Agent network deny、credential boundary、hidden context／model comparability 與 protocol revision approval 尚未成立。 |

## 12. P3-E3 執行方式修訂（人工 top-level Session exploratory pilot；方法已核准，尚未執行）

P3-E3 的 `multi_agent_v1` B run 因 workspace／condition contamination 判定 technical failure／invalid，既有 A archive 與 invalid B archive 均保留；failure diagnosis 見 [`knowledge-guided/runs/p3-e3-b/failure-diagnosis.md`](./knowledge-guided/runs/p3-e3-b/failure-diagnosis.md)。本項記錄已核准的執行方式修訂，不把方法核准當成已完成的實驗或新的 execution gate。

### 修訂候選

- 停止使用 `multi_agent_v1` 作為本輪設計實驗的執行機制。
- 已核准改以人工啟動兩個獨立、頂層、fresh Codex Session 的 exploratory pilot；每個 Session 由 controller 在送出 frozen initial prompt 前，核對絕對 workspace、`pwd`、input manifest、renderer／font checksum 與空白 output。
- A／B workspace 已在研究 repository 外準備，但本項只完成 preparation，沒有啟動 Session、沒有執行 A/B，也沒有開始 E4。操作文件見 [`knowledge-guided/manual-top-level-session-pilot.md`](./knowledge-guided/manual-top-level-session-pilot.md)。
- 只保留既有 Common Input、共用 prompt、resvg runtime、固定字體與七份已凍結 Knowledge Package；不修改設計任務、Knowledge Package 或評估標準。
- Turn 2 若日後獲得獨立授權，只能把該 workspace 自己產生的 `initial.png` 機械式附加到同一個 top-level Session，再送出 frozen feedback prompt；不能補充缺陷描述、分數、方法建議或另一組資訊。

### 既有研究限制仍然有效

人工 top-level Session 不等於已證明的 sandbox、native workspace binding 或完整 filesystem isolation。Session 的 hidden context、實際 cwd／tool policy、network／credential boundary、model alias／reasoning／service setting、usage／tool trace 與完整 wall-clock evidence 仍可能是 Unverified 或 Unavailable；cwd 核對只能證明當下可觀察位置，不能單獨證明隔離。額外 Knowledge Package 的 context／token overhead 仍屬 B 的 treatment 成本，不能事後刪除。

因此本候選若日後被授權，也只能作 exploratory pilot；單一 S04 案例、每條件一次、沒有觀眾／投影／跨案例／replication evidence 的限制仍然存在。若發現輸出落在 workspace 外、跨組污染、未授權資料存取、credential exposure、無法證明同一 Session 附圖，或任何 renderer／input checksum 不符，必須保存 failure evidence 並停止，不自動重跑、不進入 E4。

**本節狀態：Execution method approved — pilot not executed in this turn.**

## 13. P3 Manual A/B Archive Closeout & E4 Review Preparation

本輪只處理新的 manual exploratory pair：`p3-manual-a` 與 `p3-manual-b`。兩者已分別封存於 [`knowledge-guided/runs/p3-manual-a/`](./knowledge-guided/runs/p3-manual-a/) 與 [`knowledge-guided/runs/p3-manual-b/`](./knowledge-guided/runs/p3-manual-b/)；原 P3-E2 Baseline、P3-E3 Invalid Run 與 Execution Gate Blocked 紀錄保留，未納入本輪比較，也未被覆寫。

兩組 artifact-level technical checks 均完成：input／Knowledge Package、renderer／resvg／font checksum、SVG parse、PNG decode、1600×900 尺寸、report hash alignment、fresh-render repeatability 均有紀錄。A 的 initial／final source 與 PNG 不同，observable decision 為 `revise`；B 的 initial／final source 與 PNG 相同，observable retry decision 為 `retain`。B 第一次 Turn 2 中斷、retry、stderr 與 exit code 均分開保存；retry 不被描述為原始兩-turn protocol 無偏差完成。

本輪保留的主要限制包括：Agent renderer reports 使用 Node `v24.15.0`，而 prepared manifest 宣告 `v22.22.0`；supplied JSONL 沒有 machine-readable image attachment event；hidden directory、完整 OS-level isolation、network／credential boundary、model／reasoning／service settings 與完整 wall-clock evidence 未被證明；usage scope 不能確認為 per-turn 或 cumulative。詳見 [`knowledge-guided/manual-pair-protocol-deviations.md`](./knowledge-guided/manual-pair-protocol-deviations.md) 與 [`knowledge-guided/manual-pair-observable-behavior.md`](./knowledge-guided/manual-pair-observable-behavior.md)。

E4 reviewer package 已在研究 repository 外的 `/tmp/p3-e4-reviewer.XrljfY` 執行完成，reviewer 只收到 Common Input、凍結 evaluation rubric、四個隨機匿名 artifact instances 與 condition-neutral technical facts。研究者專用 mapping 未放入 reviewer workspace；review output、PNG observation、technical facts、raw JSONL／stderr 已封存於 [`knowledge-guided/e4-review-archive/`](./knowledge-guided/e4-review-archive/)。研究者在封存與 hash verification 後才解除匿名，並依原 rubric 完成 [`knowledge-guided/e4-comparative-analysis.md`](./knowledge-guided/e4-comparative-analysis.md) 與 [`knowledge-guided/e4-findings.md`](./knowledge-guided/e4-findings.md)。

### P3 Manual Closeout Status

| Item | Status | Boundary |
|---|---|---|
| Manual A/B archive closeout | **Completed — exploratory only** | 新 run ID；不納入舊 run；不作品質結論 |
| Technical validity | **Unverified** | Artifact checks pass；runtime、attachment、完整 isolation evidence 不足 |
| Exploratory comparability | **Conditional** | 同一 manual method／observed runtime，但 B retry 與 isolation/runtime deviations 限制解釋 |
| E4 anonymous review and archive | **Completed — exploratory only** | 四個匿名 instances 已按隨機順序審查；review outputs、PNG observation、technical facts、raw JSONL／stderr 與 hashes 已封存；B duplicate-content limitation 已保留 |
| E4 comparative analysis | **Completed — descriptive only** | 23/24 rubric cells 滿分造成 ceiling-effect limitation；A local revise、B retain 與 Knowledge access 分別記錄；不作 causal claim |

原 Execution Gate 仍為 **Blocked**；E4 closeout 不授權 formal A/B causal claim、replication 或下一個 execution phase。P3-E5 維持 Pending，並在本輪完成後停止。

## 14. P3-E4 Comparative Analysis and Findings

P3-E4 已完成新的 manual exploratory pair 的 anonymous artifact review、researcher-side unblinding、comparative analysis 與 findings closeout。四個匿名 artifact 均通過保存的 technical artifact checks；reviewer 實際查看四份 PNG，依原 0–3 rubric 產生 24 個 score cells，其中 23 項為 3、1 項為 2，總分 71/72。沒有修改 rubric 或重新評分。

解除匿名後的描述性結果為：A initial `17/18`，final `18/18`，observable behavior 為 local `revise`；B initial／final 均 `18/18` 且 bytes identical，observable retry behavior 為 `retain`。B 的 Knowledge Package availability 與 Turn 1 讀取七檔有 evidence，但沒有證據足以把 package 對任一 artifact choice、quality 或 behavior 差異作因果歸因；A 已證明 baseline 本身具備完成此案例所需的基本設計能力。

本輪主要限制包括 Node runtime mismatch、未出現 machine-readable PNG attachment event、B Turn 2 interruption／same-session retry、完整 isolation／network／credential boundary、hidden context、usage scope 與 wall-clock evidence 未被證明。23/24 滿分顯示可能存在 ceiling effect；該觀察被記錄為 evaluation sensitivity limitation，不修改 rubric。

**P3-E4 結束狀態：Completed — exploratory anonymous review and descriptive comparative analysis.** 原 Execution Gate 的 **Blocked** decision 保留；不宣稱 Knowledge Package 的因果效果、普遍優劣或效率改善，不進入 P3-E5／E5，不修改正式簡報。
