import os
import json
import google.generativeai as genai
from dotenv import load_dotenv

load_dotenv()

GEMINI_MODEL_NAME = os.getenv("GEMINI_MODEL", "gemini-2.5-flash")


def _get_gemini_model():
    api_key = os.getenv("GEMINI_API_KEY", "").strip()
    if not api_key:
        raise RuntimeError("Missing required environment variable: GEMINI_API_KEY")
    genai.configure(api_key=api_key)
    return genai.GenerativeModel(GEMINI_MODEL_NAME)


def analyze_resume(resume_text, job_description):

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

    model = _get_gemini_model()

    try:
        response = model.generate_content(prompt)
    except Exception as exc:
        raise RuntimeError(f"Gemini API request failed: {exc.__class__.__name__}") from exc

    text = (response.text or "").strip()

    if text.startswith("```json"):
        text = text.replace("```json", "").replace("```", "").strip()
    elif text.startswith("```"):
        text = text.replace("```", "").strip()

    try:
        parsed = json.loads(text)
        if isinstance(parsed, dict):
            return parsed
    except Exception:
        pass

    return {
        "summary": text,
        "strengths": [],
        "weaknesses": [],
        "missing_skills": [],
        "resume_improvements": [],
        "interview_questions": []
    }
