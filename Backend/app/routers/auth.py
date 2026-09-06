import re
from datetime import datetime, timezone

from fastapi import APIRouter, HTTPException, Depends, Request
from fastapi.security import OAuth2PasswordRequestForm

from app.schemas.register import RegisterRequest
from app.schemas.login import LoginRequest
from app.database.mongodb import user_collection
from app.dependencies import get_current_user
from app.services.auth_service import (
    hash_password,
    verify_password,
    create_access_token
)

router = APIRouter(
    prefix="/auth",
    tags=["Authentication"]
)


@router.get("/")
def home():
    return {
        "message": "Authentication API Running"
    }


@router.post("/register")
def register(request: RegisterRequest):
    clean_email = request.email.strip().lower()
    clean_name = request.name.strip()

    existing_user = user_collection.find_one({
        "email": {"$regex": f"^{re.escape(clean_email)}$", "$options": "i"}
    })

    if existing_user:
        raise HTTPException(
            status_code=400,
            detail="Email already registered. Please sign in instead."
        )

    hashed_password = hash_password(request.password)

    user = {
        "name": clean_name,
        "email": clean_email,
        "password": hashed_password,
        "role": "Recruiter",
        "created_at": datetime.now(timezone.utc)
    }

    result = user_collection.insert_one(user)

    return {
        "message": "User registered successfully",
        "user_id": str(result.inserted_id)
    }


@router.post("/login")
async def login(request: Request):
    email = None
    password = None

    content_type = request.headers.get("content-type", "")
    if "application/json" in content_type:
        try:
            body = await request.json()
            email = body.get("email") or body.get("username")
            password = body.get("password")
        except Exception:
            pass
    elif "x-www-form-urlencoded" in content_type or "multipart/form-data" in content_type:
        try:
            form = await request.form()
            email = form.get("username") or form.get("email")
            password = form.get("password")
        except Exception:
            pass
    else:
        try:
            body = await request.json()
            email = body.get("email") or body.get("username")
            password = body.get("password")
        except Exception:
            try:
                form = await request.form()
                email = form.get("username") or form.get("email")
                password = form.get("password")
            except Exception:
                pass

    if not email or not password:
        raise HTTPException(
            status_code=400,
            detail="Email and password are required."
        )

    clean_email = str(email).strip().lower()

    user = user_collection.find_one({
        "email": {"$regex": f"^{re.escape(clean_email)}$", "$options": "i"}
    })

    if user is None:
        raise HTTPException(
            status_code=401,
            detail="Invalid email or password"
        )

    is_valid = verify_password(password, user["password"])

    if not is_valid:
        raise HTTPException(
            status_code=401,
            detail="Invalid email or password"
        )

    token = create_access_token({
        "sub": user["email"]
    })

    return {
        "access_token": token,
        "token_type": "bearer",
        "user": {
            "name": user.get("name", "Recruiter"),
            "email": user["email"],
            "role": user.get("role", "Recruiter")
        }
    }


@router.get("/me")
def get_me(
    current_user=Depends(get_current_user)
):
    return {
        "name": current_user.get("name", "Recruiter"),
        "email": current_user["email"],
        "role": current_user.get("role", "Recruiter")
    }


@router.get("/test-token")
def test_token(
    current_user=Depends(get_current_user)
):
    return {
        "message": "JWT Authentication Working",
        "user": {
            "name": current_user.get("name", "Recruiter"),
            "email": current_user["email"],
            "role": current_user.get("role", "Recruiter")
        }
    }