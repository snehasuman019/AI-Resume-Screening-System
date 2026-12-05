# ScreenAI — Production Deployment & Environment Guide

This document covers the production deployment architecture and required environment variables for **ScreenAI**:

- **Frontend**: React + Vite on **Vercel** (`frontend/`)
- **Backend**: FastAPI + Uvicorn on **Render** (`Backend/`)
- **Database**: **MongoDB Atlas**

---

## 1. MongoDB Atlas Setup

1. Create or select a cluster in [MongoDB Atlas](https://cloud.mongodb.com/).
2. Under **Database Access**, create a database user with **Read and write to any database** (or scoped to `resume_screening`).
3. Under **Network Access**, add `0.0.0.0/0` so Render's dynamic outbound IPs can connect.
4. Click **Connect → Drivers** and copy your `mongodb+srv://` connection string (replace `<db_password>` with your database user password).
5. Collections used automatically by the backend:
   - `users`
   - `candidates`

---

## 2. Backend Deployment on Render

Create a **Web Service** on [Render](https://dashboard.render.com/) connected to `https://github.com/snehasuman019/AI-Resume-Screening-System` (or deploy via `render.yaml` Blueprint):

- **Root Directory**: `Backend`
- **Runtime**: Python 3 (`PYTHON_VERSION=3.12.8`)
- **Build Command**:
  ```bash
  pip install --upgrade pip && pip install --no-cache-dir torch --index-url https://download.pytorch.org/whl/cpu && pip install --no-cache-dir -r requirements.txt
  ```
- **Start Command**:
  ```bash
  uvicorn app.main:app --host 0.0.0.0 --port $PORT
  ```
- **Health Check Path**: `/health`

### Required Backend Environment Variables (Render Dashboard)

| Variable | Description | Example / Notes |
|---|---|---|
| `PYTHON_VERSION` | Python version for prebuilt ML/bcrypt wheels | `3.12.8` |
| `MONGO_URI` | MongoDB Atlas connection string | `mongodb+srv://...` (secret) |
| `DATABASE_NAME` | MongoDB database name | `resume_screening` |
| `JWT_SECRET_KEY` | Secret key for signing JWT access tokens | Long random string (`python -c "import secrets; print(secrets.token_urlsafe(48))"`) |
| `ACCESS_TOKEN_EXPIRE_MINUTES` | JWT token lifetime in minutes | `60` |
| `GEMINI_API_KEY` | Google Gemini API key | Secret API key |
| `GEMINI_MODEL` | Gemini model ID | `gemini-2.5-flash` |
| `CORS_ORIGINS` | Comma-separated allowed frontend origins (no trailing slash) | `https://your-app.vercel.app` |
| `FRONTEND_URL` | Primary Vercel frontend URL (no trailing slash) | `https://your-app.vercel.app` |

---

## 3. Frontend Deployment on Vercel

Import the same GitHub repository into [Vercel](https://vercel.com/new):

- **Framework Preset**: Vite
- **Root Directory**: `frontend`
- **Build Command**: `npm run build`
- **Output Directory**: `dist`
- **SPA Routing**: Configured via [`frontend/vercel.json`](frontend/vercel.json) so refreshing `/login`, `/candidates`, or `/candidate/:id` does not 404.

### Required Frontend Environment Variables (Vercel Dashboard)

| Variable | Description | Example |
|---|---|---|
| `VITE_API_BASE_URL` | Public Render backend URL (no trailing slash) | `https://screenai-backend.onrender.com` |

> After Vercel provides your production URL, update `CORS_ORIGINS` and `FRONTEND_URL` on Render to include that exact `https://...vercel.app` origin (without a trailing slash).
