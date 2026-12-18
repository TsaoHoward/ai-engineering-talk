---
theme: default
title: 從寫 Code 到設計工作
info: Autonomous presentation generation experiment
author: TsaoHoward
layout: default
aspectRatio: 16/9
fonts:
  sans: Inter, Noto Sans TC, system-ui, sans-serif
  mono: 'IBM Plex Mono, SFMono-Regular, Consolas, monospace'
---

<!-- 01 -->
<div class="slide hero">
  <div class="topline"><div class="eyebrow">AI × engineering / live talk</div><div class="page">01 / 32</div></div>
  <div class="hero-main">
    <h1>從寫 Code<br><span class="accent">到設計工作</span></h1>
    <p class="dek">AI 可以把一支 API 寫出來。<br>工程師要設計的，是它如何可靠地被交付。</p>
  </div>
  <div class="hero-case"><div class="case-label">CASE 01<br>Order API</div><div class="case-body"><strong>同一個需求，兩個視角，一套模組化思維。</strong><div class="small" style="margin-top:7px">System View 看交付後的系統；Work View 看完成系統的工作。</div></div></div>
  <div class="footer"><span class="micro">35–40 min · internal live talk · new software engineers</span><span class="micro">AUTONOMOUS EXPERIMENT</span></div>
</div>
---

<!-- 02 -->
<div class="slide">
  <div class="topline"><div class="eyebrow">the zoom path</div><div class="page">02 / 32</div></div>
  <div class="section-title"><h2>今天要放大哪些視角？</h2><p class="dek">從「寫出一段程式」一路放大到「設計一組可交付的工作」。</p></div>
  <div class="road">
    <div class="road-step"><div class="road-dot"></div><strong>Code</strong><span>功能能不能跑</span></div>
    <div class="road-step"><div class="road-dot"></div><strong>Module</strong><span>責任怎麼分</span></div>
    <div class="road-step"><div class="road-dot"></div><strong>Contract</strong><span>怎麼交接與驗收</span></div>
    <div class="road-step"><div class="road-dot"></div><strong>Skill</strong><span>程序如何重用</span></div>
    <div class="road-step"><div class="road-dot"></div><strong>Workflow</strong><span>工作如何組合</span></div>
  </div>
  <div class="grid grid-3 mt-44"><div class="card"><div class="num">01 / 問題</div><p>可執行，是否就代表可交付？</p></div><div class="card"><div class="num">02 / 方法</div><p>模組化思維能不能套用到工作？</p></div><div class="card"><div class="num">03 / 成長</div><p>AI 讓哪些工程判斷更早出現？</p></div></div>
  <div class="footer"><span class="micro">one case · widening lens</span><span class="micro">功能 → 模組 → 契約 → Skill → Workflow</span></div>
</div>

---

<!-- 03 -->
<div class="slide question">
  <div class="topline"><div class="eyebrow">opening tension</div><div class="page">03 / 32</div></div>
  <h1>能執行，<br><span class="yellow">是否就代表能交付？</span></h1>
  <div class="answer-row"><div class="answer good">HTTP 200 ≠ 合約相容</div><div class="answer bad">能跑 ≠ 能接</div></div>
  <div class="footer"><span class="micro">先不要回答，先看同一個需求的兩個結果。</span><span class="micro">CHAPTER 01 / 問題從哪裡開始？</span></div>
</div>

---

<!-- 04 -->
<div class="slide evidence-slide">
  <div class="topline"><div class="eyebrow">chapter 01 / the working result</div><div class="page">04 / 32</div></div>
  <div class="section-title"><h2>交辦一支訂單查詢 API，功能確實能跑</h2><p class="dek">需求很清楚：狀態、UTC 日期區間、分頁與總筆數。</p></div>
  <div class="evidence-layout">
    <div class="query-box"><div class="label">query</div><div class="query">?pageSize=3</div><div class="note">同一個查詢，讓兩條實作路徑各自回應。</div></div>
    <div class="result-box"><div class="result-head"><strong>Browser comparison</strong><span class="status">● 200 OK / both variants</span></div><div class="result-row"><span class="label">ai-direct</span><strong>3 items · total 42</strong><span class="mono accent">[42, 35, 28]</span></div><div class="result-row"><span class="label">project-convention</span><strong>3 items · total 42</strong><span class="mono accent">[42, 35, 28]</span></div><div class="result-row"><span class="label">provenance</span><span class="small">Chromium / MSW browser worker / bounded SQL evaluator</span><span class="mono yellow">no real DB</span></div></div>
  </div>
  <div class="footer"><span class="micro">evidence: browser E2E query matrix · synthetic original case</span><span class="micro">same behavior, different boundary</span></div>
</div>

---

<!-- 05 -->
<div class="slide contract-slide">
  <div class="topline"><div class="eyebrow">chapter 01 / contract</div><div class="page">05 / 32</div></div>
  <div class="section-title"><h2>相同資料，不同 envelope</h2><p class="dek">真正讓 Consumer 失敗的，不是查詢結果，而是結果被放在哪裡。</p></div>
  <div class="json-grid"><div class="json-card ai"><div class="json-title"><strong class="coral">AI-direct</strong><span>actual baseline source</span></div><div class="code">{<br>  <span class="dim">code:</span> <span class="safe">'OK'</span>,<br>  <span class="dim">message:</span> <span class="safe">'success'</span>,<br>  <span class="dim">data:</span> <span class="hot">[ item, item, item ]</span>,<br>  <span class="dim">totalCount:</span> <span class="hot">42</span><br>}</div></div><div class="json-card convention"><div class="json-title"><strong class="accent">Project-convention</strong><span>actual baseline source</span></div><div class="code">{<br>  <span class="dim">code:</span> <span class="safe">'OK'</span>,<br>  <span class="dim">message:</span> <span class="safe">'success'</span>,<br>  <span class="dim">data:</span> <span class="safe">{ items, totalCount }</span><br>}</div></div></div>
  <div class="bridge">existing consumer reads → <span class="mono">data.items</span> + <span class="mono">data.totalCount</span></div>
  <div class="verdict">同一個查詢可以成功，既有 Consumer 仍然只接受右邊的形狀。這是相容性問題，不是「哪一種 SQL 比較厲害」。</div>
  <div class="footer"><span class="micro">source: application.ts + existing-consumer.ts · baseline verified at build time</span><span class="micro">contract lives behind the field</span></div>
</div>

---

<!-- 06 -->
<div class="slide">
  <div class="topline"><div class="eyebrow">chapter 01 / responsibility</div><div class="page">06 / 32</div></div>
  <div class="section-title"><h2>契約也藏在命名與責任分層</h2><p class="dek">相容性不只存在於 JSON；它也存在於專案期待的責任邊界。</p></div>
  <div class="system">
    <div class="system-side"><h3 class="coral">AI-direct</h3><div class="layer"><strong>Controller</strong><span>接 request，直接進入查詢路徑</span></div><div class="layer"><strong>Repository</strong><span>組參數化 SQL，執行 count + page</span></div><div class="layer"><strong>DbTransport</strong><span>交給 browser / bounded evaluator</span></div></div>
    <div class="system-side"><h3 class="accent">Project-convention</h3><div class="layer"><strong>Controller</strong><span>解析 query，保留 API 邊界</span></div><div class="layer"><strong>Service</strong><span>協調 page 與 count 的工作</span></div><div class="layer"><strong>DAO → Drizzle</strong><span>ORM 產生 SQL，再走同一 transport</span></div></div>
  </div>
  <div class="path-note"><div class="note-card"><strong>同樣的功能</strong><br>不同的命名與分層，意味著不同的交接期待。</div><div class="note-card"><strong>不要過度解讀</strong><br>案例沒有說 raw SQL 或多層架構本身有問題。</div></div>
  <div class="footer"><span class="micro">the synthetic comparison is deliberately bounded</span><span class="micro">architecture is a local contract</span></div>
</div>

---

<!-- 07 -->
<div class="slide">
  <div class="topline"><div class="eyebrow">chapter 01 / handoff</div><div class="page">07 / 32</div></div>
  <div class="section-title"><h2>交辦寫的是功能，驗收依賴的是規格</h2><p class="dek">那些沒有寫在一句需求裡的東西，仍然會在交付時出現。</p></div>
  <div class="check-grid"><div class="check"><div class="mark">01</div><div><strong>Response contract</strong><span>Consumer 會從哪個路徑讀資料？</span></div></div><div class="check"><div class="mark">02</div><div><strong>Responsibility</strong><span>Controller、Service、DAO 各自負責什麼？</span></div></div><div class="check"><div class="mark">03</div><div><strong>Naming</strong><span>專案裡既有的名字，就是協作介面。</span></div></div><div class="check"><div class="mark">04</div><div><strong>Boundaries</strong><span>哪些檔案能改，哪些依賴不能碰？</span></div></div><div class="check"><div class="mark">05</div><div><strong>Acceptance</strong><span>功能、整合、測試與限制如何被證明？</span></div></div><div class="check"><div class="mark">→</div><div><strong>工程規格</strong><span>不是額外文件，是交付本身的一部分。</span></div></div></div>
  <div class="footer"><span class="micro">a useful prompt starts where the acceptance starts</span><span class="micro">CHAPTER 01 → CHAPTER 02</span></div>
</div>

---

<!-- 08 -->
<div class="slide divider">
  <div class="topline"><div class="eyebrow">chapter 02 / system view → work view</div><div class="page">08 / 32</div></div>
  <div class="chapter">02 / 從結果，回到模組</div>
  <h1>工作拆分，<br><span class="accent">如同模組設計</span></h1>
  <div class="line"></div>
  <p class="hint">先看一個方法如何和其他模組合作，再把同樣的問題套到「工作」上。</p>
  <div class="footer"><span class="micro">System View ↔ Work View</span><span class="micro">zoom out one level</span></div>
</div>

---

<!-- 09 -->
<div class="slide">
  <div class="topline"><div class="eyebrow">chapter 02 / interface</div><div class="page">09 / 32</div></div>
  <div class="section-title"><h2>一個方法，先把合作規格說清楚</h2><p class="dek">簽章不是裝飾：它把輸入、輸出與責任畫出邊界。</p></div>
  <div class="code-layout"><div class="code-panel"><div class="bar"><i></i><i></i><i></i><span style="margin-left:6px">application.ts · service-search</span></div><SourceExcerpt :start="78" :end="87" /></div><div class="annotation"><div class="tag">the interface</div><h3><span class="accent">OrderQuery</span> 進來，<br><span class="yellow">OrderPage</span> 出去。</h3><p>Consumer 不需要知道 DAO 如何產生 SQL；它只依賴穩定的型別與方法契約。</p><div class="pill-row"><span class="pill">Input</span><span class="pill">Output</span><span class="pill">Responsibility</span></div></div></div>
  <div class="footer"><span class="micro">code excerpt is imported from canonical source at build time</span><span class="micro">interface before implementation</span></div>
</div>

---

<!-- 10 -->
<div class="slide">
  <div class="topline"><div class="eyebrow">chapter 02 / system view</div><div class="page">10 / 32</div></div>
  <div class="section-title"><h2>System View：責任、介面、依賴</h2><p class="dek">把「查詢訂單」看成一條合作鏈，每個節點只承擔一段責任。</p></div>
  <div class="path"><div class="node"><strong>Controller</strong><span>HTTP / query boundary</span></div><div class="arrow">→</div><div class="node"><strong>OrderService</strong><span>coordinate page + count</span></div><div class="arrow">→</div><div class="node"><strong>OrderDao</strong><span>Drizzle query builder</span></div><div class="arrow">→</div><div class="node"><strong>DbTransport</strong><span>transport edge</span></div></div>
  <div class="grid grid-4 mt-44"><div class="card soft"><h3>Responsibility</h3><p>誰對哪一段結果負責？</p></div><div class="card soft"><h3>Interface</h3><p>用什麼形狀交換資訊？</p></div><div class="card soft"><h3>Dependency</h3><p>誰需要誰提供的能力？</p></div><div class="card soft"><h3>Encapsulation</h3><p>哪些細節不必外溢？</p></div></div>
  <div class="footer"><span class="micro">this is a bounded synthetic architecture, not a universal recipe</span><span class="micro">module design is collaboration design</span></div>
</div>

---

<!-- 11 -->
<div class="slide">
  <div class="topline"><div class="eyebrow">chapter 02 / work view</div><div class="page">11 / 32</div></div>
  <div class="section-title"><h2>System View 可以切換成 Work View</h2><p class="dek">把 runtime 的模組，換成完成系統所需的工作單元。</p></div>
  <div class="work-flow"><div class="work-step"><div class="step-no">WORK 01</div><h3>設計 Schema<br>／資料規則</h3><p>定義資料需要表達什麼。</p></div><div class="work-step"><div class="step-no">WORK 02</div><h3>實作 API</h3><p>把需求、契約和分層接起來。</p></div><div class="work-step"><div class="step-no">WORK 03</div><h3>前端整合</h3><p>讓 Consumer 讀到它期待的形狀。</p></div></div>
  <div class="path-note"><div class="note-card"><strong>交接物</strong><br>Schema、API contract、測試結果。</div><div class="note-card"><strong>重要限制</strong><br>這是工作交接示意，不是 runtime class 的一對一映射。</div></div>
  <div class="footer"><span class="micro">Work View = conceptual handoff map</span><span class="micro">same design questions, different object</span></div>
</div>

---

<!-- 12 -->
<div class="slide work-contract-slide">
  <div class="topline"><div class="eyebrow">chapter 02 / work contract</div><div class="page">12 / 32</div></div>
  <div class="section-title"><h2>一項工作，也需要完整工作契約</h2><p class="dek">把「請實作 API」從一句話，變成另一個人可以接手的界面。</p></div>
  <div class="contract"><div class="contract-item"><strong>INPUT</strong><p>需求、Schema、既有 API／Consumer 規範。</p></div><div class="contract-item"><strong>OUTPUT</strong><p>API 變更、測試與交付說明。</p></div><div class="contract-item"><strong>RESPONSIBILITY</strong><p>完成訂單查詢功能，並維持邊界。</p></div><div class="contract-item"><strong>CONSTRAINTS</strong><p>相容、分層、命名與修改範圍。</p></div><div class="contract-item"><strong>ACCEPTANCE</strong><p>功能、前端整合與測試通過。</p></div><div class="contract-item"><strong>→ CHECK</strong><p>未確認事項要被明確回報，而不是被默默補完。</p></div></div>
  <div class="footer"><span class="micro">a work contract makes collaboration inspectable</span><span class="micro">Input · Output · Responsibility · Constraints · Acceptance</span></div>
</div>

---

<!-- 13 -->
<div class="slide">
  <div class="topline"><div class="eyebrow">chapter 02 / encapsulation</div><div class="page">13 / 32</div></div>
  <div class="section-title"><h2>對外清楚，對內保留實作彈性</h2><p class="dek">封裝的是執行細節，不是把風險、依賴或驗收藏起來。</p></div>
  <div class="boundary"><div class="inside"><h3 class="accent">可以封裝</h3><ul><li>查詢如何被組成</li><li>資料如何經過 DAO</li><li>重複的檢查程序</li><li>工具與內部步驟</li></ul><div class="caption">private detail / implementation freedom</div></div><div class="outside"><h3 class="coral">不能忽略</h3><ul><li>Consumer 期待的 response</li><li>上游交接的輸入</li><li>下游需要的輸出</li><li>誰來驗收、如何證明</li></ul><div class="caption">shared contract / coordination cost</div></div></div>
  <div class="footer"><span class="micro">encapsulation is not permission to guess</span><span class="micro">next: put the contract in the AI interface</span></div>
</div>

---

<!-- 14 -->
<div class="slide divider">
  <div class="topline"><div class="eyebrow">chapter 03 / prompt → skill</div><div class="page">14 / 32</div></div>
  <div class="chapter">03 / 把工作契約交給 AI</div>
  <h1>從一段 Prompt，<br><span class="accent">到可重用的工作方法</span></h1>
  <div class="line"></div>
  <p class="hint">需求每次不同；規範、檢查與回報的方法，可以被封裝。</p>
  <div class="footer"><span class="micro">abstraction · encapsulation · reuse</span><span class="micro">one task is not one system</span></div>
</div>

---

<!-- 15 -->
<div class="slide">
  <div class="topline"><div class="eyebrow">chapter 03 / prompt</div><div class="page">15 / 32</div></div>
  <div class="section-title"><h2>Prompt 可以把隱含契約變成明確資訊</h2><p class="dek">不是把句子寫長，而是把交付時會被檢查的東西寫進來。</p></div>
  <div class="prompt"><div class="prompt-card before"><div class="label">原始交辦</div><blockquote>「幫我新增一支訂單查詢 API，支援日期、狀態與分頁。」</blockquote></div><div class="prompt-card after"><div class="label">工作契約版</div><blockquote>提供需求、相關程式與規範；沿用既有分層與 response contract；遵守修改邊界；執行測試；回報證據與未確認事項。</blockquote><div class="highlight-list"><span><b>+ context</b> 既有 Consumer／命名／分層</span><span><b>+ constraints</b> 不改動的邊界</span><span><b>+ acceptance</b> 測試與整合結果</span></div></div></div>
  <div class="footer"><span class="micro">a prompt is an interface to a piece of work</span><span class="micro">make the hidden contract inspectable</span></div>
</div>

---

<!-- 16 -->
<div class="slide">
  <div class="topline"><div class="eyebrow">chapter 03 / reuse</div><div class="page">16 / 32</div></div>
  <div class="section-title"><h2>每次任務不同，但執行方法可以重用</h2><p class="dek">把變動的內容和穩定的程序分開，協作才不必每次從零開始。</p></div>
  <div class="split-box"><div class="side"><h3 class="coral">每次不同</h3><div class="item-list"><div><b>01</b><span>這次要新增什麼功能？</span></div><div><b>02</b><span>這次輸入哪些背景與程式？</span></div><div><b>03</b><span>這次有哪些特殊限制？</span></div></div></div><div class="side"><h3 class="accent">可以重用</h3><div class="item-list"><div><b>01</b><span>如何讀取需求與背景？</span></div><div><b>02</b><span>如何確認範圍與未決事項？</span></div><div><b>03</b><span>如何測試、回報證據與限制？</span></div></div></div></div>
  <div class="footer"><span class="micro">variable input + reusable procedure</span><span class="micro">that is the opening for a Skill</span></div>
</div>

---

<!-- 17 -->
<div class="slide">
  <div class="topline"><div class="eyebrow">chapter 03 / skill</div><div class="page">17 / 32</div></div>
  <div class="section-title"><h2>Skill 封裝一類工作的執行程序</h2><p class="dek">它不是魔法，也不是把判斷拿走；它把一條可重用的路徑畫出來。</p></div>
  <div class="skill-layout"><div class="skill-core"><strong>Skill</strong><span>IMPLEMENT</span></div><div class="loop"><div class="loop-item"><b>01</b><strong>讀取需求／背景</strong><span>先知道自己被要求改什麼。</span></div><div class="loop-item"><b>02</b><strong>確認範圍／未決事項</strong><span>把假設變成可見問題。</span></div><div class="loop-item"><b>03</b><strong>實作／測試</strong><span>在既有邊界內完成工作。</span></div><div class="loop-item"><b>04</b><strong>回報證據／限制</strong><span>讓交付可以被接手與驗收。</span></div></div></div>
  <div class="footer"><span class="micro">reusable procedure · task-specific input</span><span class="micro">Skill = how one kind of work gets done</span></div>
</div>

---

<!-- 18 -->
<div class="slide">
  <div class="topline"><div class="eyebrow">chapter 03 → 04 / boundary</div><div class="page">18 / 32</div></div>
  <div class="section-title"><h2>Skill 是有邊界的工作單元，不是完整交付系統</h2><p class="dek">一個「怎麼做」的程序，仍然需要被放進更大的交付脈絡。</p></div>
  <div class="boundary"><div class="inside"><h3 class="accent">Skill 可以提供</h3><ul><li>一類工作的步驟</li><li>共用的檢查方法</li><li>一致的回報格式</li><li>可重用的注意事項</li></ul><div class="caption">execution method</div></div><div class="outside"><h3 class="coral">Skill 不會自動提供</h3><ul><li>需求是否完整</li><li>設計是否正確</li><li>上下游是否已就緒</li><li>整體交付是否可接受</li></ul><div class="caption">system context / integration / judgment</div></div></div>
  <div class="footer"><span class="micro">a bounded unit can be composed; it cannot compose itself</span><span class="micro">CHAPTER 04 / whole picture</span></div>
</div>

---

<!-- 19 -->
<div class="slide divider">
  <div class="topline"><div class="eyebrow">chapter 04 / whole picture</div><div class="page">19 / 32</div></div>
  <div class="chapter">04 / 從工作介面到 Whole Picture</div>
  <h1>一個 Skill 的外面，<br><span class="accent">還有整體交付</span></h1>
  <div class="line"></div>
  <p class="hint">拉遠，不是為了背流程；是為了看見誰依賴誰，以及哪裡會回頭。</p>
  <div class="footer"><span class="micro">SDLC as a dependency map</span><span class="micro">zoom out again</span></div>
</div>

---

<!-- 20 -->
<div class="slide handoff-slide">
  <div class="topline"><div class="eyebrow">chapter 04 / handoff</div><div class="page">20 / 32</div></div>
  <div class="section-title"><h2>上游工作的 Output，常常就是下游工作的 Input</h2><p class="dek">工作不是排隊；每個交接物都會成為下一個判斷的前提。</p></div>
  <div class="upstream"><div class="stream-card"><h3>需求分析</h3><p>條件、分頁行為、驗收問題被釐清。</p><span class="artifact">→ acceptance criteria</span></div><div class="stream-arrow">→</div><div class="stream-card"><h3>系統設計</h3><p>API contract、資料模型與責任分工被定義。</p><span class="artifact">→ API / schema contract</span></div></div>
  <div class="upstream" style="margin-top:15px"><div class="stream-card" style="grid-column:1 / 4; min-height:120px"><h3>程式實作</h3><p>只是在已經形成的輸入上，做下一段可驗收的工作。</p></div></div>
  <div class="footer"><span class="micro">work output becomes the next work's context</span><span class="micro">handoff is a design surface</span></div>
</div>

---

<!-- 21 -->
<div class="slide">
  <div class="topline"><div class="eyebrow">chapter 04 / map</div><div class="page">21 / 32</div></div>
  <div class="section-title"><h2>SDLC 是理解交付活動的地圖</h2><p class="dek">它幫我們定位活動與交接，不是宣告所有工作都必須線性發生。</p></div>
  <div class="sdlc"><div class="sdlc-step"><div class="sdlc-icon">01</div><strong>需求</strong><span>problem</span></div><div class="sdlc-step"><div class="sdlc-icon">02</div><strong>設計</strong><span>contract</span></div><div class="sdlc-step"><div class="sdlc-icon">03</div><strong>實作</strong><span>code</span></div><div class="sdlc-step"><div class="sdlc-icon">04</div><strong>測試</strong><span>evidence</span></div><div class="sdlc-step"><div class="sdlc-icon">05</div><strong>部署</strong><span>release</span></div><div class="sdlc-step last"><div class="sdlc-icon">06</div><strong>維運</strong><span>feedback</span></div><div class="sdlc-feedback"><svg viewBox="0 0 1000 50" preserveAspectRatio="none" aria-hidden="true"><defs><marker id="sdlc-feedback-arrow" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M 0 0 L 8 4 L 0 8 z" fill="currentColor" /></marker></defs><path d="M 1000 0 V 44 H 0 V 0" marker-end="url(#sdlc-feedback-arrow)" /></svg><span>維運回饋可回到需求／設計</span></div></div>
  <div class="sdlc-note">地圖的價值，在於讓「漏掉了什麼」和「誰需要什麼」變得可見。</div>
  <div class="footer"><span class="micro">map ≠ mandatory sequence</span><span class="micro">activities + handoffs + feedback</span></div>
</div>

---

<!-- 22 -->
<div class="slide">
  <div class="topline"><div class="eyebrow">chapter 04 / dependency</div><div class="page">22 / 32</div></div>
  <div class="section-title"><h2>Whole Picture 不只是記順序，而是理解依賴</h2><p class="dek">一個 response contract，會同時牽動 API、Consumer 與測試。</p></div>
  <div class="dep-map">
    <div class="dep-node contract"><strong>response contract</strong><span>data shape / consumer expectation</span></div>
    <div class="dep-bus" aria-hidden="true"><span></span><span></span><span></span></div>
    <div class="dep-node api"><strong>API design</strong><span>envelope + status</span></div>
    <div class="dep-node consumer"><strong>front-end consumer</strong><span>data.items / totalCount</span></div>
    <div class="dep-node test"><strong>verification</strong><span>same query, same expectation</span></div>
    <div class="dep-caption">概念依賴圖；只把案例中已驗證的 response shape 標出。</div>
  </div>
  <div class="verdict">測試不是流程終點：如果 Consumer 讀不到資料，回饋會要求我們回到設計與契約。</div>
  <div class="footer"><span class="micro">case fact: browser test compares both variants and consumer outcome</span><span class="micro">dependency before schedule</span></div>
</div>

---

<!-- 23 -->
<div class="slide divider">
  <div class="topline"><div class="eyebrow">chapter 05 / workflow</div><div class="page">23 / 32</div></div>
  <div class="chapter">05 / Workflow：組合、調整與取捨</div>
  <h1>理解依賴之後，<br><span class="accent">怎麼安排工作？</span></h1>
  <div class="line"></div>
  <p class="hint">同一組工作，可以有不同粒度、順序與回饋方式。</p>
  <div class="footer"><span class="micro">arrangement is a design decision</span><span class="micro">from map to movement</span></div>
</div>

---

<!-- 24 -->
<div class="slide">
  <div class="topline"><div class="eyebrow">chapter 05 / arrangements</div><div class="page">24 / 32</div></div>
  <div class="section-title"><h2>同一組工作，可以有不同安排方式</h2><p class="dek">差別不在名詞，而在交付粒度、回饋速度與風險怎麼被管理。</p></div>
  <div class="arrangements"><div class="arrange"><div class="label">01 / STAGE</div><h3>Waterfall</h3><p>先完成一段，再把輸出交給下一段。</p><div class="mini-flow">需求 → 設計 → 實作 → 測試</div></div><div class="arrange"><div class="label">02 / ITERATE</div><h3>Agile</h3><p>縮小交付粒度，先做狀態，再做日期，再做分頁。</p><div class="mini-flow">small slice ↻ feedback</div></div><div class="arrange"><div class="label">03 / INSIDE</div><h3>TDD</h3><p>放大實作內部，先讓失敗測試定義下一步。</p><div class="mini-flow">red → green → refactor</div></div></div>
  <div class="footer"><span class="micro">same work units · different composition</span><span class="micro">not a method popularity contest</span></div>
</div>

---

<!-- 25 -->
<div class="slide composition-slide">
  <div class="topline"><div class="eyebrow">chapter 05 / composition</div><div class="page">25 / 32</div></div>
  <div class="section-title"><h2>Skill 描述「怎麼做」，Workflow 描述「怎麼組合」</h2><p class="dek">一個是工作單元的內部程序；一個是多個工作單元的協作安排。</p></div>
  <div class="grid grid-2 mt-32"><div class="card tall" style="border-top:3px solid var(--violet)"><div class="num">SKILL / INSIDE</div><h3>Implement API</h3><p>讀取背景 → 確認範圍 → 實作 → 測試 → 回報</p></div><div class="card tall" style="border-top:3px solid var(--yellow)"><div class="num">WORKFLOW / BETWEEN</div><h3>交付一個 API</h3><p>需求釐清 → Spec → Tickets → Implement → Review / Verify</p></div></div>
  <div class="workflow"><div class="workflow-node"><strong>需求釐清</strong><span>問題被定義</span></div><div class="workflow-arrow">→</div><div class="workflow-node"><strong>Spec</strong><span>契約被寫下</span></div><div class="workflow-arrow">→</div><div class="workflow-node"><strong>Implement</strong><span>工作被執行</span></div><div class="workflow-arrow">→</div><div class="workflow-node"><strong>Verify</strong><span>結果被驗收</span></div></div>
  <div class="footer"><span class="micro">how-to ≠ how-the-pieces-fit</span><span class="micro">composition creates delivery</span></div>
</div>

---

<!-- 26 -->
<div class="slide">
  <div class="topline"><div class="eyebrow">chapter 05 / traceability</div><div class="page">26 / 32</div></div>
  <div class="section-title"><h2>Workflow 的品質，取決於交接與驗收</h2><p class="dek">每個節點都要留下下一個節點能使用、能檢查的東西。</p></div>
  <div class="trace"><div class="trace-card"><b>SPEC</b>條件、契約、限制與 acceptance。</div><div class="trace-card"><b>TICKET</b>責任、範圍、輸入與輸出。</div><div class="trace-card"><b>IMPLEMENT</b>變更、測試、未決事項。</div><div class="trace-card"><b>REVIEW</b>對照契約與修改邊界。</div><div class="trace-card"><b>VERIFY</b>可重現的結果與限制。</div></div>
  <div class="concept-label">這是規劃層級的 workflow 骨架，不宣稱 repository 中已有對應的正式 Spec／Ticket 產物。</div>
  <div class="verdict" style="margin-top:27px;border-left-color:var(--mint);background:rgba(128,225,192,.07);color:#bfeede">沒有交接物，就沒有可追溯的協作；沒有驗收，就只有「我覺得完成了」。</div>
  <div class="footer"><span class="micro">conceptual workflow, explicitly labelled</span><span class="micro">handoff → evidence → trust</span></div>
</div>

---

<!-- 27 -->
<div class="slide">
  <div class="topline"><div class="eyebrow">chapter 05 / trade-offs</div><div class="page">27 / 32</div></div>
  <div class="section-title"><h2>能拆分，不代表應該無限拆分</h2><p class="dek">好的架構與好的 Workflow，都在取捨 cohesion、coupling、interface 與 composition。</p></div>
  <div class="tradeoff"><div class="trade bad"><div class="mark">01</div><h3>拆分不足</h3><p>一個 Method／Prompt 包辦全部。責任集中，但邊界與檢查點消失。</p><div class="bottom">low handoff · high blind spot</div></div><div class="trade warn"><div class="mark">02</div><h3>過度拆分</h3><p>每個小步驟都變成一個 Skill、交接與批准。邊界清楚，但協作成本堆高。</p><div class="bottom">high handoff · high friction</div></div><div class="trade good"><div class="mark">03</div><h3>適當拆分</h3><p>依複雜度、風險與依賴，選擇足以驗收的工作粒度。</p><div class="bottom">fit the boundary to the work</div></div></div>
  <div class="footer"><span class="micro">there is no universal number of layers</span><span class="micro">design is deciding what not to split</span></div>
</div>

---

<!-- 28 -->
<div class="slide">
  <div class="topline"><div class="eyebrow">chapter 06 / growth</div><div class="page">28 / 32</div></div>
  <div class="section-title"><h2>寫 API → 模組 → 工作契約 → Skill → Workflow</h2><p class="dek">每一次放大視角，都是一次擴大工程判斷的範圍。</p></div>
  <div class="zoom"><div class="zoom-line"></div><div class="zoom-points"><div class="zoom-point"><div class="dot"></div><strong>寫 API</strong><span>功能</span></div><div class="zoom-point"><div class="dot"></div><strong>模組</strong><span>責任與介面</span></div><div class="zoom-point"><div class="dot"></div><strong>工作契約</strong><span>交接與驗收</span></div><div class="zoom-point"><div class="dot"></div><strong>Skill</strong><span>程序重用</span></div><div class="zoom-point"><div class="dot"></div><strong>Workflow</strong><span>組合與取捨</span></div></div></div>
  <div class="footer"><span class="micro">growth = holding a larger boundary with judgment</span><span class="micro">CHAPTER 06 / 回頭看</span></div>
</div>

---

<!-- 29 -->
<div class="slide big-statement">
  <div class="topline"><div class="eyebrow">chapter 06 / cognition</div><div class="page">29 / 32</div></div>
  <h1>AI 降低執行門檻，<br><span class="coral">卻讓認知門檻提前出現。</span></h1>
  <div class="support">一支 API 可以很快被寫出來；但如果不知道 Consumer 期待什麼，工程師仍然無法可靠地判斷「完成」。</div>
  <div class="stamp">AI-direct is a human-designed synthetic comparison · not a model evaluation claim</div>
  <div class="footer"><span class="micro">execution gets cheaper · judgment becomes earlier</span><span class="micro">what does “done” mean?</span></div>
</div>

---

<!-- 30 -->
<div class="slide cognition-slide">
  <div class="topline"><div class="eyebrow">chapter 06 / cognition</div><div class="page">30 / 32</div></div>
  <div class="section-title"><h2>AI 也可以協助跨越認知門檻</h2><p class="dek">不熟悉的工作邊界，和 AI 一起提問、查證、實驗。</p></div>
  <div class="cognition-map">
    <svg class="cognition-contours" viewBox="0 0 650 292" role="img" aria-label="認知範圍從熟悉的功能實作，向外擴展到交付、部署與驗收；AI 協助探索新的邊界。">
      <circle class="boundary-expanded" cx="339" cy="146" r="141" />
      <circle class="boundary-learning" cx="325" cy="146" r="102" />
      <circle class="boundary-known" cx="297" cy="146" r="63" />
      <text class="cognition-known-kicker" x="297" y="139" text-anchor="middle">已熟悉</text>
      <text class="cognition-known-label" x="297" y="164" text-anchor="middle">寫出功能</text>
      <text class="cognition-new-scope" x="447" y="132" text-anchor="middle">交付</text>
      <text class="cognition-new-scope" x="447" y="154" text-anchor="middle">部署</text>
      <text class="cognition-new-scope" x="447" y="176" text-anchor="middle">驗收</text>
      <circle class="cognition-ai-halo" cx="426" cy="45" r="27" />
      <circle class="cognition-ai-node" cx="426" cy="45" r="19" />
      <text class="cognition-ai-label" x="426" y="49" text-anchor="middle">AI</text>
    </svg>
    <div class="cognition-transfer"><span>新理解</span><div class="transfer-arrow"></div><strong>下次<br>Prompt / Skill</strong></div>
  </div>
  <div class="footer"><span class="micro">例：Vue 部署學習</span><span class="micro">a wider boundary, a stronger next prompt</span></div>
  <!--
  Speaker notes:
  Use the Vue deployment experience to describe a boundary that was not yet understood: how to define delivery, deployment, and acceptance. Explore it with AI through questions, evidence checks, and small experiments; carry the resulting understanding into a later prompt or skill. Evidence limits: Vue deployment is an experience narrative, not evidence from the Order API browser case. Build, log, and Apache are areas explored in that learning story, not verified diagnostics or outcomes. No deployment logs, test results, or successful deployment claim are available for this slide.
  -->
</div>

---

<!-- 31 -->
<div class="slide recap-slide">
  <div class="topline"><div class="eyebrow">closing / recap</div><div class="page">31 / 32</div></div>
  <div class="section-title"><h2>Recap：五個視角的推進</h2><p class="dek">回到開場的問題：可靠交付，是一連串可被設計的判斷。</p></div>
  <div class="recap-grid"><div class="recap-card"><b>01</b><p>可執行不等於可交付。</p></div><div class="recap-card"><b>02</b><p>規格與模組支援工程協作。</p></div><div class="recap-card"><b>03</b><p>工作契約可以封裝成 Skill。</p></div><div class="recap-card"><b>04</b><p>Skill 必須放在上下游與 SDLC 中理解。</p></div><div class="recap-card"><b>05</b><p>Workflow 需要依風險／依賴／成本取捨。</p></div><div class="recap-card"><b>→</b><p>接下來，讓 AI 幫你擴大可掌握的工作範圍。</p></div></div>
  <div class="footer"><span class="micro">one case · five lenses · one engineering habit</span><span class="micro">design the work you delegate</span></div>
</div>

---

<!-- 32 -->
<div class="slide ending">
  <div class="topline"><div class="eyebrow">ending / take it with you</div><div class="page">32 / 32</div></div>
  <h1>工程師不只要寫好程式，<br><span class="accent">更要學會設計工作。</span></h1>
  <div class="rule"></div>
  <p class="small">AI 也可以成為學習工程判斷的工具。</p>
  <div class="footer"><span class="micro">thank you</span><span class="micro">questions / discussion</span></div>
</div>
