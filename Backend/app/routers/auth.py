from datetime import datetime, UTC

from fastapi import APIRouter, HTTPException, Depends
from fastapi.security import OAuth2PasswordRequestForm

from app.schemas.register import RegisterRequest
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

    existing_user = user_collection.find_one(
        {
            "email": request.email
        }
    )

    if existing_user:

        raise HTTPException(
            status_code=400,
            detail="Email already registered"
        )

    hashed_password = hash_password(
        request.password
    )

    user = {
        "name": request.name,
        "email": request.email,
        "password": hashed_password,
        "role": "Recruiter",
        "created_at": datetime.now(UTC)
    }

    result = user_collection.insert_one(
        user
    )

    return {
        "message": "User registered successfully",
        "user_id": str(result.inserted_id)
    }


@router.post("/login")
def login(
    form_data: OAuth2PasswordRequestForm = Depends()
):

    print("\n========== LOGIN DEBUG ==========")
    print("Username entered:", form_data.username)
    print("Password entered:", form_data.password)

    user = user_collection.find_one(
        {
            "email": form_data.username
        }
    )

    print("User found:", user)

    if user is None:

        print("❌ No user found with this email.")

        raise HTTPException(
            status_code=401,
            detail="Invalid email or password"
        )

    print("Stored Hash:", user["password"])

    is_valid = verify_password(
        form_data.password,
        user["password"]
    )

    print("Password Match:", is_valid)

    if not is_valid:

        print("❌ Password verification failed.")

        raise HTTPException(
            status_code=401,
            detail="Invalid email or password"
        )

    print("✅ Password verified successfully.")

    token = create_access_token(
        {
            "sub": user["email"]
        }
    )

    print("JWT Token Created Successfully")
    print("================================\n")

    return {
        "access_token": token,
        "token_type": "bearer"
    }


@router.get("/me")
def get_me(

    current_user=Depends(get_current_user)

):

    return {

        "name": current_user["name"],

        "email": current_user["email"],

        "role": current_user["role"]

    }


@router.get("/test-token")
def test_token(
    current_user=Depends(get_current_user)
):

    return {

        "message": "JWT Authentication Working",

        "user": {

            "name": current_user["name"],

            "email": current_user["email"],

            "role": current_user["role"]

        }

    }

    