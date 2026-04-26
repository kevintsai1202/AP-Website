from __future__ import annotations

import json
import re
from pathlib import Path

ROOT_DIR = Path(__file__).resolve().parent.parent
OUTPUT_DIR = ROOT_DIR / "output"
MOCK4_DATA_PATH = ROOT_DIR / "site" / "data" / "mock4-data.js"

def read_existing_mock4_data() -> dict:
    """讀取現有 Mock 4 題庫，保留已人工校準的資料。"""
    if not MOCK4_DATA_PATH.exists():
        return {}

    text = MOCK4_DATA_PATH.read_text(encoding="utf-8")
    prefix = "window.QUIZ_DATA = "
    if not text.startswith(prefix):
        return {}

    try:
        return json.loads(text.removeprefix(prefix).rstrip().removesuffix(";"))
    except json.JSONDecodeError:
        return {}

def format_option_html(option_markdown: str) -> str:
    """格式化選項 HTML。"""
    lines = [line.strip().removeprefix("- ").strip() for line in option_markdown.strip().splitlines() if line.strip()]
    if len(lines) > 1:
        return "<br>".join(apply_inline_markdown(line) for line in lines)
    option_html = markdown_to_html(option_markdown).removeprefix("<p>").removesuffix("</p>")
    return option_html.replace("</code> / <code>", "</code><br><code>")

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
    """處理行內程式碼與粗體等簡單 Markdown。"""
    escaped = (
        text.replace("&", "&amp;")
        .replace("<", "&lt;")
        .replace(">", "&gt;")
    )
    escaped = re.sub(r"`([^`]+)`", r"<code>\1</code>", escaped)
    escaped = re.sub(r"\*\*([^*]+)\*\*", r"<strong>\1</strong>", escaped)
    return escaped

def markdown_to_html(markdown: str) -> str:
    """將有限範圍的 Markdown 轉為網站展示用 HTML。"""
    lines = markdown.strip().splitlines()
    html_parts: list[str] = []
    paragraph_buffer: list[str] = []
    list_buffer: list[str] = []
    list_tag: str | None = None
    code_buffer: list[str] = []
    code_language = ""
    table_buffer: list[str] = []

    def flush_paragraph() -> None:
        if paragraph_buffer:
            html_parts.append(f"<p>{apply_inline_markdown(' '.join(paragraph_buffer).strip())}</p>")
            paragraph_buffer.clear()

    def flush_list() -> None:
        nonlocal list_tag
        if list_buffer and list_tag:
            items = "".join(f"<li>{apply_inline_markdown(item)}</li>" for item in list_buffer)
            html_parts.append(f"<{list_tag}>{items}</{list_tag}>")
        list_buffer.clear()
        list_tag = None

    def flush_code() -> None:
        nonlocal code_language
        if code_buffer:
            code_text = "\n".join(code_buffer)
            class_attr = f' class="language-{code_language}"' if code_language else ""
            html_parts.append(f"<pre><code{class_attr}>{apply_inline_markdown(code_text)}</code></pre>")
        code_buffer.clear()
        code_language = ""

    def flush_table() -> None:
        if not table_buffer:
            return

        rows = [
            [apply_inline_markdown(cell.strip()) for cell in row.strip("|").split("|")]
            for row in table_buffer
            if row.strip() and not re.fullmatch(r"\|?(?:\s*[-:]+\s*\|)+\s*", row.strip())
        ]
        if not rows:
            table_buffer.clear()
            return

        header = rows[0]
        body = rows[1:]
        thead = "<thead><tr>" + "".join(f"<th>{cell}</th>" for cell in header) + "</tr></thead>"
        tbody = ""
        if body:
            tbody_rows = []
            for row in body:
                tbody_rows.append("<tr>" + "".join(f"<td>{cell}</td>" for cell in row) + "</tr>")
            tbody = "<tbody>" + "".join(tbody_rows) + "</tbody>"
        html_parts.append(f"<table>{thead}{tbody}</table>")
        table_buffer.clear()

    for line in lines:
        stripped = line.rstrip()
        if stripped.startswith("```"):
            flush_paragraph()
            flush_list()
            flush_table()
            if code_buffer:
                flush_code()
            else:
                code_language = stripped.removeprefix("```").strip()
            continue
        if code_language or code_buffer:
            code_buffer.append(stripped)
            continue
        if stripped.startswith("|") and stripped.endswith("|"):
            flush_paragraph()
            flush_list()
            table_buffer.append(stripped)
            continue
        flush_table()
        if not stripped:
            flush_paragraph()
            flush_list()
            continue
        heading_match = re.match(r"^(#{1,4})\s+(.+)$", stripped)
        if heading_match:
            flush_paragraph()
            flush_list()
            level = len(heading_match.group(1)) + 1
            html_parts.append(f"<h{level}>{apply_inline_markdown(heading_match.group(2).strip())}</h{level}>")
            continue
        unordered_match = re.match(r"^-\s+(.+)$", stripped)
        ordered_match = re.match(r"^\d+\.\s+(.+)$", stripped)
        if unordered_match:
            flush_paragraph()
            if list_tag not in {None, "ul"}:
                flush_list()
            list_tag = "ul"
            list_buffer.append(unordered_match.group(1).strip())
            continue
        if ordered_match:
            flush_paragraph()
            if list_tag not in {None, "ol"}:
                flush_list()
            list_tag = "ol"
            list_buffer.append(ordered_match.group(1).strip())
            continue
        paragraph_buffer.append(stripped)
    flush_paragraph()
    flush_list()
    flush_code()
    flush_table()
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

def parse_mock4_section_b_questions() -> list[dict]:
    """解析模考 4 Section B 題目。"""
    text = (OUTPUT_DIR / "mock4_sectionB_zh.md").read_text(encoding="utf-8")
    blocks = split_blocks_by_heading(text, r"^##\s+第\s+(\d+)\s+題\s*$")
    questions: list[dict] = []

    for number, block in blocks:
        questions.append({
            "type": "free-response",
            "number": int(number),
            "label": f"Mock 4 · Section II 第 {number} 題",
            "promptHtml": markdown_to_html(block),
        })

    return questions

def extract_section(block: str, title: str) -> str:
    """從詳解區塊擷取指定子章節內容。"""
    pattern = rf"^###\s+{re.escape(title)}\s*$([\s\S]*?)(?=^###\s+|\Z)"
    match = re.search(pattern, block, flags=re.MULTILINE)
    return match.group(1).strip() if match else ""

def parse_mock4_section_b_answers() -> dict[int, dict]:
    """解析模考 4 Section B 詳解。"""
    text = (OUTPUT_DIR / "mock4_sectionB_answers.md").read_text(encoding="utf-8")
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

def build_data():
    existing_data = read_existing_mock4_data()
    section_a_questions = existing_data.get("sectionA") or parse_mock4_section_a_questions()
    section_a_answers = parse_mock4_section_a_answers() if not existing_data.get("sectionA") else {}
    section_b_questions = parse_mock4_section_b_questions()
    section_b_answers = parse_mock4_section_b_answers()

    for question in section_a_questions:
        answer_data = section_a_answers.get(question["number"], {})
        question.update(answer_data)

    for question in section_b_questions:
        answer_data = section_b_answers.get(question["number"], {})
        question.update(answer_data)

    return {"sectionA": section_a_questions, "sectionB": section_b_questions}

def write_js_data(data):
    MOCK4_DATA_PATH.parent.mkdir(parents=True, exist_ok=True)
    json_text = json.dumps(data, ensure_ascii=False, indent=2)
    MOCK4_DATA_PATH.write_text(f"window.QUIZ_DATA = {json_text};\n", encoding="utf-8")

if __name__ == "__main__":
    write_js_data(build_data())
