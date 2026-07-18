from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.routers.resume import router as resume_router
from app.routers.matching import router as matching_router
from app.routers.candidate import router as candidate_router
from app.routers.auth import router as auth_router

app = FastAPI(
    title="AI Resume Screening System",
    version="1.0.0",
    description="AI-powered Resume Screening and Candidate Matching System"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173"
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(resume_router)
app.include_router(matching_router)
app.include_router(candidate_router)
app.include_router(auth_router)