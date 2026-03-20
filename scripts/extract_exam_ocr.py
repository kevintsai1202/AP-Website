from __future__ import annotations

import argparse
from pathlib import Path

import fitz
import pytesseract
from PIL import Image


TESSERACT_PATH = Path(r"C:\Program Files\Tesseract-OCR\tesseract.exe")


def configure_tesseract() -> None:
    """設定 Tesseract 執行檔路徑。"""
    pytesseract.pytesseract.tesseract_cmd = str(TESSERACT_PATH)


def render_page_to_image(page: fitz.Page, scale: float) -> Image.Image:
    """將 PDF 頁面渲染成 PIL 影像，供 OCR 使用。"""
    # 提升解析度可改善掃描卷的 OCR 準確率。
    matrix = fitz.Matrix(scale, scale)
    pixmap = page.get_pixmap(matrix=matrix, alpha=False)
    return Image.frombytes("RGB", [pixmap.width, pixmap.height], pixmap.samples)


def extract_page_text(page: fitz.Page, scale: float, language: str) -> str:
    """對單頁 PDF 執行 OCR 並回傳辨識文字。"""
    image = render_page_to_image(page, scale)
    return pytesseract.image_to_string(image, lang=language)


def extract_pdf_text(pdf_path: Path, output_path: Path, scale: float, language: str) -> None:
    """逐頁擷取 PDF 文字並寫入中間文字檔。"""
    document = fitz.open(pdf_path)
    page_texts: list[str] = []

    for page_index in range(document.page_count):
        page = document[page_index]
        raw_text = extract_page_text(page, scale=scale, language=language).strip()
        page_texts.append(f"## Page {page_index + 1}\n\n{raw_text}\n")

    output_path.write_text("\n".join(page_texts), encoding="utf-8")


def parse_args() -> argparse.Namespace:
    """解析命令列參數。"""
    parser = argparse.ArgumentParser(description="將掃描型考題 PDF 轉為 OCR 文字。")
    parser.add_argument("pdf", type=Path, help="來源 PDF 路徑")
    parser.add_argument("output", type=Path, help="輸出文字檔路徑")
    parser.add_argument("--scale", type=float, default=2.5, help="頁面渲染倍率")
    parser.add_argument("--lang", default="eng", help="Tesseract 語系")
    return parser.parse_args()


def main() -> None:
    """程式進入點。"""
    configure_tesseract()
    args = parse_args()
    args.output.parent.mkdir(parents=True, exist_ok=True)
    extract_pdf_text(args.pdf, args.output, scale=args.scale, language=args.lang)


if __name__ == "__main__":
    main()
