import re
block = """
- **答案**: (A)
- **主題**: Basic Types & Variables
- **解析**: `int` 型別變數 `x`...
"""
answer_match = re.search(r"- \*\*(?:答案|Answer)\*\*\s*[:：]\s*(?:\()?[`]*([A-E])[`]*(?:\))?", block)
print("Match: ", answer_match)
if answer_match:
    print("Group 1: ", answer_match.group(1))
