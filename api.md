# API 文件

本任務為本機文件處理、詳解撰寫、答案校準、OCR 選項修正、課程主題整理與靜態網站開發流程，無後端 API、無對外 REST 介面。

## 靜態資料契約

`site/mock4.html` 透過 `site/data/mock4-data.js` 載入 `window.QUIZ_DATA`；`site/ap2024.html` 透過 `site/data/ap2024-data.js` 載入 `window.QUIZ_DATA`。此資料物件分為 `sectionA` 與 `sectionB`，供同一個 `site/app.js` 渲染不同學習模式。

```js
window.QUIZ_DATA = {
  sectionA: [
    {
      type: "multiple-choice",
      number: 1,
      label: "Mock 4 · 第 1 題",
      promptHtml: "<p>題目 HTML</p>",
      options: [{ key: "A", html: "選項 HTML" }],
      answer: "A",
      topic: ["課程主題"],
      explanationHtml: "<p>詳解 HTML</p>"
    }
  ],
  sectionB: [
    {
      type: "free-response",
      number: 1,
      label: "Mock 4 · Section II 第 1 題",
      promptHtml: "<p>題目 HTML</p>",
      topic: ["課程主題"],
      explanationHtml: "<h3>解題核心</h3>",
      code: "Java 參考程式",
      programNoteHtml: "<p>程式說明 HTML</p>"
    }
  ]
};
```

## 前端行為契約

- `sectionA` 使用單選題流程，提交後依 `answer` 即時判定正誤。
- `sectionB` 使用自由作答流程，提交後標記為自評模式，顯示 `explanationHtml`、`code` 與 `programNoteHtml`。
- `mock4.html` 必須提供兩個獨立入口：Section I 選擇題與 Section II 自由作答，並共用進度、作答紀錄與複盤 UI。
- `ap2024.html` 必須提供兩個獨立入口：2024 Section I 選擇題與 2024 Section II 自由作答，並共用進度、作答紀錄與複盤 UI。
