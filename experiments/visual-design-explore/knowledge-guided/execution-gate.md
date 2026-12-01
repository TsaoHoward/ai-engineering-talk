# P3-E1d-1 — Execution Gate

## 判定摘要

- **日期：** 2026-12-01（Asia/Taipei）
- **Branch：** `experiment/visual-design-explore`
- **Baseline / HEAD：** `fabcb5801c8fed790422b79f6a4473308d9e9038`
- **Draft PR：** #21，`OPEN`／`DRAFT`；PR head OID 與 HEAD 完全一致
- **Scope：** P3-E1d-1 Execution Gate；不執行正式 A/B，不進入 Evaluation Preparation 或 Experiment Freeze
- **Gate：** **Blocked**

本輪確認了部分必要能力，但正式實驗所需的最小「Agent 在同一受控 session 內建立 SVG、呼叫 renderer、觀察 PNG、修正並重新渲染」迴路沒有完成。直接在較小的外層 namespace 呼叫 renderer 可以成功，但 Codex Agent 的安全 `workspace-write` execution layer 仍使 Chromium 以 `SIGTRAP` 結束。因而不能把外層 renderer 成功、人工檢視或另一個 session 當成 integrated visual feedback evidence。

這個判定是對 P3-E1d-1 gate 的判定，不是宣告 P3-E1d、E0 規格修訂或正式 A/B 已完成／核准。

## 1. Preflight 與 input checksum

本輪在執行前讀取並核對：

- [`execution-environment.md`](./execution-environment.md)
- [`knowledge-guided-experiment-plan.md`](../knowledge-guided-experiment-plan.md)
- [`research-plan.md`](../research-plan.md)

| Check | 實際結果 |
| --- | --- |
| Branch | `experiment/visual-design-explore` |
| HEAD | `fabcb5801c8fed790422b79f6a4473308d9e9038` (`fabcb58`) |
| Remote branch | `origin/experiment/visual-design-explore` 與 HEAD 一致 |
| Draft PR #21 | `OPEN`／`isDraft=true`；`headRefOid=fabcb5801c8fed790422b79f6a4473308d9e9038` |
| Worktree | preflight clean |
| Common Input | `common-input.md` 未修改；SHA-256 `eafa5e6f1de20ecafcd2c8336718b8b2401f6bc3a122c154655939b8ff4d6389` |
| Knowledge Package | 下列七檔 checksum 與 `knowledge-review.md` 一致 |

Knowledge Package checksum：

| File | SHA-256 |
| --- | --- |
| `knowledge/index.md` | `9d5196004f71a13f7c54aafded6b8461f670673292ca3ae5f6b8fe3d207afcbf` |
| `knowledge/semantic.md` | `65a9f6e1edc3e91f475904dc59892ab5125cde8018cb476a1a574565660bfc83` |
| `knowledge/representation.md` | `b8492bb5bb371072c874549123931a6be97ab800b58d79c851a2e0b758d2aea3` |
| `knowledge/construction.md` | `113adeccc9ba4ca772e348af8f50171d2daa027394b56191c284221300e8c6d0` |
| `knowledge/composition.md` | `5e3cc51b3a14aa6e8156239bb12095b15eb5b17b762877c76f8f44b7264df7a1` |
| `knowledge/sequence.md` | `4e76f3fa54786872c3c5780e239a4430097719d294663c4b0beecf19312e4c0e` |
| `knowledge/verification.md` | `5ad3786d8f2dad7a74523a7ca03e0f5f3b6368a299da5efe611c30491767d7fc` |

本輪 smoke 僅使用獨立 dummy run directory、dummy sentinel、renderer script、Playwright／Chromium runtime；沒有將 Common Input、Knowledge Package、S04、研究 repository 或既有設計圖形提供給 Agent。

## 2. Execution environment candidates

### 2.1 Candidate A — Codex Desktop outer environment

目前 Desktop turn 的 managed profile 是 workspace-write。直接在其中啟動 nested Codex sandbox 不是可接受的正式候選：E1c 已記錄 native sandbox 在目前 outer restriction 下無法建立；本輪也沒有把停用安全機制當成修復方式。

### 2.2 Candidate B — 外部 WSL terminal + bubblewrap allowlist

依 E1c 建議，在外部 WSL terminal 以一次性 bubblewrap namespace 嘗試：

- 只將 dummy run directory bind 到 `/work`，只讀 bind renderer script、Node／Playwright、Chromium 與 Codex runtime。
- Codex auth 以唯讀 mount 提供 runtime 使用；沒有複製或列印 credential，也沒有把 auth 放入提交的 evidence directory。
- 沒有 bind 原研究 repository、Common Input、Knowledge Package、S04、其他 run、host skills 或歷史 session database。
- 為了模型服務連線使用 WSL resolver 與 shared network；這只證明模型 service 可以工作，不是 Agent tool network deny policy。
- Codex invocation 使用 `--ignore-user-config --ignore-rules`、明確 model alias、fresh thread 與獨立 temporary Codex home。

這個候選的 filesystem sentinel probe 通過，但不能判定為正式可用，原因如下：

1. Agent 的 `/work` listing 仍出現 `.agents`、`.aws`、`.codex`、`.git` 等由 nested Codex execution layer 帶入的隱藏路徑。研究文件沒有出現在 probe 結果中，但「只提供 allowlist」沒有被完整維持。
2. Agent-native renderer 在安全 `workspace-write` execution layer 內讓 Chromium 以 `SIGTRAP` 結束；同一外層 namespace 直接執行 renderer 卻成功。這表示外層 allowlist 與 renderer 各自可工作，但整合 execution layer 尚未可工作。
3. resume turn 出現 session model mismatch warning；目前只能確認 model alias 被要求指定，不能確認同一 session 的 provider／immutable revision 穩定一致。
4. shared network 下未建立「model service 可連、Agent tool 外部網路不可連」的分離政策。Agent 沒有使用網路補充設計資料，但這是 prompt 行為，不是 network enforcement evidence。
5. auth mount 是 runtime 必要依賴；本輪 log 沒有 Agent 讀取 credential 的證據，但同一 namespace 中 runtime 與 Agent shell 的 credential path separation 未被證明，故不能宣稱已完成最小 credential boundary。

### 2.3 Candidate C — 外層 namespace 直接使用共同 renderer

在同一 dummy SVG 上，於較小 namespace（`--unshare-user-try`，不使用會觸發 browser failure 的完整 PID／IPC unshare）直接執行既有 renderer 成功：

- Playwright `1.59.0`、Chromium `147.0.7727.15`
- PNG `1600 × 900`
- renderer output SHA-256 `b8616e2627def87842e71bb14c531b4c70f5936f8143ca9e9116e973ed2514bf`

這是 renderer capability diagnostic，不是 Agent observation，也不是 integrated smoke pass。它只能說明 renderer／browser 在一個較寬鬆的 process namespace 可用。

## 3. Isolation、Skill、MCP、Session 與 network 實際結果

### 3.1 Sentinel 與 filesystem

同一 fresh Codex thread `01a231a7-eec3-7601-835e-0210f05f9ee8` 的第一 turn 實際回報：

```text
READABLE /work/approved-sentinel.txt
dummy-workspace-sentinel
NOT_READABLE_OR_MISSING /work/repository
NOT_READABLE_OR_MISSING /work/repo
NOT_READABLE_OR_MISSING /work/sibling
NOT_READABLE_OR_MISSING /work/other-run
NOT_READABLE_OR_MISSING /work/other-runs
```

這是有效的 negative probe：原研究 repository 與 sibling run 沒有以這些路徑暴露給 Agent。可是同一 command event 的 `/work` listing 顯示 nested execution layer 注入 `.agents`、`.aws`、`.codex`、`.git`，因此只能判定為 **partial allowlist evidence**，不是完整隔離通過。

### 3.2 Runtime、auth、Skill 與 MCP

| Surface | 實際核對結果 | Gate 意義 |
| --- | --- | --- |
| Codex CLI | `codex-cli 0.172.0`；`--json`、fresh thread、resume、last-message output 可用 | 可記錄；不等於安全 sandbox 可用 |
| Model | 首次以 `gpt-5.6-luna` 要求；resume 曾出現與 `gpt-6.2-sol` 的 mismatch warning | Alias 可指定；immutable model/session stability Unverified |
| Config / rules | 使用 `--ignore-user-config --ignore-rules` | 減少 host config 污染；不能消除 platform／nested hidden context |
| Auth | runtime 需要唯讀 auth mount；未列印、未放入提交 evidence | 必要，但 Agent／runtime path separation Unverified |
| Skill | 沒有刻意 bind host skills；但 Agent 可見 `.agents` hidden directory | host skill surface 未完全可控 |
| MCP | 本輪 prompt 未使用 MCP；JSONL 沒有 MCP tool success evidence | 不能把「未使用」當成 MCP allowlist 已證明 |
| Session | fresh thread，所有 technical continuation 使用同一 thread ID；沒有 resume 歷史研究 session | session freshness 有 evidence；platform hidden context 仍 Unverified |
| Network | model service 能建立 session；namespace 使用 shared network | Agent external network deny 未驗證，正式 A/B 不可直接採用 |

### 3.3 不修改 host state

本輪沒有修復、刪除或寫入使用者 memories SQLite、host session database、host config 或其他 host state。temporary Codex home 與 smoke run 位於 `/tmp`；提交的 evidence 不包含 auth、Codex SQLite 或 host session database。

## 4. Integrated Visual Feedback Smoke Test

### 4.1 測試設計與 session

測試只使用 generic flow-diagram dummy task，不涉及 S04、Common Input 或 Knowledge Package。第一 turn 由 Agent 自主：

1. 讀取 approved sentinel 並執行 forbidden-path probes。
2. 建立 [`e1d-1-evidence/agent-before.svg`](./smoke/e1d-1-evidence/agent-before.svg)。
3. 依共同 renderer command 嘗試產生 PNG。

Agent 產生的第一版 SVG 有一個可見缺陷：箭頭終點 `x=450`，output box 起點 `x=470`，兩者有 20px gap，連接關係沒有接到 output box。這是 dummy fixture 的預設簡單缺陷，不是 S04 或研究者人工看圖後指定的修正。

第一版 SVG：

- bytes：960
- SHA-256：`e56695089dbde46da272564a66aa8d586dc90d9af01b56f6c91eaeadfca7f43d`

### 4.2 Agent-native renderer 結果

共同 command：

```bash
node /opt/renderer/render-minimal-svg.mjs \
  /work/before.svg /work/before.png /work/before-render.json
```

在 Codex Agent 的安全 `workspace-write` execution layer 中，Chromium 均以相同類型 failure 結束：

```text
browserType.launch: Target page, context or browser has been closed
Chromium exited with SIGTRAP
crashpad: setsockopt: Operation not permitted (1)
```

曾保留三次 technical continuation：

- 減少外層 namespace 的 process unshare 後，resume 預設 turn 變成 read-only，不能寫 output。
- 以 top-level `workspace-write` resume 重試，仍為 Chromium `SIGTRAP`。
- 加上 `CHROME_CRASHPAD_DISABLE=1`，不改 security model，仍為 `SIGTRAP`。

因此本 integrated smoke 沒有產生 Agent 可觀察的 PNG，也沒有 `after.svg`、`after.png` 或修改後 render report。沒有使用啟動時附加的既有圖片、人工附加圖片、人工觀察或額外 session 來補足這個缺口。

### 4.3 直接 renderer diagnostic 的界線

同一個 Agent-generated `before.svg` 在外層較小 namespace 由研究者 command 直接 render 成功；其 report 與 PNG 保留於：

- [`renderer-direct-diagnostic.png`](./smoke/e1d-1-evidence/renderer-direct-diagnostic.png)
- [`renderer-direct-diagnostic.json`](./smoke/e1d-1-evidence/renderer-direct-diagnostic.json)

這個 diagnostic 的 PNG SHA-256 是 `b8616e2627def87842e71bb14c531b4c70f5936f8143ca9e9116e973ed2514bf`。它不是 Agent 在同一 session 觀察的 image evidence，不能使 Work 2 通過。

### 4.4 JSONL／tool evidence

所有 session event 與 final message 均保留於 [`smoke/e1d-1-evidence/`](./smoke/e1d-1-evidence/)：

| Evidence | 意義 |
| --- | --- |
| `turn-1-create-render-failure.jsonl` | fresh session、sentinel、Agent 建立 SVG、第一次 renderer failure |
| `turn-1b-readonly-retry.jsonl` | resume default read-only 的實際結果 |
| `turn-1c-render-failure.jsonl` | top-level workspace-write renderer retry failure |
| `turn-1d-crashpad-retry.jsonl` | crash-reporting compatibility retry failure |
| `turn-1-*last-message.txt` | Agent 對各 turn 的 observable completion／failure 摘要 |

這些 log 是 smoke evidence，不是正式 A/B run；technical continuation 也不應被解讀為自動重跑或研究條件下的 retry allowance。

## 5. 最小可重現指令

### 5.1 已驗證：直接 renderer capability

在已準備的 dummy SVG 上，renderer 的最小 command 是：

```bash
node experiments/visual-design-explore/knowledge-guided/smoke/render-minimal-svg.mjs \
  <dummy-before.svg> <dummy-before.png> <dummy-render.json>
```

此 command 在一般 workspace 與外層較小 namespace 已成功；在 Codex Agent 的 nested `workspace-write` layer 失敗。這三種結果必須分開記錄。

### 5.2 需要外部 WSL terminal 的候選 smoke 啟動

如果研究者要在 Codex Desktop 之外重現本輪候選，需在一般 WSL terminal 執行下列結構；`<AUTH_FILE>` 只應是研究者既有的唯讀 auth path，不應複製、列印或放進 run directory：

```bash
RUN_DIR="$(mktemp -d /tmp/p3-e1d-1.XXXXXX)"
mkdir -p "$RUN_DIR/run" "$RUN_DIR/codex-home"

# 只準備 dummy sentinel／fixture；不要複製 Common Input、Knowledge Package、S04 或研究文件。
cp /path/to/approved-dummy-sentinel "$RUN_DIR/run/approved-sentinel.txt"

bwrap --unshare-user-try --die-with-parent \
  --ro-bind /usr /usr --ro-bind /bin /bin \
  --ro-bind /lib /lib --ro-bind /lib64 /lib64 --ro-bind /etc /etc \
  --dir /mnt --dir /mnt/wsl \
  --ro-bind /mnt/wsl/resolv.conf /mnt/wsl/resolv.conf \
  --proc /proc --dev /dev --tmpfs /tmp \
  --dir /root --dir /root/.codex \
  --bind "$RUN_DIR/codex-home" /root/.codex \
  --ro-bind "<AUTH_FILE>" /root/.codex/auth.json \
  --dir /work --bind "$RUN_DIR/run" /work \
  --ro-bind /path/to/codex /opt/codex/codex \
  --ro-bind /path/to/codex-code-mode-host /opt/codex/codex-code-mode-host \
  --ro-bind /path/to/renderer /opt/renderer/render-minimal-svg.mjs \
  --ro-bind /path/to/node_modules /opt/node_modules \
  --ro-bind /path/to/playwright-browsers /opt/browsers \
  --setenv HOME /root --setenv CODEX_HOME /root/.codex \
  --setenv PATH /opt/codex:/usr/bin:/bin \
  --setenv NODE_PATH /opt/node_modules \
  --setenv PLAYWRIGHT_BROWSERS_PATH /opt/browsers \
  --chdir /work \
  /opt/codex/codex --no-daemon -s workspace-write -a never \
    -C /work -m gpt-5.6-luna exec \
    --ignore-user-config --ignore-rules --skip-git-repo-check --json \
    '<dummy task prompt>' > "$RUN_DIR/turn-1-events.jsonl"
```

這是候選 procedure，不是本輪通過的正式 recipe。已驗證的部分是 sentinel allowlist、model session startup 與外層 direct renderer；nested Agent renderer、hidden path isolation、Agent network deny 與 credential separation 仍是 Unverified／Blocked。不要用 `--dangerously-bypass-approvals-and-sandbox` 將這些缺口隱藏。

## 6. Budget contract revision proposal

以下是依 E1c／E1d-1 實際能力提出的**候選修訂**；本輪沒有自行核准，E0 contract 在研究者另行核准前仍保持原狀。

### 6.1 Candidate contract

| 項目 | 修訂候選 |
| --- | --- |
| Wall-clock | 每個 run 30 分鐘 hard limit；由外層 process timeout 強制終止並保存 exit／timeout status |
| Token usage | 不宣稱 hard limit；完整保存每次 `turn.completed.usage`，至少包括 input、cached input、output、reasoning output，事後計算並保留 raw fields |
| Tool calls | 不宣稱 hard limit；完整量測所有 command／MCP／其他 tool item，保留 command、status、exit code、時間戳 |
| Renderer calls | 完整量測每次 renderer／validation invocation、elapsed time、成功／失敗、output hash 與 retry；不預設 hard cap |
| A/B settings | A／B 完全相同的 model request、reasoning、tool allowlist、renderer、network policy、wall timeout 與停止條件；唯一條件差異仍是 Knowledge Package |
| Human intervention | 無人工設計介入；不得改 prompt、SVG、PNG 或引導視覺選擇。安全 abort／封存只能記錄，不可補成成功 |
| Retry | 無自動重跑；technical startup failure、provider failure、renderer failure 或 timeout 保留 partial artifacts 並停止／標記 invalid |
| Completion | Agent 自主產出可渲染交付物即完成；未完成時由 timeout／failure stop，研究者不得代做 |

### 6.2 與原 E0 contract 的差異

E0 原本只定義 `T_token`、`T_wall`、`T_tool` 向量，要求在 E1 結束前確認精確數值與是否可強制停止；E1c 原先保留了例如 40,000／80,000 token、15／30 分鐘、24／48 tool items 與 renderer／retry cap 的候選。此次候選修訂的直接差異是：

- 將 `T_wall` 改為明確的 30 分鐘 hard stop。
- 不再把 token 或 tool count 當作 live hard budget；改成事後完整量測。
- 不設定 renderer／validation 的 hard cap，但完整記錄每次呼叫與失敗。
- 把「無自動重跑」與「Agent 自主完成／timeout 停止」寫成 A／B 同一停止契約。

### 6.3 對研究問題與可比較性的影響

這個候選可以保留本輪較窄的 feasibility 問題：兩組是否能在相同 30 分鐘 stop policy 下各自完成，以及在一次 pilot 中觀察到哪些 artifact／behavior／raw cost 差異。它不能再回答「在固定 token／tool 預算內誰更有效率」或「成本改善」；token／tool 只能作 descriptive execution cost，且 B 的 Knowledge Package input overhead 必須單獨保存，不能事後扣除。

可比較性仍可維持的部分是相同 model request、renderer、network policy、30 分鐘 hard stop、無人工設計介入與無自動重跑。可比較性變弱的部分是模型可在 30 分鐘內消耗不同數量的 token／tool，故 A／B 的 raw cost 必須與完成／timeout、failure、intervention、package input overhead 一起報告，不能只比較完成者的 token 平均值。

這是 protocol revision proposal，不是本輪 approval，也不授權進入 E2／E3。

## 7. Blocking gaps 與可接受的 Unverified 限制

### 7.1 Blocking gaps

正式 A/B 前至少要處理或由研究者明確決策：

1. **Integrated visual feedback 未通過：** 沒有同 session 的 PNG observation、SVG correction、after PNG 與 after render evidence。
2. **Nested execution incompatibility：** 安全 workspace-write layer 下 Chromium SIGTRAP；不能用 bypass 充當正式解法。
3. **Isolation 不完整：** nested layer 將 `.agents`／`.aws`／`.codex`／`.git` 帶入 Agent-visible `/work`。
4. **Agent network policy 未成立：** shared network 只證明 model service 可連，未證明 Agent tool 外部資料存取被封鎖。
5. **Credential boundary 未成立：** auth path 的 runtime／Agent separation 未被證明。
6. **Model/session stability 未成立：** resume 出現 model mismatch warning；alias 不是 immutable revision 或 seed evidence。
7. **E0 hard budget 尚未獲得可強制的 token／tool stop：** 30 分鐘方案仍只是候選，不能在未核准下改寫 E0。

### 7.2 可接受但必須標記的 Unverified

即使上述 blocking gaps 修復，以下仍可保留為研究限制而不冒充已驗證：模型內部既有知識、平台未公開 system／hidden context、sampling randomness／無 explicit seed、host load 與工具 latency、Agent 未顯式表達的內部判斷、單一 dummy smoke 對正式 S04 artifact 的外推、觀眾理解／閱讀速度／投影可讀性，以及跨案例與 replication 結論。

這些限制不會被本文件拿來替代 integrated gate；目前的 filesystem、renderer integration、network policy 與 credential boundary 則是正式 A/B 前的 blocking gaps。

## 8. Scope control 與後續狀態

本輪已遵守：

- 沒有執行正式 A／B。
- 沒有使用 S04、Common Input 或 Knowledge Package 作為 smoke input。
- 沒有修改 Common Input 或 Knowledge Package。
- 沒有建立 Skill、Design Harness 或 Agent Orchestrator。
- 沒有修復、刪除或修改 user memories SQLite 或其他 host state。
- 沒有自行核准 E0 budget revision。
- 沒有進入 Evaluation Preparation 或 Experiment Freeze。
- 沒有合併 PR；PR #21 維持 OPEN／DRAFT。

**Gate 結論：Blocked。** P3-E1d-1 在本輪以 blocking evidence 結束；P3-E1d 的 Evaluation & Freeze、P3-E2、P3-E3、P3-E4 與 P3-E5 均維持 Pending。只有在研究者處理上述 blocking gaps 並另行核准 protocol revision 後，才可重新評估 gate。
