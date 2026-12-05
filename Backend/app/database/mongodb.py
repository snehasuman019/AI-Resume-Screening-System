import os
from dotenv import load_dotenv
from pymongo import MongoClient
from pymongo.errors import PyMongoError

load_dotenv()

MONGO_URI = os.getenv("MONGO_URI", "").strip()
DATABASE_NAME = os.getenv("DATABASE_NAME", "").strip()

if not MONGO_URI:
    raise RuntimeError("Missing required environment variable: MONGO_URI")

if not DATABASE_NAME:
    raise RuntimeError("Missing required environment variable: DATABASE_NAME")

client = MongoClient(
    MONGO_URI,
    serverSelectionTimeoutMS=5000,
    connectTimeoutMS=5000,
)

db = client[DATABASE_NAME]

candidate_collection = db["candidates"]
latest_uploaded_resume = None
user_collection = db["users"]


def check_db_connection() -> tuple[bool, str | None]:
    """Verify MongoDB connectivity without exposing connection secrets."""
    try:
        client.admin.command("ping")
        return True, None
    except PyMongoError as exc:
        return False, exc.__class__.__name__
