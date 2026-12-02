# Critique 與 Artifact Verification

## Critique

### Problem

Critique 用來找出設計判斷、語意表達、視覺層級、密度、mapping、投影風險與取捨；它是形成性檢查，不是觀眾理解的真值，也不取代檔案事實核對。

### Applicability

在草稿、representation／construction variant、完整 composition 或 sequence 交付後適用。當問題涉及「觀眾可能如何理解」時可以提出風險；若要宣稱實際理解、閱讀速度、投影效果或方案優劣，需另行取得相應測試資料。

### Input

- 實際觀看的 rendered PNG／畫面，以及必要時的 SVG source。
- Semantic Model、Information／Sequence constraints、Communication objective 與 evidence boundary。
- 本輪要檢查的 scope；不要把未檢查的整體品質當成結論。

### Method

1. 逐項記錄 **Observation**：畫面或 source 中直接可見的現象。
2. 記錄 **Impact**：它如何影響語意、層級、密度、路徑、交付或可能的觀眾判讀；涉及觀眾反應時明示為推論。
3. 分類為 Preference、Trade-off、Defect 或 Uncertainty；不要用單一總分取代問題定位。
4. 至少檢查 semantic expressiveness、visual hierarchy、composition、information load、presentation suitability、visible defects；Sequence 再加 understanding progression、information timing、object continuity、attention transition。
5. 對每個缺陷或取捨指出保留的優點、下游影響與尚未驗證事項。若檔案事實有疑問，交給 Artifact Verification 核對。
6. 需要比較時保持相同 scope 與判準；不要由「有獨立 reviewer」自動推論可靠或統計獨立。

### Output

有 Observation／Impact／Classification 的 critique record、保留項目、trade-off、blocker／non-blocker 判定與 open questions。它可以是短記錄，不必為每個方法產生獨立報告。

### Verification

- 每一項判斷能回到實際畫面、source 或明確的語意限制。
- Artifact Evidence、Design Judgment、Unverified 分開標註。
- 沒有把「無溢出」「元素較少」「對比合格」寫成「觀眾看懂」「焦點正確」或「方法有效」。
- 若 critique 聲稱 PNG／SVG 不一致、尺寸錯誤或路徑穿字，已有具體 artifact check 或被標為待核對，而不是只依觀看印象下結論。

### Trade-off 與限制

Critique 能及早發現語意缺口與視覺風險，但單次質性審查受 reviewer、尺度與觀看條件影響；沒有第二評審者、盲審、觀眾或投影資料時，不能宣稱穩定性或方案勝負。Critique 也可能重述同一語意模型，應控制範圍與維護成本。

## Artifact Verification

### Problem

Artifact Verification 核對 source、render 與交付檔案的客觀事實：尺寸、格式、文字／path、溢出、裁切、重疊、PNG／SVG 是否代表同一狀態，以及受控變體是否只改了允許的屬性。

### Applicability

任何需要交付 SVG／PNG、比較兩個 source variant、確認 render reproducibility、或 critique 提出檔案／渲染 blocker 時適用。若只有概念草圖且沒有檔案事實，保留必要的範圍核對即可。

### Input

- 交付 SVG／PNG、source revision／commit 或 blob identity。
- 目標畫布尺寸、viewBox、格式與必要文字／path constraints。
- 可重現的 render environment、viewport、device scale factor、字體與工具版本（若可取得）。
- 需要比較的 baseline／variant 與允許差異清單。

### Method

1. **確認對象。** 以明確的 source path、commit／blob 或檔案 hash 確認審查的是哪一份檔案。
2. **做 source-level check。** 核對畫布尺寸、viewBox、文字／path／rect 數量與內容、座標、尺寸、允許的 fill／rx／stroke 等差異；受控變體只列出預期改動。
3. **做 fresh render。** 用固定 viewport、device scale factor 與已記錄的環境從 SVG 產生 PNG；記錄 page error、console error、實際輸出尺寸與字體狀態。
4. **做幾何與格式 check。** 核對文字 bounding boxes、overflow、overlap、clipping、主要文字與 connector 的交疊、PNG 色彩模式、interlace 與尺寸。
5. **需要同一狀態證據時做 bytes／pixels 比較。** 先確認兩檔的 render 條件相同；bytes 相同支持完全相同檔案，pixels 相同支持解碼後畫面一致，不等於語意正確。
6. **記錄範圍與限制。** 將可直接核對的 artifact facts 與需要設計判斷、觀眾／投影測試的命題分開；不要用客觀量測代替 critique。

### Output

可重現的 artifact verification record：檔案身份、環境、檢查項目、實際結果、差異、未測事項與是否解除某個 artifact blocker。它可以附在 Construction、Sequence 或 Critique 記錄中，不必建立常駐工具。

### Verification

- 尺寸、格式、source／render、hash／blob、bytes／pixels 的含義被正確區分。
- 驗證結果能重做，且不把未記錄的瀏覽器、字體或縮放條件當成普遍事實。
- 受控變體的 semantic mapping、object identity、必要文字與 geometry 沒有被意外改變。
- 明確寫出不能由 artifact verification 支持的命題：觀眾理解、焦點、可讀性、投影效果、方法效益與跨案例適用性。

### Trade-off 與限制

嚴格核對能解除「到底審查哪個檔案」與「render 是否一致」的不確定性，但增加記錄與環境依賴。像素一致不代表語意一致；尺寸正確不代表投影可讀；source-level invariant 也不代表 perception-level outcome 不變。
