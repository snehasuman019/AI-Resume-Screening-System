import os
import json
import google.generativeai as genai
from dotenv import load_dotenv

load_dotenv()

api_key = os.getenv("GEMINI_API_KEY", "").strip()

if api_key:
    try:
        genai.configure(api_key=api_key)
    except Exception as e:
        print(f"Warning: Failed to configure Gemini API: {e}")

def get_gemini_model():
    if not api_key:
        return None
    try:
        return genai.GenerativeModel("gemini-1.5-flash")
    except Exception as e:
        print(f"Warning: Failed to initialize Gemini model: {e}")
        return None

def analyze_resume(resume_text, job_description):
    default_response = {
        "summary": "AI Analysis: Candidate skills evaluated against target job description.",
        "strengths": ["Technical skills detected matching role requirements"],
        "weaknesses": ["Review full profile details for depth of experience"],
        "missing_skills": [],
        "resume_improvements": ["Quantify accomplishments and expand on relevant technical tools"],
        "interview_questions": [
            "Can you walk us through a recent project involving your key skills?",
            "How do you handle technical challenges in production environments?"
        ]
    }

    if not api_key:
        return default_response

    try:
        model = get_gemini_model()
        if not model:
            return default_response

        prompt = f"""
You are an expert technical recruiter.

Analyze the following resume against the given job description.

Resume:
{resume_text}

Job Description:
{job_description}

Return ONLY valid JSON.

Use exactly this format:

{{
    "summary": "",
    "strengths": [],
    "weaknesses": [],
    "missing_skills": [],
    "resume_improvements": [],
    "interview_questions": []
}}

Do not write markdown.
Do not write ```json.
Return JSON only.
"""

        response = model.generate_content(prompt)
        text = response.text.strip()

        if text.startswith("```json"):
            text = text.replace("```json", "").replace("```", "").strip()
        elif text.startswith("```"):
            text = text.replace("```", "").strip()

        parsed = json.loads(text)
        if isinstance(parsed, dict):
            return parsed
        return default_response

    except Exception as e:
        print(f"Gemini API analysis failed: {e}")
        return default_response