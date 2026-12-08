# 🤖 ScreenAI — AI Resume Screening System

An intelligent, AI-powered **Resume Screening and Candidate Matching System** designed to streamline talent acquisition. ScreenAI automatically parses PDF resumes, extracts technical skills, performs semantic similarity matching against target job descriptions, identifies skill gaps, generates AI-driven candidate feedback using Google Gemini, and ranks candidates for recruiters.

## 🌐 Live Demo

**Try ScreenAI:** [https://screenai-phi.vercel.app/login](https://screenai-phi.vercel.app/login)

The live application opens on the recruiter login page. Register or sign in to explore the recruiter dashboard and resume-screening workflow.

**Source Code:** [GitHub Repository](https://github.com/snehasuman019/AI-Resume-Screening-System)

---

## 🏗️ Architecture & Technology Stack

```text
                                  ┌────────────────────────┐
                                  │   React 18 + Vite UI   │
                                  │ (Tailwind, Lucide, FSO)│
                                  └───────────┬────────────┘
                                              │
                                   REST API / Axios + JWT
                                              │
                                              ▼
                                  ┌────────────────────────┐
                                  │ FastAPI Python Backend │
                                  │ (Uvicorn, PyMuPDF, ML) │
                                  └─────┬────────────┬─────┘
                                        │            │
             ┌──────────────────────────┘            └──────────────────────────┐
             ▼                                                                  ▼
┌────────────────────────┐                                          ┌────────────────────────┐
│ MongoDB Local / Atlas  │                                          │ Google Gemini API      │
│ (Candidates & Auth)    │                                          │ (AI Feedback & Insights│
└────────────────────────┘                                          └────────────────────────┘
```

### **Tech Stack**
- **Frontend**: React 18, Vite 8, TailwindCSS 3, Framer Motion, Recharts, Lucide React, Axios
- **Backend Framework**: FastAPI, Uvicorn, Pydantic v2
- **Machine Learning & NLP**: PyMuPDF (`fitz`), Sentence Transformers (`all-MiniLM-L6-v2`), Scikit-Learn (`cosine_similarity`), NumPy
- **Generative AI**: Google Gemini AI (`google.generativeai`)
- **Authentication**: JWT (`python-jose`), Passlib bcrypt password hashing
- **Database**: MongoDB (`pymongo`)
- **Containerization**: Docker, Docker Compose, Nginx Alpine
- **Deployment**: Vercel (frontend)

---

## 📁 Repository Structure

```text
Resume_Screening/
├── Backend/
│   ├── app/
│   │   ├── database/          # MongoDB connection & collection schemas
│   │   ├── models/            # Pydantic request models
│   │   ├── routers/           # API Endpoints (auth, resume, matching, candidate)
│   │   ├── schemas/           # Data schemas
│   │   ├── services/          # Core services (pdf_parser, skill_extractor, matching, gemini)
│   │   └── dependencies.py   # JWT user authentication dependency
│   ├── data/                  # Predefined technical skills database
│   ├── uploads/               # Temporary PDF upload storage
│   ├── .env.example           # Backend environment variable template
│   ├── Dockerfile             # Python 3.11 slim production image
│   └── requirements.txt       # Python dependencies
│
├── frontend/
│   ├── src/
│   │   ├── api/               # Axios API client & interceptors
│   │   ├── components/        # UI components (UploadForm, JobDescriptionForm, MatchResult, etc.)
│   │   ├── context/           # AuthContext & ToastContext providers
│   │   ├── pages/             # Dashboard, Candidates, CandidateDetails, LoginPage
│   │   ├── App.jsx            # Main app router & layout
│   ├── .env.example           # Frontend environment variable template
│   ├── Dockerfile             # Multi-stage Node build + Nginx Alpine image
│   ├── nginx.conf             # SPA fallback web server configuration
│   └── package.json           # Node dependencies
│
├── docker-compose.yml         # Container orchestration manifest
├── .gitignore                 # Root git ignore rules
└── README.md                  # Project documentation
```

---

## ⚙️ Prerequisites

- **Python**: 3.10, 3.11, or 3.12
- **Node.js**: v18 or higher (with npm)
- **MongoDB**: Community Edition running locally on `mongodb://localhost:27017`
- **Google Gemini API Key**: Obtainable from [Google AI Studio](https://aistudio.google.com/)

---

## 🚀 Local Quickstart Guide

### **1. Clone Repository**
```bash
git clone https://github.com/snehasuman019/AI-Resume-Screening-System.git
cd AI-Resume-Screening-System
```

---

### **2. Backend Setup**

```bash
cd Backend

# Create virtual environment
python -m venv venv

# Activate virtual environment (Windows PowerShell)
.\\venv\\Scripts\\Activate.ps1

# Install requirements
pip install -r requirements.txt

# Copy environment template
copy .env.example .env
```

Edit `Backend/.env`:
```ini
MONGO_URI=mongodb://localhost:27017
DATABASE_NAME=resume_screening
GEMINI_API_KEY=your_google_gemini_api_key_here
JWT_SECRET=your_super_secret_jwt_key_here
FRONTEND_URL=http://localhost:5173
```

Run FastAPI Backend:
```bash
python -m uvicorn app.main:app --reload --port 8000
```
*Backend API docs are available at `http://127.0.0.1:8000/docs`.*

---

### **3. Frontend Setup**

```bash
cd ../frontend

# Install dependencies
npm install

# Copy environment template
copy .env.example .env
```

Edit `frontend/.env`:
```ini
VITE_API_URL=http://127.0.0.1:8000
```

Run React Dev Server:
```bash
npm run dev
```
*Open your browser at `http://localhost:5173/`.*

---

## 🐳 Docker Deployment (Local Containerization)

To run the full stack (Frontend, Backend, MongoDB) in Docker containers:

```bash
# Ensure GEMINI_API_KEY is set in your terminal environment or root .env
docker-compose up --build
```

- **Frontend App**: `http://localhost/`
- **Backend API**: `http://localhost:8000/docs`
- **MongoDB**: `localhost:27017`

---

## 📡 API Overview

| Endpoint | Method | Access | Description |
| :--- | :--- | :--- | :--- |
| `/auth/register` | `POST` | Public | Register a new recruiter account |
| `/auth/login` | `POST` | Public | Login & receive JWT Bearer token |
| `/auth/me` | `GET` | Protected | Fetch authenticated recruiter details |
| `/resume/upload` | `POST` | Protected | Upload & validate PDF resume (max 10MB) |
| `/resume/parse` | `GET` | Protected | Extract raw text from uploaded resume |
| `/resume/skills` | `GET` | Protected | Extract technical skills from uploaded resume |
| `/matching/match` | `POST` | Protected | Perform semantic similarity & AI analysis vs Job Description |
| `/candidates/` | `GET` | Protected | List all screened candidates (supports `?sort_by=score` or `date`) |
| `/candidates/stats` | `GET` | Protected | Get candidate KPI analytics |
| `/candidates/top/{limit}` | `GET` | Protected | Retrieve top N highest matching candidates |
| `/candidates/search/{skill}` | `GET` | Protected | Search candidates by skill |
| `/candidates/{id}` | `GET` | Protected | Retrieve detailed candidate assessment |
| `/candidates/{id}` | `DELETE` | Protected | Delete candidate record from MongoDB |

---

## 🛡️ Security & Privacy
- **JWT Protection**: All candidate screening and data endpoints require a valid `Bearer <token>`.
- **Environment Isolation**: API Keys, JWT secrets, and Database URIs are read strictly from environment variables.
- **File Validation**: Restricts upload format to PDF, rejects empty files, and caps size at 10 MB.

---

## 📌 Deployment

- **Live Frontend**: [ScreenAI on Vercel](https://screenai-phi.vercel.app/login)
- **Frontend Hosting**: Vercel
- **Backend & Database**: Configure using the environment variables documented above for your deployment environment.
