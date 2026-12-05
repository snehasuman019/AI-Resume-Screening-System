import os
from pathlib import Path

from fastapi import APIRouter, UploadFile, File, HTTPException, Depends
from app.dependencies import get_current_user

import app.database.mongodb as mongodb

from app.database.mongodb import db, check_db_connection
from app.services.pdf_parser import extract_text_from_pdf
from app.services.skill_extractor import extract_skills

UPLOAD_DIR = Path(__file__).resolve().parents[2] / "uploads"
MAX_FILE_SIZE = 10 * 1024 * 1024  # 10 MB

router = APIRouter(
    prefix="/resume",
    tags=["Resume"]
)


def get_resume_path() -> str:
    if mongodb.latest_uploaded_resume:
        candidate_path = UPLOAD_DIR / Path(mongodb.latest_uploaded_resume).name
        if candidate_path.is_file():
            return str(candidate_path)

    if UPLOAD_DIR.is_dir():
        pdfs = [p for p in UPLOAD_DIR.iterdir() if p.is_file() and p.suffix.lower() == ".pdf"]
        if pdfs:
            latest = max(pdfs, key=lambda p: p.stat().st_mtime)
            mongodb.latest_uploaded_resume = latest.name
            return str(latest)

    raise HTTPException(
        status_code=400,
        detail="Please upload a resume first."
    )


@router.get("/")
def home():
    return {
        "message": "Resume Screening System API Running"
    }


@router.get("/health")
def health():
    return {
        "status": "healthy"
    }


@router.post("/upload")
async def upload_resume(
    file: UploadFile = File(...),
    current_user=Depends(get_current_user)
):
    safe_filename = Path(file.filename or "").name
    if not safe_filename or not safe_filename.lower().endswith(".pdf"):
        raise HTTPException(
            status_code=400,
            detail="Only PDF files (.pdf) are allowed."
        )

    contents = await file.read()

    if len(contents) == 0:
        raise HTTPException(
            status_code=400,
            detail="Uploaded PDF file is empty (0 bytes)."
        )

    if len(contents) > MAX_FILE_SIZE:
        raise HTTPException(
            status_code=400,
            detail="File size exceeds maximum allowed limit of 10 MB."
        )

    os.makedirs(UPLOAD_DIR, exist_ok=True)

    file_path = UPLOAD_DIR / safe_filename

    with open(file_path, "wb") as f:
        f.write(contents)

    mongodb.latest_uploaded_resume = safe_filename

    return {
        "message": "Resume uploaded successfully",
        "filename": safe_filename,
        "path": f"uploads/{safe_filename}"
    }


@router.get("/parse")
def parse_resume():

    resume_path = get_resume_path()

    text = extract_text_from_pdf(resume_path)

    return {
        "resume": mongodb.latest_uploaded_resume,
        "text": text[:1000]
    }


@router.get("/skills")
def skills():

    resume_path = get_resume_path()

    text = extract_text_from_pdf(resume_path)

    skills = extract_skills(text)

    return {
        "resume": mongodb.latest_uploaded_resume,
        "skills": skills
    }


@router.get("/database-test")
def database_test():
    db_ok, db_error = check_db_connection()
    if not db_ok:
        raise HTTPException(
            status_code=503,
            detail=f"Database connection failed ({db_error})"
        )

    return {
        "database": db.name,
        "status": "Connected Successfully"
    }
