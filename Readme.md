# AI-Powered RFP Management System

## 🚀 Overview
This is a single-user **AI-powered RFP management** web app built with the MERN stack.  
It lets a procurement user:

- Create RFPs from **natural language** (AI → structured JSON + exportable text)
- Manage vendors (add / list / delete)
- Send RFPs to selected vendors via SMTP
- Receive vendor replies (email) and parse them into structured proposals (AI)
- Compare proposals and get an AI-assisted recommendation (summary + score)

This repo is a submission for Aerchain (take-home challenge). It focuses on a working end-to-end flow and clear documentation of decisions.

---

## 🔧 Tech Stack
- Frontend: **React** + **TypeScript** + **Vite** + **Tailwind CSS**
- Backend: **Node.js** + **Express**
- Database: **MongoDB Atlas** (free tier)
- Email: **Nodemailer** (SMTP / Gmail App Password)
- AI: **DeepSeek** or **Groq** (free-tier models). The code is written to use whichever API key you set in `.env`.

---

## ⚙️ Project Structure (high-level)
/frontend # React + TypeScript app
/backend # Express server, API, AI integration
/backend/src
/controllers
/services # ai.service.ts
/routes
/models # Mongoose models
/utils # db.ts, mailer.ts
.env.example
README.md


---

## 🔐 Environment Variables (`.env.example`)
Create a `.env` file in the backend with these keys (do **not** commit secrets):
# .env.example

# ========= GROQ AI ==========
# Your Groq API Key
GROQ_API_KEY="your_groq_api_key_here"

# ========= MONGODB ==========
# MongoDB connection string
MONGODB_URI="your_mongodb_uri_here"

# ========= EMAIL / SMTP ==========
# Sender email address used for notifications
SMTP_EMAIL="your_smtp_email_here"

# SendGrid API key (optional if using email features)
SENDGRID_API_KEY="your_sendgrid_api_key_here"


# Frontend
VITE_BACKEND_URL=http://localhost:5000
