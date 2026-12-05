import os
import json
import re
import google.generativeai as genai
from dotenv import load_dotenv

load_dotenv()

GEMINI_MODEL_NAME = (os.getenv("GEMINI_MODEL") or "").strip() or "gemini-2.5-flash"


def _get_gemini_model(model_name: str | None = None):
    api_key = os.getenv("GEMINI_API_KEY", "").strip()
    if not api_key:
        raise RuntimeError("Missing required environment variable: GEMINI_API_KEY")
    genai.configure(api_key=api_key)
    target_model = (model_name or GEMINI_MODEL_NAME).strip() or "gemini-2.5-flash"
    return genai.GenerativeModel(target_model)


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

    candidate_models = []
    for m in (GEMINI_MODEL_NAME, "gemini-2.5-flash", "gemini-flash-latest"):
        cleaned = (m or "").strip()
        if cleaned and cleaned not in candidate_models:
            candidate_models.append(cleaned)

    last_exc = None
    response = None
    for model_name in candidate_models:
        model = _get_gemini_model(model_name)
        try:
            response = model.generate_content(prompt)
            break
        except Exception as exc:
            last_exc = exc
            if exc.__class__.__name__ == "NotFound":
                continue
            safe_msg = re.sub(r"AIza[0-9A-Za-z_-]+", "[REDACTED]", str(exc))[:240]
            raise RuntimeError(
                f"Gemini API request failed ({model_name}): {exc.__class__.__name__}: {safe_msg}"
            ) from exc

    if response is None:
        safe_msg = re.sub(r"AIza[0-9A-Za-z_-]+", "[REDACTED]", str(last_exc or ""))[:240]
        raise RuntimeError(
            f"Gemini API request failed: {last_exc.__class__.__name__ if last_exc else 'UnknownError'}: {safe_msg}"
        ) from last_exc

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
