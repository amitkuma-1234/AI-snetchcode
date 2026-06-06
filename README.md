Wow! Yeh tera sabse impressive project hai! SnetchCode ek full LeetCode-style competitive coding platform hai with AI assistant, Docker judge, contests, leaderboard — sab kuch! Iska README already exist karta hai lekin main ise bahut zyada professional aur attractive bana deta hun:
markdown# 🚀 SnetchCode – AI-Powered Competitive Coding Platform

<div align="center">

![Next.js](https://img.shields.io/badge/Next.js-14-black?style=for-the-badge&logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-90.2%25-blue?style=for-the-badge&logo=typescript)
![Node.js](https://img.shields.io/badge/Node.js-Backend-green?style=for-the-badge&logo=node.js)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-Database-blue?style=for-the-badge&logo=postgresql)
![Docker](https://img.shields.io/badge/Docker-Sandbox-2496ED?style=for-the-badge&logo=docker)
![Redis](https://img.shields.io/badge/Redis-Queue-red?style=for-the-badge&logo=redis)
![HuggingFace](https://img.shields.io/badge/HuggingFace-AI-yellow?style=for-the-badge)

### *"Code. Compete. Conquer."*

**SnetchCode is a full-stack competitive coding platform — like LeetCode, but powered by S.N.E.T.C.H AI for smart hints, code review, and real-time assistance.**

[Features](#-features) • [Tech Stack](#-tech-stack) • [Quick Start](#-quick-start) • [API](#-api-reference) • [Roadmap](#️-roadmap)

</div>

---

## 🌟 What is SnetchCode?

**SnetchCode** is a production-grade, full-stack competitive programming platform built with **Next.js 14, Node.js, PostgreSQL, Redis, and Docker**. It features a VS Code-grade Monaco editor, a secure Docker-sandboxed code execution engine, live contests, global leaderboards, and an integrated **S.N.E.T.C.H AI assistant** (Smart Neural Engine for Technical Coding Help) powered by HuggingFace MiniMax.

> 💡 *Register → Solve 2500+ problems → Compete in live contests → Get AI hints from S.N.E.T.C.H → Climb the leaderboard*

---

## ✨ Features

| Feature | Description |
|---|---|
| 🧩 **Problem Set** | 2500+ curated problems with difficulty & tag filters |
| ⚡ **Monaco Editor** | VS Code-grade editor with syntax highlighting & autocomplete |
| 🔒 **Secure Judge** | Docker-sandboxed execution — no network, memory & CPU limits |
| 🤖 **S.N.E.T.C.H AI** | Smart Neural Engine for Technical Coding Help — hints, review & explanations |
| 🏆 **Leaderboard** | Global rankings with streaks, ratings & stats |
| ⚔️ **Live Contests** | Timed competitive contests with real-time rankings |
| 📊 **Dashboard** | Contribution calendar, skill radar & progress charts |
| 🔐 **JWT Auth** | Secure signup/login with bcrypt password hashing |

---

## 🛠️ Tech Stack

| Layer | Technology |
|---|---|
| **Frontend** | Next.js 14, TypeScript, Tailwind CSS |
| **Code Editor** | Monaco Editor (VS Code engine) |
| **Backend** | Node.js, Express.js |
| **Database** | PostgreSQL 16 |
| **Cache / Queue** | Redis + BullMQ |
| **Code Execution** | Docker (fully sandboxed) |
| **Authentication** | JWT + bcrypt |
| **AI Assistant** | HuggingFace MiniMax-M2.5 via LangGraph |
| **Charts** | Recharts |
| **Deployment** | Docker Compose |

---

## 🏗️ Project Structure
AI-snetchcode/
│
├── frontend/                    # Next.js 14 + TypeScript + Tailwind
│   └── src/
│       ├── app/
│       │   ├── page.tsx         # Landing page
│       │   ├── login/           # Login page
│       │   ├── signup/          # Signup page
│       │   ├── problems/        # Problem list & editor (Monaco)
│       │   ├── dashboard/       # User dashboard
│       │   ├── leaderboard/     # Global leaderboard
│       │   ├── contests/        # Live contests
│       │   └── api/chat/        # S.N.E.T.C.H proxy route
│       └── components/
│           ├── Sidebar.tsx
│           ├── Navbar.tsx
│           └── SnetchChatbot.tsx  # AI chatbot widget
│
├── backend/                     # Node.js + Express
│   └── src/
│       ├── index.js             # Server entry point
│       ├── routes/              # Auth, Problems, Submissions, Chat
│       ├── middleware/auth.js   # JWT middleware
│       ├── db/
│       │   ├── index.js         # PostgreSQL pool
│       │   └── schema.sql       # DB schema + seed data
│       └── queue/judge.js       # Docker execution engine
│
├── docker-compose.yml           # One-command full stack setup
└── README.md

---

## 🚀 Quick Start

### ✅ Option 1: Docker (Recommended — One Command)

```bash
# Clone the repo
git clone https://github.com/amitkuma-1234/AI-snetchcode.git
cd AI-snetchcode

# Copy environment file
cp backend/.env.example backend/.env

# Start everything
docker compose up -d

# Access:
# Frontend → http://localhost:3000
# Backend  → http://localhost:5000
```

### ⚙️ Option 2: Manual Setup

**Prerequisites:** Node.js 20+, PostgreSQL 16, Redis 7

```bash
# 1. Setup Database
psql -U postgres -c "CREATE DATABASE snetchcode;"
psql -U postgres -d snetchcode -f backend/src/db/schema.sql

# 2. Start Backend
cd backend
cp .env.example .env    # Edit with your DB/Redis credentials
npm install
npm run dev             # Runs on :5000

# 3. Start Frontend (new terminal)
cd frontend
npm install
npm run dev             # Runs on :3000
```

---

## 🤖 S.N.E.T.C.H AI Setup

**S.N.E.T.C.H** uses **HuggingFace MiniMax-M2.5** for intelligent coding assistance.

Accessible via:
- 🤖 Floating **"S"** button on every page
- 📡 Direct API: `POST /api/chat`

**Capabilities:**
- 💡 Smart hints without spoiling the solution
- 🔍 Code review & bug detection
- 📖 Algorithm explanations
- 🧠 Conversation memory across turns

---

## ⚙️ Environment Variables

### Backend (`backend/.env`)

```env
DATABASE_URL=postgresql://user:pass@localhost/snetchcode
JWT_SECRET=your_jwt_secret_key
REDIS_HOST=localhost
HUGGINGFACE_API_TOKEN=your_hf_token
HUGGINGFACE_MODEL=MiniMaxAI/MiniMax-M2.5
EXECUTION_TIMEOUT=10000
MEMORY_LIMIT=256m
```

### Frontend (`frontend/.env.local`)

```env
NEXT_PUBLIC_API_URL=http://localhost:5000
HUGGINGFACE_API_TOKEN=your_hf_token
```

---

## 🔒 Code Execution Security

Every submission runs in an **isolated Docker container** with:

| Security Layer | Detail |
|---|---|
| 🌐 No Network | `--network none` |
| 💾 Memory Limit | `--memory 256m` |
| ⏱️ Time Limit | 10 seconds default |
| 👤 Process Limit | `--pids-limit 50` |
| 📂 Read-only FS | `--read-only` |

---

## 📡 API Reference

### Auth
POST /api/auth/signup     { name, email, password }
POST /api/auth/login      { email, password }
GET  /api/auth/me         (JWT required)

### Problems
GET  /api/problems        ?difficulty=easy&tag=Array&search=two+sum
GET  /api/problems/:id
GET  /api/problems/:id/hints  (JWT required)

### Code Execution
POST /api/run             { code, language, problemId }  (JWT required)
POST /api/submit          { code, language, problemId }  (JWT required)
GET  /api/submissions     ?problemId=1                   (JWT required)

### Users
GET  /api/users/profile
GET  /api/users/stats
GET  /api/users/leaderboard

### S.N.E.T.C.H AI
POST /api/chat            { message, threadId?, context? }
POST /api/chat/clear      { threadId? }

---

## 🗺️ Roadmap

- [x] Phase 1 — Auth, Problems, Monaco Editor, Code Execution
- [x] Phase 2 — Docker Judge, Submissions, User Dashboard
- [x] Phase 3 — Leaderboard, Live Contests
- [x] Phase 4 — S.N.E.T.C.H AI (Hints, Code Review, Explanations)
- [ ] Phase 5 — Real-time contest rankings via WebSocket
- [ ] Phase 6 — Mobile-responsive PWA

---

## 📌 Use Cases

- 👨‍💻 Competitive programming practice platform
- 🎓 College coding assessment & evaluation tool
- 🏆 Hackathon & contest hosting platform
- 🤖 AI-assisted learning for DSA & algorithms
- 💼 Developer technical interview preparation

---

## 🙋‍♂️ Author

<div align="center">

**Amit Kumar**

[![GitHub](https://img.shields.io/badge/GitHub-amitkuma--1234-black?style=for-the-badge&logo=github)](https://github.com/amitkuma-1234)

⭐ **If you like SnetchCode, please give it a star!** ⭐

</div>

---

<div align="center">

**Built with ❤️ using Next.js + Node.js + Docker + HuggingFace AI**

*SnetchCode © 2026 — Code. Compete. Conquer.*

</div>
