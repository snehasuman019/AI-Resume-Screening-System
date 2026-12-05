import os
from dotenv import load_dotenv
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware

from app.database.mongodb import check_db_connection
from app.routers.resume import router as resume_router
from app.routers.matching import router as matching_router
from app.routers.candidate import router as candidate_router
from app.routers.auth import router as auth_router

load_dotenv()


def _build_allowed_origins() -> list[str]:
    origins = [
        "http://localhost:5173",
        "http://127.0.0.1:5173",
    ]
    raw_origins = os.getenv("CORS_ORIGINS", "")
    frontend_url = os.getenv("FRONTEND_URL", "")
    for item in [*raw_origins.split(","), frontend_url]:
        cleaned = item.strip().rstrip("/")
        if cleaned and cleaned not in origins:
            origins.append(cleaned)
    return origins


app = FastAPI(
    title="AI Resume Screening System",
    version="1.0.0",
    description="AI-powered Resume Screening and Candidate Matching System"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=_build_allowed_origins(),
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/", tags=["Health"])
def root():
    return {
        "service": "AI Resume Screening System",
        "status": "running",
        "docs": "/docs",
    }


@app.get("/health", tags=["Health"])
def health_check():
    db_ok, db_error = check_db_connection()
    if not db_ok:
        raise HTTPException(
            status_code=503,
            detail=f"Database unavailable ({db_error})",
        )
    return {
        "status": "healthy",
        "database": "connected",
    }


app.include_router(resume_router)
app.include_router(matching_router)
app.include_router(candidate_router)
app.include_router(auth_router)