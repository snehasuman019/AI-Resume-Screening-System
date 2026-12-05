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
        "https://screenai-phi.vercel.app",
        "http://localhost:5173",
        "http://127.0.0.1:5173",
        "http://localhost:5174",
        "http://127.0.0.1:5174",
        "http://localhost:3000",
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


@app.on_event("startup")
def seed_default_user():
    seed_enabled = os.getenv("SEED_DEFAULT_USER", "false").strip().lower() in ("true", "1", "yes")
    if not seed_enabled:
        return

    seed_email = os.getenv("DEFAULT_USER_EMAIL", "").strip().lower()
    seed_password = os.getenv("DEFAULT_USER_PASSWORD", "").strip()
    seed_name = os.getenv("DEFAULT_USER_NAME", "Recruiter").strip()

    if not seed_email or not seed_password:
        return

    try:
        from app.database.mongodb import user_collection
        from app.services.auth_service import hash_password
        from datetime import datetime, timezone

        existing = user_collection.find_one({"email": seed_email})
        if not existing:
            user_collection.insert_one({
                "name": seed_name,
                "email": seed_email,
                "password": hash_password(seed_password),
                "role": "Recruiter",
                "created_at": datetime.now(timezone.utc)
            })
            print("Development seed user account initialized.")
    except Exception as e:
        print(f"Startup user seeding warning: {e}")
