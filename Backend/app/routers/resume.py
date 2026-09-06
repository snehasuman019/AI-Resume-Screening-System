import os

from fastapi import APIRouter, UploadFile, File, HTTPException, Depends
from app.dependencies import get_current_user

import app.database.mongodb as mongodb

from app.database.mongodb import db
from app.services.pdf_parser import extract_text_from_pdf
from app.services.skill_extractor import extract_skills


router = APIRouter(
    prefix="/resume",
    tags=["Resume"]
)


def get_resume_path():
    if mongodb.latest_uploaded_resume and os.path.exists(f"uploads/{mongodb.latest_uploaded_resume}"):
        return f"uploads/{mongodb.latest_uploaded_resume}"

    if os.path.exists("uploads"):
        pdfs = [os.path.join("uploads", f) for f in os.listdir("uploads") if f.lower().endswith(".pdf")]
        if pdfs:
            latest = max(pdfs, key=os.path.getmtime)
            filename = os.path.basename(latest)
            mongodb.latest_uploaded_resume = filename
            return latest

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


MAX_FILE_SIZE = 10 * 1024 * 1024  # 10 MB


@router.post("/upload")
async def upload_resume(
    file: UploadFile = File(...),
    current_user=Depends(get_current_user)
):
    if not file.filename or not file.filename.lower().endswith(".pdf"):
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

    os.makedirs("uploads", exist_ok=True)

    file_path = f"uploads/{file.filename}"

    with open(file_path, "wb") as f:
        f.write(contents)

    mongodb.latest_uploaded_resume = file.filename

    return {
        "message": "Resume uploaded successfully",
        "filename": file.filename,
        "path": file_path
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

    return {
        "database": db.name,
        "status": "Connected Successfully"
    }