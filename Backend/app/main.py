import os
from dotenv import load_dotenv
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.routers.resume import router as resume_router
from app.routers.matching import router as matching_router
from app.routers.candidate import router as candidate_router
from app.routers.auth import router as auth_router

load_dotenv()

app = FastAPI(
    title="AI Resume Screening System",
    version="1.0.0",
    description="AI-powered Resume Screening and Candidate Matching System"
)

origins = [
    "http://localhost:5173",
    "http://127.0.0.1:5173",
    "http://localhost:5174",
    "http://127.0.0.1:5174",
    "http://localhost:3000",
]

frontend_url = os.getenv("FRONTEND_URL", "").strip()
if frontend_url and frontend_url not in origins:
    origins.append(frontend_url)

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_origin_regex=r"https?://(localhost|127\.0\.0\.1|172\.\d+\.\d+\.\d+|\d+\.\d+\.\d+\.\d+|[a-zA-Z0-9.-]+)(:\d+)?",
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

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