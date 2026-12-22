# 簡報設計與維護指引

目前正式簡報是根目錄 `slides.md` 的 32 頁，使用 Slidev default theme、`styles/index.css` 的深色樣式與本機 Vue 元件。此文件描述目前版本；舊版明亮色系及元件規劃僅屬歷史探索。

- 維持 16:9 畫布、深色背景、明亮文字和薄荷綠重點；色彩變數以 `styles/index.css` 為準。
- 每頁保留清楚的主題、可閱讀的文字與留白；避免擁擠、重疊、裁切及低對比。
- 依敘事需要使用 Slidev 內建 Click。第 30 頁的回饋循環與兩側文字切換必須在 Click 前後都能正確呈現。
- 講者備註寫在投影片 Markdown 的 HTML 註解；Pages 產出的可編輯 PPTX 也會包含備註。
- 程式片段由 `components/SourceExcerpt.vue` 從 `examples/order-api/ts-v1/src/application.ts` 擷取。修改來源時，確認第 78–87 行仍為預期內容。
- 執行 README 的視覺驗收並人工檢查修改頁及 Click 狀態。PDF／PPTX 與網頁呈現方式可能不同，也應檢查輸出。

`outline/outline-v0.8.md` 與 Java 範例保留作歷史參考，不是目前簡報的內容依據。
