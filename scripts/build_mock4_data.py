from __future__ import annotations

import json
import re
from pathlib import Path

ROOT_DIR = Path(__file__).resolve().parent.parent
OUTPUT_DIR = ROOT_DIR / "output"
MOCK4_DATA_PATH = ROOT_DIR / "site" / "data" / "mock4-data.js"

def format_option_html(option_markdown: str) -> str:
    """格式化選項 HTML。"""
    lines = [line.strip().removeprefix("- ").strip() for line in option_markdown.strip().splitlines() if line.strip()]
    if len(lines) > 1:
        return "<br>".join(apply_inline_markdown(line) for line in lines)
    option_html = markdown_to_html(option_markdown).removeprefix("<p>").removesuffix("</p>")
    return option_html

def split_blocks_by_heading(text: str, pattern: str) -> list[tuple[str, str]]:
    """依指定標題正規式切分內容區塊。"""
    matches = list(re.finditer(pattern, text, flags=re.MULTILINE))
    blocks: list[tuple[str, str]] = []
    for index, match in enumerate(matches):
        start = match.end()
        end = matches[index + 1].start() if index + 1 < len(matches) else len(text)
        blocks.append((match.group(1), text[start:end].strip()))
    return blocks

def apply_inline_markdown(text: str) -> str:
    """處理行內程式碼等。"""
    escaped = text.replace("&", "&amp;").replace("<", "&lt;").replace(">", "&gt;")
    escaped = re.sub(r"`([^`]+)`", r"<code>\1</code>", escaped)
    escaped = re.sub(r"\*\*([^*]+)\*\*", r"<strong>\1</strong>", escaped)
    return escaped

def markdown_to_html(markdown: str) -> str:
    """極簡 Markdown 轉 HTML 解析器。"""
    lines = markdown.strip().splitlines()
    html_parts: list[str] = []
    paragraph_buffer: list[str] = []
    code_buffer: list[str] = []
    code_language = ""

    def flush_paragraph():
        if paragraph_buffer:
            html_parts.append(f"<p>{apply_inline_markdown(' '.join(paragraph_buffer).strip())}</p>")
            paragraph_buffer.clear()

    def flush_code():
        nonlocal code_language
        if code_buffer:
            code_text = "\n".join(code_buffer)
            class_attr = f' class="language-{code_language}"' if code_language else ""
            html_parts.append(f"<pre><code{class_attr}>{apply_inline_markdown(code_text)}</code></pre>")
            code_buffer.clear()
            code_language = ""

    for line in lines:
        stripped = line.rstrip()
        if stripped.startswith("```"):
            flush_paragraph()
            if code_buffer:
                flush_code()
            else:
                code_language = stripped.removeprefix("```").strip()
            continue
        if code_language or code_buffer:
            code_buffer.append(stripped)
            continue
        if not stripped:
            flush_paragraph()
            continue
        paragraph_buffer.append(stripped)
    flush_paragraph()
    flush_code()
    return "\n".join(html_parts)

def parse_mock4_section_a_questions() -> list[dict]:
    """解析模考 4 Section A 題目。"""
    text = (OUTPUT_DIR / "mock4_sectionA_zh.md").read_text(encoding="utf-8")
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
            option_match = re.match(r"^- \(([A-E])\)\s+(.*)$", line)
            if option_match:
                in_options = True
                if current_option_key:
                    options.append({"key": current_option_key, "html": format_option_html("\n".join(current_option_lines))})
                current_option_key = option_match.group(1)
                current_option_lines = [option_match.group(2)]
                continue
            if in_options:
                current_option_lines.append(line)
            else:
                prompt_lines.append(line)
        if current_option_key:
            options.append({"key": current_option_key, "html": format_option_html("\n".join(current_option_lines))})
        questions.append({
            "type": "multiple-choice",
            "number": int(number),
            "label": f"Mock 4 · 第 {number} 題",
            "promptHtml": markdown_to_html("\n".join(prompt_lines).strip()),
            "options": options,
        })
    return questions

def parse_mock4_section_a_answers() -> dict[int, dict]:
    """解析模考 4 Section A 詳解。"""
    text = (OUTPUT_DIR / "mock4_sectionA_answers.md").read_text(encoding="utf-8")
    blocks = split_blocks_by_heading(text, r"^###\s+(\d+)\s*$")
    answer_map: dict[int, dict] = {}
    for number, block in blocks:
        answer_match = re.search(r"- \*\*(?:答案|Answer)\*\*\s*[:：]\s*(?:\()?[`]*([A-E])[`]*(?:\))?", block)
        if not answer_match:
            answer_match = re.search(r"- (?:答案|Answer)\s*[:：]\s*(?:\()?[`]*([A-E])[`]*(?:\))?", block)
        
        topic_match = re.search(r"- \*\*(?:課程主題|主題|Topic)\*\*\s*[:：]\s*(.+)", block)
        if not topic_match:
            topic_match = re.search(r"- (?:課程主題|主題|Topic)\s*[:：]\s*(.+)", block)
            
        explanation_match = re.search(r"- \*\*(?:詳細說明|解析|Explanation)\*\*\s*[:：]\s*([\s\S]+)$", block)
        if not explanation_match:
            explanation_match = re.search(r"- (?:詳細說明|解析|Explanation)\s*[:：]\s*([\s\S]+)$", block)
            
        answer_map[int(number)] = {
            "answer": answer_match.group(1) if answer_match else "",
            "topic": [topic_match.group(1).strip()] if topic_match else [],
            "explanationHtml": markdown_to_html(explanation_match.group(1).strip()) if explanation_match else "",
        }
    return answer_map

def build_data():
    questions = parse_mock4_section_a_questions()
    answers = parse_mock4_section_a_answers()
    for q in questions:
        ans_data = answers.get(q["number"], {})
        q.update(ans_data)
    return {"sectionA": questions, "sectionB": []}

def write_js_data(data):
    MOCK4_DATA_PATH.parent.mkdir(parents=True, exist_ok=True)
    json_text = json.dumps(data, ensure_ascii=False, indent=2)
    MOCK4_DATA_PATH.write_text(f"window.QUIZ_DATA = {json_text};\n", encoding="utf-8")

if __name__ == "__main__":
    write_js_data(build_data())
