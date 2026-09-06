from pymongo import MongoClient
from dotenv import load_dotenv
import os

load_dotenv()

MONGO_URI = os.getenv("MONGO_URI", "mongodb://localhost:27017")
if not MONGO_URI:
    MONGO_URI = "mongodb://localhost:27017"

DATABASE_NAME = os.getenv("DATABASE_NAME", "resume_screening")
if not DATABASE_NAME:
    DATABASE_NAME = "resume_screening"

client = MongoClient(MONGO_URI)

db = client[DATABASE_NAME]

candidate_collection = db["candidates"]
latest_uploaded_resume = None
user_collection = db["users"]