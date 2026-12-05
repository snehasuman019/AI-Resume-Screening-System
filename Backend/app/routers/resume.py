import os
from pathlib import Path

from fastapi import APIRouter, UploadFile, File, HTTPException, Depends
from app.dependencies import get_current_user

import app.database.mongodb as mongodb

from app.database.mongodb import db, check_db_connection
from app.services.pdf_parser import extract_text_from_pdf
from app.services.skill_extractor import extract_skills

UPLOAD_DIR = Path(__file__).resolve().parents[2] / "uploads"

router = APIRouter(
    prefix="/resume",
    tags=["Resume"]
)


def get_resume_path() -> str:

    if mongodb.latest_uploaded_resume is None:
        raise HTTPException(
            status_code=400,
            detail="Please upload a resume first."
        )

    resume_path = UPLOAD_DIR / mongodb.latest_uploaded_resume
    if not resume_path.is_file():
        raise HTTPException(
            status_code=400,
            detail="Uploaded resume file is no longer available. Please upload it again."
        )

    return str(resume_path)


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
            detail="Only PDF files are allowed."
        )

    os.makedirs(UPLOAD_DIR, exist_ok=True)

    file_path = UPLOAD_DIR / safe_filename

    contents = await file.read()
    if not contents:
        raise HTTPException(
            status_code=400,
            detail="Uploaded PDF file is empty."
        )

    with open(file_path, "wb") as f:
        f.write(contents)

    # Save latest uploaded filename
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