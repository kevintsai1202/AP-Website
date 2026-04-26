# 考題 PDF 轉 Markdown、中文翻譯、詳解、答案校準與測驗網站規格

## 1. 架構與選型
- 目標：將 `模2_SectionA.pdf`、`模2_SectionB.pdf`、`模考4_SecionA.pdf`、`模考4_SectionB.pdf`、`2024-sectionA.pdf` 與 `ap24-secionB.pdf` 轉為可閱讀的 Markdown，提供繁體中文翻譯版本，補充含課程主題標註的詳細參考解答，校準答案使其以正確程式結果與 Java 語義為準，並建立互動式測驗學習網站。
- 選型：
  - PDF 渲染：`PyMuPDF (fitz)`，用於將掃描型 PDF 每頁轉為影像。
  - OCR：`Tesseract OCR`，語系以 `eng` 為主，將英文考題轉成文字。
  - 文件輸出：`Markdown`，依章節、題號、選項結構整理。
- 產出：
  - 原文 OCR 中間檔
  - 中文 Markdown 結果檔
  - 參考解答 Markdown 檔
  - 題目對應課程主題說明
  - 經人工校準的答案與選項修正
  - 測驗網站靜態頁面與題庫資料檔
  - `mock4.html` 專區需同時支援 Mock 4 Section I 選擇題與 Mock 4 Section II 自由作答題，兩者以不同 section / mode 呈現。
  - `ap2024.html` 專區需同時支援 2024 Section I 選擇題與 2024 Section II 自由作答題，並沿用現有互動題庫架構。

## 2. 資料模型
```mermaid
classDiagram
    class PdfSource {
      +string fileName
      +int pageCount
    }

    class OcrPage {
      +int pageNumber
      +string rawText
    }

    class ExamQuestion {
      +string section
      +int questionNumber
      +string prompt
      +string[] options
      +string translation
      +string answer
      +string explanation
      +string topic
      +string code
      +string programNote
    }

    class QuizState {
      +int currentIndex
      +int score
      +string[] userAnswers
      +bool[] isCorrect
    }

    PdfSource --> OcrPage
    OcrPage --> ExamQuestion
```

## 3. 關鍵流程
1. 讀取 PDF 並確認是否為掃描型文件。
2. 將每頁渲染為高解析圖片。
3. 以 OCR 擷取英文考題文字。
4. 依 `Section A`、`Section B`、題號與選項重新整理。
5. 翻譯為繁體中文並輸出 Markdown。
6. 依題型補上選擇題詳細解析與自由作答題參考程式。
7. 每題標註所屬 Java / AP Computer Science A 課程主題，說明考察觀念。
8. 將題目與解答轉為網站題庫資料，提供作答、判題、進度與詳解檢視流程。
9. 逐題檢查答案是否符合正確程式執行結果；若 OCR 使選項失真，優先修正選項與答案文字，而不是沿用原本勾選結果。
10. 當使用者指出特定題目的 OCR 選項內容時，需回寫題本、詳解與網站題庫，保持三者一致。
11. Mock 4 Section II 需與既有 `mock4.html` 架構合併：左側導航加入 Section II，首頁模式卡加入自由作答入口，題庫資料放在 `window.QUIZ_DATA.sectionB`，每題需提供繁體中文題目、課程主題、解題核心、步驟、Java 參考程式與程式說明。
12. 2024 專區需建立獨立 `ap2024.html` 與 `site/data/ap2024-data.js`，不覆蓋主站與 Mock 4 題庫；Section I 沿用單選自動判題，Section II 沿用自由作答自評模式。

## 4. 虛擬碼
```text
for each pdf in exam_pdfs
  open pdf
  for each page in pdf
    render page to image
    run OCR with English model
    append page marker and raw text
  normalize OCR text
  group text by section and question number
  translate content to Traditional Chinese
  write markdown output
  solve each question
  map each question to course topic
  write answer markdown
  verify answers against actual Java semantics
  repair OCR-damaged options when needed
  transform markdown into quiz data
  if pdf belongs to Mock 4 Section B
    parse free-response questions and answers
    append questions under window.QUIZ_DATA.sectionB
    enable Section II entry points in mock4.html
  if pdf belongs to AP 2024
    build ap2024 markdown and answer files
    export window.QUIZ_DATA to ap2024-data.js
    create ap2024.html that reuses app.js
  render interactive learning website
```

## 5. 系統脈絡圖
```mermaid
flowchart LR
    User[使用者] --> Task[轉檔翻譯與解答任務]
    Task --> PDF[考題 PDF]
    Task --> OCR[Tesseract OCR]
    OCR --> Markdown[Markdown 文件]
    Task --> Answers[詳細參考解答]
    Task --> Site[互動測驗網站]
    Site --> Mock4[Mock 4 專區]
    Site --> AP2024[AP 2024 專區]
    Markdown --> User
    Answers --> User
    Site --> User
    Mock4 --> User
    AP2024 --> User
```

## 6. 容器/部署概觀
```mermaid
flowchart TD
    Local[Windows PowerShell 7+ 本機環境]
    Python[Python 3.14]
    Tesseract[Tesseract OCR]
    Files[專案工作目錄]

    Local --> Python
    Local --> Tesseract
    Python --> Files
```

## 7. 模組關係圖（Backend / Frontend）
```mermaid
flowchart LR
    OCRScript[OCR 腳本]
    RawText[OCR 原文]
    Translation[中文整理與翻譯]
    Answering[題目解答整理]
    QuizData[題庫資料轉換]
    Mock4Data[Mock 4 題庫資料]
    AP2024Data[AP 2024 題庫資料]
    WebUI[互動網站介面]
    Output[Markdown 與網站輸出]

    OCRScript --> RawText
    RawText --> Translation
    Translation --> Answering
    Translation --> Output
    Answering --> Output
    Answering --> QuizData
    Answering --> Mock4Data
    Answering --> AP2024Data
    QuizData --> WebUI
    Mock4Data --> WebUI
    AP2024Data --> WebUI
    WebUI --> Output
```

## 8. 序列圖
```mermaid
sequenceDiagram
    participant U as 使用者
    participant A as Codex
    participant P as PDF
    participant O as OCR
    participant M as Markdown
    participant S as Site

    U->>A: 將考題轉為 md 文件並翻成中文
    A->>P: 讀取 PDF
    A->>O: 執行逐頁 OCR
    O-->>A: 回傳英文文字
    A->>M: 重整並翻譯內容
    A->>M: 撰寫詳細參考解答與課程主題
    A->>M: 生成題庫資料與網站介面
    A->>S: 更新 Mock 4 Section II 入口與題庫
    A->>S: 建立 AP 2024 專區入口與題庫
    M-->>U: 交付 Markdown、答案與網站
```

## 9. ER 圖
```mermaid
erDiagram
    PDF_SOURCE ||--o{ OCR_PAGE : contains
    OCR_PAGE ||--o{ EXAM_QUESTION : extracts

    PDF_SOURCE {
      string file_name
      int page_count
    }

    OCR_PAGE {
      int page_number
      string raw_text
    }

    EXAM_QUESTION {
      int question_number
      string section
      string prompt
      string options
      string translation
      string answer
      string explanation
      string topic
      string code
      string program_note
    }

    QUIZ_STATE {
      int current_index
      int score
      string user_answers
      bool correctness
    }
```

## 10. 類別圖（後端關鍵類別）
```mermaid
classDiagram
    class ExamOcrExtractor {
      +extract(pdfPath)
    }

    class MarkdownWriter {
      +writeRawText(outputPath, pages)
      +writeTranslated(outputPath, questions)
      +writeAnswers(outputPath, answers)
      +writeTopicMapping(outputPath, topics)
    }

    class QuizDataBuilder {
      +buildSectionA()
      +buildSectionB()
      +buildMock4SectionA()
      +buildMock4SectionB()
      +buildAP2024SectionA()
      +buildAP2024SectionB()
      +export()
    }

    class QuizWebsite {
      +renderQuestion()
      +submitAnswer()
      +showFeedback()
      +showExplanation()
    }

    ExamOcrExtractor --> MarkdownWriter
    MarkdownWriter --> QuizDataBuilder
    QuizDataBuilder --> QuizWebsite
```

## 11. 流程圖
```mermaid
flowchart TD
    Start([開始]) --> CheckPdf{是否可直接抽字}
    CheckPdf -- 否 --> Render[渲染頁面為圖片]
    Render --> Ocr[執行 OCR]
    CheckPdf -- 是 --> Parse[直接解析文字]
    Ocr --> Parse
    Parse --> Translate[翻譯為繁體中文]
    Translate --> Answer[整理詳細參考解答]
    Answer --> Quiz[整理題庫資料]
    Quiz --> Dedicated{是否為專區頁}
    Dedicated -- Mock 4 --> MergeMock4[合併至 mock4.html 專區資料]
    Dedicated -- AP 2024 --> MergeAP2024[輸出至 ap2024.html 專區資料]
    Dedicated -- 否 --> Write[輸出 Markdown 與網站]
    MergeMock4 --> Write
    MergeAP2024 --> Write
    Write --> End([完成])
```

## 12. 狀態圖
```mermaid
stateDiagram-v2
    [*] --> 待處理
    待處理 --> OCR中
    OCR中 --> 整理中
    整理中 --> 翻譯中
    翻譯中 --> 解答整理中
    解答整理中 --> 主題標註中
    主題標註中 --> 網站開發中
    網站開發中 --> 已輸出
    已輸出 --> [*]
```
