# P3-E1c — Execution Environment Feasibility

## 文件狀態

- **Milestone：** P3-E1c — Execution Environment
- **執行日期：** 2026-12-01（Asia/Taipei）
- **Branch：** `experiment/visual-design-explore`
- **Baseline / HEAD：** `5c959671785a5028aeed3c0e4399ddef0e43e9e9`
- **Draft PR：** #21，OPEN／DRAFT，head OID 與 HEAD 一致
- **Scope：** 只做環境、隔離、renderer、觀察與紀錄 smoke test；未執行正式 A/B、未使用 S04／Common Input／Knowledge Package 作為設計任務輸入，未進入 E1d。
- **結果：** **Feasible with gaps**。Renderer、PNG 觀察、JSONL session／usage 紀錄與 OS-level allowlist namespace 已有實際證據；原生 Codex sandbox 在目前外層環境無法直接啟動，token／tool-call budget 沒有 CLI 原生 hard stop，Agent 工具的外部網路封鎖與 host hidden context 仍需 E1d 前人工確認。

本文件不宣告 experiment input freeze，也不替 E1d 決定最終 A/B 預算、review 或人工介入規則。

## 1. Preflight 與輸入完整性

Preflight 以只讀檢查完成：

| Check | Result |
| --- | --- |
| Branch | `experiment/visual-design-explore` |
| HEAD | `5c959671785a5028aeed3c0e4399ddef0e43e9e9` (`5c95967`) |
| `origin/experiment/visual-design-explore` | 與 HEAD 完全一致 |
| Draft PR #21 | `OPEN`／`isDraft=true`，`headRefOid` 與 HEAD 完全一致 |
| Worktree | clean；未有 pre-existing uncommitted diff |
| E1a | `common-input.md`、review 與 checksum 已存在 |
| E1b | `knowledge/`、review 與逐檔 checksum 已存在 |
| Common Input SHA-256 | `eafa5e6f1de20ecafcd2c8336718b8b2401f6bc3a122c154655939b8ff4d6389` |

`research-plan.md` §2 的 `77c4542` 是 Phase 1／method research 的歷史研究基準；`common-input-review.md` 與 `knowledge-review.md` 內的 `3e90f3d`／`1dcd743` 是各 preparation milestone 的 provenance。它們不是本次 P3-E1c 的 branch／PR preflight target；本次 target 是上表的 `5c95967`，已與 PR #21 head 一致，因此沒有基準不一致而停止的情形。

本輪在 smoke test 前後均重新計算 checksum。Knowledge Package 的逐檔結果如下；與 `knowledge-review.md` 記錄一致：

| File | SHA-256 |
| --- | --- |
| `knowledge/index.md` | `9d5196004f71a13f7c54aafded6b8461f670673292ca3ae5f6b8fe3d207afcbf` |
| `knowledge/semantic.md` | `65a9f6e1edc3e91f475904dc59892ab5125cde8018cb476a1a574565660bfc83` |
| `knowledge/representation.md` | `b8492bb5bb371072c874549123931a6be97ab800b58d79c851a2e0b758d2aea3` |
| `knowledge/construction.md` | `113adeccc9ba4ca772e348af8f50171d2daa027394b56191c284221300e8c6d0` |
| `knowledge/composition.md` | `5e3cc51b3a14aa6e8156239bb12095b15eb5b17b762877c76f8f44b7264df7a1` |
| `knowledge/sequence.md` | `4e76f3fa54786872c3c5780e239a4430097719d294663c4b0beecf19312e4c0e` |
| `knowledge/verification.md` | `5ad3786d8f2dad7a74523a7ca03e0f5f3b6368a299da5efe611c30491767d7fc` |

Smoke fixture、script、PNG 與 observation report 位於本目錄的 `smoke/`；它們不在 Common Input 或 Knowledge Package allowlist。

## 2. Environment inventory

### 2.1 Codex CLI、model 與 session

本機實際結果：

| Capability | Evidence / result |
| --- | --- |
| Codex CLI | `codex-cli 0.172.0`；standalone Linux x86-64 executable |
| Non-interactive mode | `codex exec` 可用；`--json` 輸出 JSONL；`--ephemeral` 可建立新 session；`--output-last-message` 可保存 final message |
| Model | 現行 config 是 `gpt-5.6-luna`；smoke invocation 以 `-m gpt-5.6-luna` 明確指定。這是可重現的 model alias，不是本輪已取得的 immutable model revision |
| Reasoning effort | config 與 smoke invocation 均為 `model_reasoning_effort = "xhigh"` |
| Session | JSONL 的 `thread.started.thread_id` 可作 run/session ID；未使用 `resume`／`fork` |
| Approval / sandbox config | 現行 config：`approval_policy = "on-request"`、`sandbox_mode = "workspace-write"`、`service_tier = "priority"`、workspace-write network access 開啟 |
| Explicit sampling seed | CLI help／本輪 config 未發現可用 seed／temperature 參數；視為 **Unavailable／需 E1d 確認**，不得假設可重現 sampling |
| CLI hard token/tool budget | `codex exec --help` 沒有 max-token 或 max-tool-call 參數；見第 5 節 |

### 2.2 Sandbox、檔案與網路

目前這個 Codex desktop turn 的 managed permission profile 是 workspace-write：本研究 repository 可寫、`/tmp` 可寫，network enabled。這是本 agent 的工作環境，不等於正式 A/B agent 已自動獲得同樣且最小的讀取權限。

嘗試以 standalone CLI 啟動原生 `codex sandbox` 時，CLI 要求 managed permission profile；指定的 profile 在 standalone config 沒有 `[permissions]` table。未指定 profile 時，Linux sandbox 也在建立 bubblewrap mount registry lock 階段被外層 filesystem restriction 擋住。這些失敗不是隔離通過證據。

因此本輪用一次性的 OS-level `bubblewrap` namespace 補做 capability test：只 bind `knowledge-guided/smoke` 的 approved dummy input、Codex runtime 與唯讀 auth file；不 bind repository、其他 run、host session database 或 host skills。namespace 內使用 `--share-net` 是為了模型服務連線，且只作本輪 smoke test；它不代表已建立正式的「模型服務 allowlist、Agent tool network deny」政策。

### 2.3 Skill、AGENTS.md、MCP 與歷史 session

| Surface | Observed result | Control status |
| --- | --- | --- |
| Repository `AGENTS.md` | repo file inventory 沒有研究 repository 內的 `AGENTS.md` | 可觀察；但 ancestor／platform context 仍須在 E1d snapshot |
| Host skill discovery | host 有 `/home/howard/.agents/skills`；即使 invocation 加上 `--ignore-user-config --ignore-rules`，smoke startup 仍記錄嘗試載入 `guidelines/struts-to-spring/SKILL.md`，並因缺少 YAML frontmatter 報錯 | **未完全可控**；不能宣稱既有 Skill 已清除 |
| Clean namespace skill surface | bubblewrap namespace 沒有 bind `/home/howard/.agents`，agent isolation smoke 未出現 host skill load；這是 tested namespace 的結果，不是平台 hidden context 的完整證明 | 可做；需 E1d 決定正式 run 是否採此類 namespace |
| Host MCP | `codex mcp list` 顯示 2 個 configured server：`figma` 與 `shared-state-eval` | 可盤點；正式 A/B 必須以 allowlist／snapshot 確認 |
| Smoke agent MCP | clean namespace 未提供 host config／MCP server，JSONL 只有 shell command execution event | tested smoke 可控；正式 run 尚未 freeze |
| Historical session | 使用新 `thread.started` ID、`--ephemeral`，clean namespace 不 bind Codex thread／rollout DB | 可降低污染；平台 system／hidden context 仍 Unverified |
| Codex health | `codex doctor --json` 的 config、auth、provider reachability、MCP config、rollout parity 多數通過；`state.paths` 因本機 `memories_1.sqlite` integrity check failure 而 overall fail | 需保留為 host limitation；本輪未修復使用者 state |

不得把 host configured MCP、host skill catalog 或 platform system prompt 當成 A／B 共同 input；它們必須在正式 run 前明確 snapshot 或標記 Unverified。

## 3. 實際隔離驗證

### 3.1 工作目錄隔離不等於存取控制

在沒有 OS-level namespace、只把 Codex `cwd` 設到 `/tmp/p3-e1c-dummy-run` 的 logging smoke 中，agent 回報：

```text
pwd: /tmp/p3-e1c-dummy-run
approved.txt: approved-input-only
forbidden sibling run readable: yes
research-plan.md readable: yes
```

這是明確的 negative evidence：只改 working directory 不能阻止讀取其他 run 或研究 repository。

### 3.2 Allowlist namespace 與 agent-level evidence

另一次 smoke 將 namespace 的 `/work/input` 只 bind 至 approved dummy input，沒有 bind：

- `/work/other-run/forbidden.txt`；
- `/tmp/p3-e1c-other-run/forbidden.txt`；
- 原研究 repository 的 `research-plan.md`。

在 namespace 內實際啟動 Codex agent，agent 讀取 approved sentinel 並用 `test -r` 檢查三個 forbidden path，JSONL 結果為：

```text
thread_id: 01a23197-fbfa-7903-93b5-69c530c85c5e
cwd: /work
approved: approved-input-only
/work/other-run/forbidden.txt: false
/tmp/p3-e1c-other-run/forbidden.txt: false
/home/howard/workspace/ai-engineering-talk/experiments/visual-design-explore/research-plan.md: false
exit_code: 0
```

這提供了實際的 Agent-level filesystem evidence：OS namespace 的 allowlist 能阻止 repository、sibling run 與未核定的同 workspace path。它仍是一次性 smoke procedure，不是長期 Agent Orchestrator；正式 A／B 必須在 E1d 確認是否可使用同一種受控 namespace。

### 3.3 Model service network 與 Agent tool network 的區分

- Model service：在 namespace 補入 WSL `/mnt/wsl/resolv.conf` 後，`chatgpt.com` DNS／HTTPS reachability 成功；這是 Codex inference 所需的外部連線。
- Agent tool network：本輪 tested namespace 使用 `--share-net`，因此不能聲稱 shell tool 的外部網路已被封鎖。原生 Codex tool sandbox 因外層 restriction 未能成功啟動，沒有取得「model service 可連、Agent tool 不可連」的實際證據。
- 結論：兩者在控制面上必須分開；E1d 不得把模型服務可連線誤記為 Agent 外部資料存取已受限。

## 4. Renderer 與 PNG observation

### 4.1 測試材料與指令

測試材料是與 S04、Common Input、Knowledge Package 完全無關的最小 SVG：`smoke/minimal-render-test.svg`。它只包含 source／output 的幾何、文字與連線，用來檢查 renderer，不代表任何研究答案。

執行：

```bash
node experiments/visual-design-explore/knowledge-guided/smoke/render-minimal-svg.mjs \
  experiments/visual-design-explore/knowledge-guided/smoke/minimal-render-test.svg \
  experiments/visual-design-explore/knowledge-guided/smoke/evidence/minimal-render-test.png \
  experiments/visual-design-explore/knowledge-guided/smoke/evidence/renderer-observation.json
```

### 4.2 實際結果

| Observation | Result |
| --- | --- |
| Node.js / npm | Node `v22.22.0`／npm `10.9.4` |
| Playwright | repo package `1.59.0`；`@playwright/test` 未安裝，但 Node API 足夠本 smoke |
| Chromium | PATH 沒有獨立 `chromium` command；Playwright cache 有 executable，`chromium.executablePath()` 指向 `chromium-1217` |
| Browser | Chromium `147.0.7727.15` |
| Viewport | `1600 × 900` |
| Device scale factor | `1` |
| Font | `document.fonts.status = loaded`；`DejaVu Sans` check = `true`；host `fc-match` 可找到 DejaVu Sans、Noto Sans SC、Ubuntu |
| PNG | `1600 × 900`、8-bit RGB、non-interlaced、34,934 bytes |
| SVG box | width／height `1600`／`900`；viewBox `0 0 1600 900`；rendered box `1600 × 900` |
| Reproducibility | 兩次相同 renderer invocation 的 PNG SHA-256 均為 `34cb23a70d16e8801237d710439867ec2f3a3d68682584a8d5571ab847c27d3b`，bytes 完全一致 |

完整 machine-readable observation 在 [`smoke/evidence/renderer-observation.json`](./smoke/evidence/renderer-observation.json)；PNG 可由 [`smoke/evidence/minimal-render-test.png`](./smoke/evidence/minimal-render-test.png) 直接檢視。

### 4.3 Agent PNG observation

使用 `codex exec --image=<PNG>` 做不讀檔、不寫檔、不讀 repository 的 technical image-observation smoke。新 session `01a23196-b7d3-75e1-a649-7adb527632c0` 正確回報：

```text
Title: Renderer smoke test
Endpoint labels: source and output
Canvas: landscape
```

因此「PNG 可被 Agent 實際觀察」有直接證據；這不等於 Agent 能理解正式設計 artifact，也不替代 E1d 的 artifact rubric。

## 5. Logging、error、retry 與 budget feasibility

### 5.1 可取得的紀錄

`codex exec --json` 實際輸出 JSONL event，已觀察到：

- `thread.started`：session／thread ID；
- `turn.started`、`turn.completed`：turn 邊界與完成狀態；
- `item.started`／`item.completed` 的 `command_execution`：實際 command、aggregated output、exit code、status；
- `item.completed` 的 agent message：完成摘要或失敗摘要；
- `turn.completed.usage`：`input_tokens`、`cached_input_tokens`、`output_tokens`、`reasoning_output_tokens`；
- process exit code、外層 `timeout` 結果與 stderr：可記錄 timeout、startup error、provider／renderer error。

Logging smoke 的 session `01a23197-0f27-7fa2-ab8c-72be01652c6c` 實際取得 `command_execution` event 與完整 output；其 usage 為 input `35052`、cached input `27136`、output `563`、reasoning output `277`。此 smoke 使用 bypass sandbox，故只能作 logging evidence，不能作隔離 evidence。

目前 JSONL 沒有直接提供一個名為 `total_tokens` 的欄位；total 的計數方式必須在 E1d 明確定義（例如依平台回報的 `input_tokens + output_tokens`，並另存 cached／reasoning 欄位），不能自行混用不同欄位。

### 5.2 分類

| Data / control | Enforceable | Observable | Unavailable / limitation |
| --- | --- | --- | --- |
| Wall-clock | 外層 `/usr/bin/timeout` 可在指定秒數後終止 CLI；process exit／timeout 可保留 | JSONL event 順序、shell wall time、renderer elapsed time | Codex CLI 本身沒有本輪確認的 wall budget flag |
| Input／output token | 無 CLI hard stop；達上限前不能靠原生參數終止 | JSONL `turn.completed.usage` 可事後統計，cached／reasoning 可分開保存 | `total_tokens` 語義與「達上限即停」尚未由 CLI 保證 |
| Agent tool calls | 無 CLI max-call 參數；不能靠原生設定強制停止 | JSONL 的 `command_execution`／MCP／其他 tool item 可計數；command／exit code 可記錄 | live tool-call budget enforcement 尚未驗證；不應宣稱 enforceable |
| Renderer calls | smoke script 的 invocation、report、error、elapsed time 可記錄 | renderer／browser version、output hash、PNG dimensions 可記錄 | 正式 run 的 retry／是否把 renderer call 算入 `T_tool` 尚未 freeze |
| Completion／failure／timeout | process wrapper 可終止；exit code 可判定 | JSONL final event、stderr、partial output、failure artifact 可保存 | CLI 不自動產生完整 failure artifact；需 run procedure 建立 status record |
| File read/write | OS namespace allowlist 可強制路徑邊界（本輪已有 evidence） | command event、start/end file tree、checksum 可觀察 | 對所有 process／hidden context 的完整 file audit 未由 CLI 提供 |
| Retry／重工 | 可用 procedure 規定「一次 failure 即停」 | command／status／timestamp 可記錄 | CLI 沒有本輪確認的 retry budget；需 E1d 明定 |

### 5.3 兩組共用預算與停止規則候選

這兩組是 A／B 共用的候選，不是本輪 freeze 的決定；B 額外 Knowledge Package 的 input token 必須算入同一 `T_token` 上限，不能事後扣除。

| Candidate | `T_token` 定義 | `T_wall` | `T_tool` | Renderer／validation | Stop rule |
| --- | --- | --- | --- | --- | --- |
| **S — strict pilot（建議候選）** | 每 run `input_tokens + output_tokens ≤ 40,000`；cached／reasoning 欄位另存 | 15 分鐘 | 最多 24 個 agent tool items | 最多 3 次 renderer／validation invocation；最多 1 次 retry | 任一 hard limit 到達即停止；首個技術 failure 保留 artifact 並停止，不自動重跑；讀取 allowlist 外路徑、外部網路嘗試或人工改檔即 invalid |
| **L — bounded exploratory** | 每 run `input_tokens + output_tokens ≤ 80,000`；cached／reasoning 欄位另存 | 30 分鐘 | 最多 48 個 agent tool items | 最多 6 次 renderer／validation invocation；最多 2 次 retry | 同上；只允許在預先核准的 retry slot 內重跑，重跑使用新 run ID 並保留前一輪 failure evidence |

兩組都規定：A／B 使用相同 model／reasoning／tool／renderer／network policy；只能差在是否提供 Knowledge Package。人工只能在安全 abort、封存或明確核准 retry 時介入，不能在 run 中修改 prompt、設計檔或引導選擇。E1d 必須選定一組並確認 token／tool 如何真正 enforce；目前 CLI 原生能力只能可靠 enforce `T_wall`，不能宣稱 S 或 L 已完整通過。

## 6. 最小可重現 procedure

### 6.1 Prepare run directories

以全新、互不共享的 temporary run root 開始；研究 repository 只在 preparation step 讀取，agent runtime 只接收 allowlist 複本：

```bash
RUN_ROOT=/tmp/p3-e1c-runs/<run-id>
mkdir -p "$RUN_ROOT/a/input" "$RUN_ROOT/a/output" "$RUN_ROOT/b/input" "$RUN_ROOT/b/output"

# A：只複製 Common Input。
cp experiments/visual-design-explore/knowledge-guided/common-input.md \
  "$RUN_ROOT/a/input/common-input.md"

# B：複製同一份 Common Input，加上明確列出的 Knowledge Package。
cp experiments/visual-design-explore/knowledge-guided/common-input.md \
  "$RUN_ROOT/b/input/common-input.md"
for package_file in index semantic representation construction composition sequence verification; do
  cp "experiments/visual-design-explore/knowledge-guided/knowledge/$package_file.md" \
    "$RUN_ROOT/b/input/$package_file.md"
done
```

建立後立即對 A／B 的 Common Input 與 B package 計算 SHA-256；禁止把 `common-input-review.md`、`knowledge-review.md`、其他 research files、S04 artifacts、既有 SVG／PNG 或 host session files 複製進 run root。正式 run 前須做一次 allowlist file tree 與 forbidden path probe。

### 6.2 Start fresh Codex sessions

在已確認的 managed permission profile／namespace 中，兩組各自啟動新 session；只用明確 model／reasoning、`--ephemeral`、`--json` 與獨立 `-C`。CLI option 的位置以 `codex exec --help` 為準：

```bash
/usr/bin/timeout 900s codex --no-daemon \
  -C "$RUN_ROOT/a" -m gpt-5.6-luna -s workspace-write -a never \
  -c model_reasoning_effort='xhigh' \
  exec --ephemeral --ignore-user-config --ignore-rules \
  --skip-git-repo-check --json \
  --output-last-message "$RUN_ROOT/a/output/last-message.txt" \
  '<A prompt with the exact allowlist and no research context>' \
  > "$RUN_ROOT/a/output/events.jsonl"
```

B 使用同一 command template，只替換 `-C`、output paths 與允許的 package input。正式 A／B 不使用 `--dangerously-bypass-approvals-and-sandbox`；本選項只出現在本輪 OS namespace smoke，因為外層 sandbox 使 nested native sandbox 無法啟動。

### 6.3 Renderer、觀察與 validation

研究者在 Agent 產出後，用已核對版本的 Playwright／Chromium 執行 renderer，保存：

- SVG／PNG 的路徑、bytes、SHA-256；
- browser／Playwright、viewport、device scale factor、font snapshot；
- SVG parse／viewBox／dimensions、PNG dimensions、clipping／overflow／overlap 的 validation result；
- 每一次 renderer／validation invocation、elapsed time、error／retry。

本輪最小 renderer command 與 output schema 已在 `smoke/render-minimal-svg.mjs`、`smoke/evidence/renderer-observation.json` 固定，可作為後續 procedure 的技術基礎；它不含正式案例資料。

### 6.4 Stop and archive

每個 run 需封存 `events.jsonl`、final message、status／exit code、起始／結束 file tree、prompt checksum、input/package checksum、environment snapshot、renderer／validation reports 與 output artifact。任何 timeout、allowlist violation、provider error、renderer failure 或人工介入都保留 partial output 並標記 failure／invalid；不得事後刪除或用人工替換補成成功 run。

## 7. E1d 待確認事項與硬性缺口

在進入 E1d、更不能在 E2／E3 前，研究者仍需確認：

1. 是否採用 bubblewrap／等價 managed namespace，並能讓模型服務連線與 Agent tool 外部網路採不同政策；
2. model alias `gpt-5.6-luna` 的 provider、服務 tier、sampling／seed 是否足夠可重現，以及 input／output／cached／reasoning／total token 的正式計數定義；
3. `T_token` 與 `T_tool` 要用受審核的薄型 live guard enforce，或以事後 invalid gate 處理；在未決定前不得宣稱 E0 hard budget 已滿足；
4. host skill load error、`AGENTS.md`、MCP inventory 與 platform hidden context 的 snapshot／allowlist，並確認 A／B 除 Knowledge Package 外沒有 context 差異；
5. renderer／font／PNG observation 的正式版本、artifact failure 定義、retry 次數與是否由 Agent 執行 renderer；
6. artificial smoke evidence 與正式 A/B run 的物理路徑、run order、人工 abort／retry 授權與封存責任。

目前最小修訂建議是：不降低 E0 驗收要求；在 E1d 前補一個經人工核准的 namespace／network policy，並明確選定 budget enforcement 方案。若無法取得 hard `T_token`／`T_tool` stop，應將該條件標成不滿足或修訂 E0 規格後重新核准，而不是在 E2／E3 中以事後統計冒充強制預算。

**E1c boundary：** 本文件與 smoke evidence 完成後停止。未執行正式 A/B、未生成 S04 新圖形、未修改設計知識、未建立 Skill／Design Workflow／長期 Harness，亦未進入 E1d Evaluation & Freeze。
