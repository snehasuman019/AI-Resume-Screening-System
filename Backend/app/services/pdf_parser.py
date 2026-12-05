import fitz
from fastapi import HTTPException

def extract_text_from_pdf(pdf_path: str) -> str:
    """
    Extract text contents from a PDF file using PyMuPDF (fitz).
    Handles empty or malformed PDFs gracefully.
    """
    try:
        document = fitz.open(pdf_path)
        text = ""
        for page in document:
            text += page.get_text()
        document.close()
        return text.strip()
    except Exception as e:
        raise HTTPException(
            status_code=400,
            detail=f"Unable to read or parse PDF file: {str(e)}"
        )