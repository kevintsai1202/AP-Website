from __future__ import annotations

import json
import re
from pathlib import Path

from build_quiz_site_data import (
    extract_section,
    format_option_html,
    markdown_to_html,
    split_blocks_by_heading,
)


ROOT_DIR = Path(__file__).resolve().parent.parent
OUTPUT_DIR = ROOT_DIR / "output"
SITE_DATA_PATH = ROOT_DIR / "site" / "data" / "ap2024-data.js"

SECTION_A_QUESTIONS_PATH = OUTPUT_DIR / "ap2024_sectionA_zh.md"
SECTION_A_ANSWERS_PATH = OUTPUT_DIR / "ap2024_sectionA_answers.md"
SECTION_B_QUESTIONS_PATH = OUTPUT_DIR / "ap2024_sectionB_zh.md"
SECTION_B_ANSWERS_PATH = OUTPUT_DIR / "ap2024_sectionB_answers.md"


def parse_section_a_questions() -> list[dict]:
    """解析 AP 2024 Section I 題本，轉為選擇題資料。"""
    text = SECTION_A_QUESTIONS_PATH.read_text(encoding="utf-8")
    blocks = split_blocks_by_heading(text, r"^###\s+(\d+)\s*$")
    questions: list[dict] = []

    for number, block in blocks:
        lines = block.splitlines()
        prompt_lines: list[str] = []
        options: list[dict] = []
        current_option_key = ""
        current_option_lines: list[str] = []
        in_options = False

        for line in lines:
            option_match = re.match(r"^-\s+\(([A-E])\)\s*(.*)$", line)
            if option_match:
                in_options = True
                if current_option_key:
                    options.append({
                        "key": current_option_key,
                        "html": format_option_html("\n".join(current_option_lines)),
                    })
                current_option_key = option_match.group(1)
                current_option_lines = [option_match.group(2)]
                continue

            if in_options:
                current_option_lines.append(line)
            else:
                prompt_lines.append(line)

        if current_option_key:
            options.append({
                "key": current_option_key,
                "html": format_option_html("\n".join(current_option_lines)),
            })

        questions.append({
            "type": "multiple-choice",
            "number": int(number),
            "label": f"AP 2024 · Section I 第 {number} 題",
            "promptHtml": markdown_to_html("\n".join(prompt_lines).strip()),
            "options": options,
        })

    return questions


def parse_section_a_answers() -> dict[int, dict]:
    """解析 AP 2024 Section I 詳解，補上答案、主題與解說。"""
    text = SECTION_A_ANSWERS_PATH.read_text(encoding="utf-8")
    blocks = split_blocks_by_heading(text, r"^###\s+(\d+)\s*$")
    answer_map: dict[int, dict] = {}

    for number, block in blocks:
        answer_match = re.search(r"- 答案：`?([A-E])`?", block)
        topic_match = re.search(r"- 課程主題：(.+)", block)
        explanation_match = re.search(r"- 詳細說明：([\s\S]+)$", block)
        answer_map[int(number)] = {
            "answer": answer_match.group(1) if answer_match else "",
            "topic": [topic_match.group(1).strip()] if topic_match else [],
            "explanationHtml": markdown_to_html(explanation_match.group(1).strip()) if explanation_match else "",
        }

    return answer_map


def parse_section_b_questions() -> list[dict]:
    """解析 AP 2024 Section II 題本，轉為自由作答資料。"""
    text = SECTION_B_QUESTIONS_PATH.read_text(encoding="utf-8")
    blocks = split_blocks_by_heading(text, r"^##\s+第\s+(\d+)\s+題\s*$")
    questions: list[dict] = []

    for number, block in blocks:
        questions.append({
            "type": "free-response",
            "number": int(number),
            "label": f"AP 2024 · Section II 第 {number} 題",
            "promptHtml": markdown_to_html(block),
        })

    return questions


def parse_section_b_answers() -> dict[int, dict]:
    """解析 AP 2024 Section II 詳解，補上主題、參考程式與說明。"""
    text = SECTION_B_ANSWERS_PATH.read_text(encoding="utf-8")
    blocks = split_blocks_by_heading(text, r"^##\s+第\s+(\d+)\s+題\s*$")
    answer_map: dict[int, dict] = {}

    for number, block in blocks:
        topic_section = extract_section(block, "課程主題")
        core_section = extract_section(block, "解題核心")
        steps_section = extract_section(block, "步驟說明")
        code_section = extract_section(block, "Java 參考程式")
        note_section = extract_section(block, "程式說明")

        code_match = re.search(r"```(?:java)?\n([\s\S]*?)```", code_section)
        topics = [
            re.sub(r"^-\s+", "", line.strip())
            for line in topic_section.splitlines()
            if line.strip().startswith("- ")
        ]

        explanation_parts: list[str] = []
        if core_section:
            explanation_parts.append("<h4>解題核心</h4>")
            explanation_parts.append(markdown_to_html(core_section))
        if steps_section:
            explanation_parts.append("<h4>步驟說明</h4>")
            explanation_parts.append(markdown_to_html(steps_section))

        answer_map[int(number)] = {
            "topic": topics,
            "explanationHtml": "".join(explanation_parts),
            "code": code_match.group(1).strip() if code_match else "",
            "programNoteHtml": markdown_to_html(note_section) if note_section else "",
        }

    return answer_map


def build_data() -> dict:
    """整合 AP 2024 題本與詳解資料。"""
    section_a_questions = parse_section_a_questions()
    section_a_answers = parse_section_a_answers()
    section_b_questions = parse_section_b_questions()
    section_b_answers = parse_section_b_answers()

    for question in section_a_questions:
        question.update(section_a_answers.get(question["number"], {}))

    for question in section_b_questions:
        question.update(section_b_answers.get(question["number"], {}))

    data = {
        "sectionA": section_a_questions,
        "sectionB": section_b_questions,
    }
    validate_data(data)
    return data


def validate_data(data: dict) -> None:
    """檢查題庫數量與必要欄位，避免輸出不完整資料。"""
    if len(data["sectionA"]) != 40:
        raise ValueError(f"AP 2024 Section I 題數錯誤：{len(data['sectionA'])}")
    if len(data["sectionB"]) != 4:
        raise ValueError(f"AP 2024 Section II 題數錯誤：{len(data['sectionB'])}")

    for question in data["sectionA"]:
        if not question.get("answer") or not question.get("options"):
            raise ValueError(f"Section I 第 {question['number']} 題缺少答案或選項")

    for question in data["sectionB"]:
        if not question.get("code") or not question.get("explanationHtml"):
            raise ValueError(f"Section II 第 {question['number']} 題缺少參考程式或詳解")


def write_quiz_data_js(data: dict) -> None:
    """輸出 AP 2024 網頁可直接載入的 JS 題庫檔。"""
    SITE_DATA_PATH.parent.mkdir(parents=True, exist_ok=True)
    json_text = json.dumps(data, ensure_ascii=False, indent=2)
    SITE_DATA_PATH.write_text(f"window.QUIZ_DATA = {json_text};\n", encoding="utf-8")


def main() -> None:
    """程式進入點。"""
    data = build_data()
    write_quiz_data_js(data)


if __name__ == "__main__":
    main()
