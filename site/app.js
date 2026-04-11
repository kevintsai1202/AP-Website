(function () {
    "use strict";

    /** 取得題庫資料，若未載入則回傳空結構。 */
    function getData() {
        return window.QUIZ_DATA || { sectionA: [], sectionB: [] };
    }

    /** 依題號建立穩定識別碼。 */
    function getQuestionId(mode, question) {
        return mode + "-" + String(question.number);
    }

    /** 將文字安全轉義，避免插入 HTML 時破壞結構。 */
    function escapeHtml(value) {
        return String(value)
            .replaceAll("&", "&amp;")
            .replaceAll("<", "&lt;")
            .replaceAll(">", "&gt;")
            .replaceAll("\"", "&quot;")
            .replaceAll("'", "&#39;");
    }

    const data = getData();
    const state = {
        mode: "sectionA",
        currentIndex: 0,
        answers: {
            sectionA: {},
            sectionB: {}
        },
        correctness: {
            sectionA: {},
            sectionB: {}
        }
    };

    const elements = {
        startSectionA: document.getElementById("start-section-a"),
        startSectionB: document.getElementById("start-section-b"),
        introCard: document.getElementById("intro-card"),
        questionCard: document.getElementById("question-card"),
        feedbackCard: document.getElementById("feedback-card"),
        resultsCard: document.getElementById("results-card"),
        questionKicker: document.getElementById("question-kicker"),
        questionTitle: document.getElementById("question-title"),
        questionType: document.getElementById("question-type"),
        questionBody: document.getElementById("question-body"),
        questionForm: document.getElementById("question-form"),
        optionsBox: document.getElementById("options-box"),
        freeResponseBox: document.getElementById("free-response-box"),
        freeResponseInput: document.getElementById("free-response-input"),
        submitAnswer: document.getElementById("submit-answer"),
        nextQuestion: document.getElementById("next-question"),
        feedbackTitle: document.getElementById("feedback-title"),
        feedbackBadge: document.getElementById("feedback-badge"),
        feedbackSummary: document.getElementById("feedback-summary"),
        feedbackTopic: document.getElementById("feedback-topic"),
        explanationPanel: document.getElementById("explanation-panel"),
        explanationContent: document.getElementById("explanation-content"),
        progressLabel: document.getElementById("progress-label"),
        progressValue: document.getElementById("progress-value"),
        progressFill: document.getElementById("progress-fill"),
        scoreValue: document.getElementById("score-value"),
        accuracyValue: document.getElementById("accuracy-value"),
        topicPeek: document.getElementById("topic-peek"),
        questionPills: document.getElementById("question-pills"),
        resultsTitle: document.getElementById("results-title"),
        resultsScore: document.getElementById("results-score"),
        resultsAccuracy: document.getElementById("results-accuracy"),
        resultsNextStep: document.getElementById("results-next-step"),
        reviewList: document.getElementById("review-list"),
        restartMode: document.getElementById("restart-mode"),
        statTotal: document.getElementById("stat-total"),
        modeChips: Array.from(document.querySelectorAll(".mode-chip")),
        modeCards: Array.from(document.querySelectorAll("[data-launch]"))
    };

    /** 取得目前模式題庫。 */
    function getQuestions() {
        return data[state.mode] || [];
    }

    /** 取得目前題目。 */
    function getCurrentQuestion() {
        return getQuestions()[state.currentIndex];
    }

    /** 取得題目的作答結果。 */
    function getStoredAnswer(question) {
        return state.answers[state.mode][getQuestionId(state.mode, question)];
    }

    /** 取得題目的判定結果。 */
    function getStoredCorrectness(question) {
        return state.correctness[state.mode][getQuestionId(state.mode, question)];
    }

    /** 取得目前模式已作答題數。 */
    function getAnsweredCount() {
        return Object.keys(state.answers[state.mode]).length;
    }

    /** 取得目前模式得分與表現。 */
    function getModeSummary() {
        const questions = getQuestions();
        const correctnessMap = state.correctness[state.mode];
        const values = Object.values(correctnessMap);
        const correctCount = values.filter(function (value) {
            return value === true;
        }).length;
        const reviewCount = values.filter(function (value) {
            return value === "review";
        }).length;
        const answeredCount = getAnsweredCount();
        const ratioBase = Math.max(answeredCount, 1);
        const ratio = state.mode === "sectionA"
            ? Math.round((correctCount / ratioBase) * 100)
            : Math.round((reviewCount / ratioBase) * 100);

        return {
            total: questions.length,
            answeredCount: answeredCount,
            correctCount: correctCount,
            reviewCount: reviewCount,
            ratio: ratio
        };
    }

    /** 統一切換顯示區塊。 */
    function toggleVisibility(element, shouldHide) {
        if (!element) return;
        element.classList.toggle("is-hidden", shouldHide);
    }

    /** 初始化頁首題數。 */
    function initStats() {
        const total = (data.sectionA || []).length + (data.sectionB || []).length;
        if (elements.statTotal) {
            elements.statTotal.textContent = String(total) + " 題";
        }
    }

    /** 同步模式切換按鈕狀態。 */
    function syncModeButtons() {
        elements.modeChips.forEach(function (chip) {
            chip.classList.toggle("is-active", chip.dataset.mode === state.mode);
        });
    }

    /** 啟動指定模式。 */
    function startMode(mode) {
        state.mode = mode;
        state.currentIndex = 0;
        state.answers[mode] = {};
        state.correctness[mode] = {};
        syncModeButtons();
        toggleVisibility(elements.introCard, true);
        toggleVisibility(elements.resultsCard, true);
        toggleVisibility(elements.feedbackCard, true);
        toggleVisibility(elements.questionCard, false);
        renderQuestion();
    }

    /** 切換模式但保留原模式紀錄。 */
    function switchMode(mode) {
        state.mode = mode;
        state.currentIndex = 0;
        syncModeButtons();
        toggleVisibility(elements.introCard, true);
        toggleVisibility(elements.resultsCard, true);
        toggleVisibility(elements.feedbackCard, true);
        toggleVisibility(elements.questionCard, false);
        renderQuestion();
    }

    /** 更新左側進度資訊。 */
    function updateSidebar() {
        const questions = getQuestions();
        const summary = getModeSummary();
        const currentQuestion = getCurrentQuestion();
        const displayScore = state.mode === "sectionA" ? summary.correctCount : summary.reviewCount;
        const topics = currentQuestion && Array.isArray(currentQuestion.topic) ? currentQuestion.topic : [];

        elements.progressLabel.textContent = state.mode === "sectionA" ? "Section I 進度" : "Section II 進度";
        elements.progressValue.textContent = summary.answeredCount + " / " + questions.length;
        elements.progressFill.style.width = questions.length === 0 ? "0%" : ((summary.answeredCount / questions.length) * 100) + "%";
        elements.scoreValue.textContent = String(displayScore);
        elements.accuracyValue.textContent = summary.ratio + "%";
        elements.topicPeek.textContent = topics.length > 0 ? topics.slice(0, 2).join(" / ") : "尚未開始";
        renderQuestionPills();
    }

    /** 渲染題號總覽。 */
    function renderQuestionPills() {
        const questions = getQuestions();

        elements.questionPills.innerHTML = questions.map(function (question, index) {
            const classes = ["question-pill"];
            const status = getStoredCorrectness(question);

            if (index === state.currentIndex) {
                classes.push("is-current");
            }
            if (status === true) {
                classes.push("is-correct");
            } else if (status === false) {
                classes.push("is-incorrect");
            } else if (status === "review") {
                classes.push("is-review");
            }

            return "<button type=\"button\" class=\"" + classes.join(" ") + "\" data-jump=\"" + index + "\">" + question.number + "</button>";
        }).join("");

        elements.questionPills.querySelectorAll("[data-jump]").forEach(function (button) {
            button.addEventListener("click", function () {
                state.currentIndex = Number(button.dataset.jump);
                renderQuestion();
            });
        });
    }

    /** 渲染選擇題選項。 */
    function renderOptions(question) {
        const selectedAnswer = getStoredAnswer(question);
        const status = getStoredCorrectness(question);

        elements.optionsBox.innerHTML = (question.options || []).map(function (option) {
            const checked = selectedAnswer === option.key ? "checked" : "";
            const disabled = typeof status === "boolean" ? "disabled" : "";
            return [
                "<label class=\"option-card\">",
                "  <input type=\"radio\" name=\"question-option\" value=\"" + escapeHtml(option.key) + "\" " + checked + " " + disabled + ">",
                "  <div>",
                "      <span class=\"option-card__key\">" + escapeHtml(option.key) + "</span>",
                "      <div>" + option.html + "</div>",
                "  </div>",
                "</label>"
            ].join("");
        }).join("");
    }

    /** 重設提交區顯示狀態。 */
    function resetActionState(question) {
        const status = getStoredCorrectness(question);
        const hasSubmitted = typeof status === "boolean" || status === "review";

        toggleVisibility(elements.submitAnswer, hasSubmitted);
        toggleVisibility(elements.nextQuestion, !hasSubmitted);
    }

    /** 顯示題目本體。 */
    function renderQuestion() {
        const question = getCurrentQuestion();

        if (!question) {
            renderResults();
            return;
        }

        toggleVisibility(elements.questionCard, false);
        toggleVisibility(elements.resultsCard, true);
        toggleVisibility(elements.feedbackCard, true);

        elements.questionKicker.textContent = state.mode === "sectionA" ? "Section I" : "Section II";
        elements.questionTitle.textContent = "第 " + question.number + " 題";
        elements.questionType.textContent = question.type === "multiple-choice" ? "單選題" : "自由作答";
        elements.questionBody.innerHTML = question.promptHtml || "<p>題目內容缺失。</p>";

        if (question.type === "multiple-choice") {
            renderOptions(question);
            toggleVisibility(elements.optionsBox, false);
            toggleVisibility(elements.freeResponseBox, true);
        } else {
            toggleVisibility(elements.optionsBox, true);
            toggleVisibility(elements.freeResponseBox, false);
            elements.freeResponseInput.value = getStoredAnswer(question) || "";
            elements.freeResponseInput.disabled = getStoredCorrectness(question) === "review";
        }

        resetActionState(question);
        if (typeof getStoredCorrectness(question) !== "undefined") {
            showFeedback(question, false);
        }

        updateSidebar();
    }

    /** 套用回饋徽章樣式。 */
    function setFeedbackBadge(statusClass, text) {
        elements.feedbackBadge.className = "feedback-badge " + statusClass;
        elements.feedbackBadge.textContent = text;
    }

    /** 組出課程主題標籤。 */
    function renderTopics(topics) {
        if (!Array.isArray(topics) || topics.length === 0) {
            return "<span class=\"tag\">未標註</span>";
        }
        return topics.map(function (topic) {
            return "<span class=\"tag\">" + escapeHtml(topic) + "</span>";
        }).join("");
    }

    /** 顯示單題回饋與詳解。 */
    function showFeedback(question, shouldScroll) {
        const answer = getStoredAnswer(question);
        const status = getStoredCorrectness(question);

        toggleVisibility(elements.feedbackCard, false);
        elements.feedbackTopic.innerHTML = renderTopics(question.topic);

        if (question.type === "multiple-choice") {
            const isCorrect = status === true;
            elements.feedbackTitle.textContent = isCorrect ? "答對了" : "這題答錯了";
            setFeedbackBadge(isCorrect ? "is-correct" : "is-incorrect", isCorrect ? "正確" : "錯誤");
            elements.feedbackSummary.innerHTML = isCorrect
                ? "你選了 <strong>" + escapeHtml(answer) + "</strong>，與標準答案一致。"
                : "你選了 <strong>" + escapeHtml(answer) + "</strong>，標準答案是 <strong>" + escapeHtml(question.answer) + "</strong>。";
            elements.explanationContent.innerHTML = [
                "<section>",
                "<h3>詳細解說</h3>",
                question.explanationHtml || "<p>目前沒有詳解內容。</p>",
                "</section>"
            ].join("");
        } else {
            elements.feedbackTitle.textContent = "已提交自由作答";
            setFeedbackBadge("is-review", "自評模式");
            elements.feedbackSummary.textContent = "這題屬於開放式題型，請對照下方解題核心、步驟與參考程式進行自我校正。";
            elements.explanationContent.innerHTML = [
                "<section>",
                question.explanationHtml || "<p>目前沒有解題核心與步驟說明。</p>",
                "</section>",
                question.code
                    ? "<section><h3>Java 參考程式</h3><pre><code>" + escapeHtml(question.code) + "</code></pre></section>"
                    : "",
                question.programNoteHtml
                    ? "<section><h3>程式說明</h3>" + question.programNoteHtml + "</section>"
                    : ""
            ].join("");
        }

        elements.explanationPanel.open = true;
        if (shouldScroll) {
            elements.feedbackCard.scrollIntoView({ behavior: "smooth", block: "start" });
        }
    }

    /** 處理提交答案。 */
    function handleSubmit(event) {
        event.preventDefault();

        const question = getCurrentQuestion();
        if (!question) {
            return;
        }

        const questionId = getQuestionId(state.mode, question);

        if (question.type === "multiple-choice") {
            const selected = elements.questionForm.querySelector("input[name='question-option']:checked");
            if (!selected) {
                window.alert("請先選擇一個答案。");
                return;
            }

            state.answers[state.mode][questionId] = selected.value;
            state.correctness[state.mode][questionId] = selected.value === question.answer;
            renderOptions(question);
        } else {
            const value = elements.freeResponseInput.value.trim();
            if (!value) {
                window.alert("請先輸入你的作答內容。");
                return;
            }

            state.answers[state.mode][questionId] = value;
            state.correctness[state.mode][questionId] = "review";
            elements.freeResponseInput.disabled = true;
        }

        resetActionState(question);
        updateSidebar();
        showFeedback(question, true);
    }

    /** 前往下一題或結果頁。 */
    function handleNextQuestion() {
        const questions = getQuestions();

        if (state.currentIndex >= questions.length - 1) {
            renderResults();
            return;
        }

        state.currentIndex += 1;
        renderQuestion();
    }

    /** 渲染每題複盤卡片。 */
    function renderReviewList() {
        const questions = getQuestions();

        elements.reviewList.innerHTML = questions.map(function (question) {
            const answer = getStoredAnswer(question);
            const status = getStoredCorrectness(question);
            const badgeClass = status === true
                ? "badge--correct"
                : status === false
                    ? "badge--incorrect"
                    : "badge--review";
            const badgeText = status === true
                ? "答對"
                : status === false
                    ? "答錯"
                    : "已提交";
            const answerLine = question.type === "multiple-choice"
                ? "<p><strong>你的答案：</strong>" + escapeHtml(answer || "未作答") + " / <strong>標準答案：</strong>" + escapeHtml(question.answer || "未提供") + "</p>"
                : "<p><strong>你的作答：</strong>" + escapeHtml(answer || "未作答") + "</p>";
            const explanation = question.type === "multiple-choice"
                ? (question.explanationHtml || "<p>目前沒有詳解內容。</p>")
                : [
                    question.explanationHtml || "",
                    question.code ? "<h4>Java 參考程式</h4><pre><code>" + escapeHtml(question.code) + "</code></pre>" : "",
                    question.programNoteHtml || ""
                ].join("");

            return [
                "<article class=\"review-card\">",
                "  <div class=\"review-card__header\">",
                "    <div>",
                "      <p class=\"eyebrow\">第 " + question.number + " 題</p>",
                "      <h3>" + escapeHtml(question.label || ("第 " + question.number + " 題")) + "</h3>",
                "    </div>",
                "    <span class=\"badge " + badgeClass + "\">" + badgeText + "</span>",
                "  </div>",
                "  <div class=\"review-card__meta\">" + renderTopics(question.topic) + "</div>",
                "  " + answerLine,
                "  <div class=\"review-card__explanation\">" + explanation + "</div>",
                "</article>"
            ].join("");
        }).join("");
    }

    /** 顯示結果頁。 */
    function renderResults() {
        const summary = getModeSummary();
        const scoreText = state.mode === "sectionA"
            ? summary.correctCount + " / " + summary.total
            : summary.reviewCount + " / " + summary.total;

        toggleVisibility(elements.questionCard, true);
        toggleVisibility(elements.feedbackCard, true);
        toggleVisibility(elements.resultsCard, false);

        elements.resultsTitle.textContent = state.mode === "sectionA"
            ? "Section I 測驗完成"
            : "Section II 解題工坊完成";
        elements.resultsScore.textContent = scoreText;
        elements.resultsAccuracy.textContent = summary.ratio + "%";
        elements.resultsNextStep.textContent = state.mode === "sectionA"
            ? "優先回看答錯題目的詳解"
            : "比對你的草稿與參考作答差異";
        renderReviewList();
        updateSidebar();
    }

    /** 重新開始目前模式。 */
    function restartCurrentMode() {
        state.answers[state.mode] = {};
        state.correctness[state.mode] = {};
        state.currentIndex = 0;
        toggleVisibility(elements.resultsCard, true);
        toggleVisibility(elements.feedbackCard, true);
        toggleVisibility(elements.questionCard, false);
        renderQuestion();
    }

    /** 綁定所有互動事件。 */
    function bindEvents() {
        if (elements.startSectionA) {
            elements.startSectionA.addEventListener("click", function () {
                startMode("sectionA");
            });
        }
        if (elements.startSectionB) {
            elements.startSectionB.addEventListener("click", function () {
                startMode("sectionB");
            });
        }

        elements.modeCards.forEach(function (button) {
            button.addEventListener("click", function () {
                startMode(button.dataset.launch);
            });
        });

        elements.modeChips.forEach(function (chip) {
            chip.addEventListener("click", function () {
                switchMode(chip.dataset.mode);
            });
        });

        if (elements.questionForm) {
            elements.questionForm.addEventListener("submit", handleSubmit);
        }

        if (elements.nextQuestion) {
            elements.nextQuestion.addEventListener("click", handleNextQuestion);
        }

        if (elements.restartMode) {
            elements.restartMode.addEventListener("click", restartCurrentMode);
        }
    }

    /** 題庫缺失時顯示保底訊息。 */
    function handleMissingData() {
        const total = (data.sectionA || []).length + (data.sectionB || []).length;
        if (total > 0) {
            return false;
        }

        document.body.innerHTML = "<main style=\"padding:24px;font-family:Manrope, sans-serif\">無法載入題庫資料，請先生成 <code>site/data/quiz-data.js</code>。</main>";
        return true;
    }

    /** 啟動網站。 */
    function bootstrap() {
        if (handleMissingData()) {
            return;
        }

        initStats();
        bindEvents();
        syncModeButtons();
        updateSidebar();
    }

    bootstrap();
}());
