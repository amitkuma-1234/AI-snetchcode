# SnetchCode 🚀

> **Code. Compete. Conquer.** — A full-stack competitive coding platform with AI-powered assistance.

![SnetchCode](https://img.shields.io/badge/SnetchCode-v1.0.0-00ff88?style=for-the-badge)
![Next.js](https://img.shields.io/badge/Next.js-14-black?style=for-the-badge&logo=next.js)
![Node.js](https://img.shields.io/badge/Node.js-20-green?style=for-the-badge&logo=node.js)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-16-blue?style=for-the-badge&logo=postgresql)
![Docker](https://img.shields.io/badge/Docker-Sandbox-2496ED?style=for-the-badge&logo=docker)

---

## ✨ Features

| Feature | Description |
|---|---|
| 🧩 **Problem Set** | 2500+ curated problems with difficulty/tag filters |
| ⚡ **Monaco Editor** | VS Code-grade editor with syntax highlighting |
| 🔒 **Secure Judge** | Docker-sandboxed execution (no network, memory/CPU limits) |
| 🤖 **S.N.E.T.C.H AI** | Smart Neural Engine for Technical Coding Help |
| 🏆 **Leaderboard** | Global rankings with streaks and ratings |
| ⚔️ **Contests** | Live timed contests with real-time rankings |
| 📊 **Dashboard** | Contribution calendar, skill radar, progress charts |
| 🔐 **Auth** | JWT-based signup/login with bcrypt password hashing |

---

## 🏗️ Project Structure

```
snetchcode/
├── frontend/              # Next.js 14 + TypeScript + Tailwind
│   ├── src/
│   │   ├── app/
│   │   │   ├── page.tsx           # Landing page
│   │   │   ├── login/             # Login page
│   │   │   ├── signup/            # Signup page
│   │   │   ├── problems/          # Problem list
│   │   │   ├── problems/[id]/     # Problem editor (Monaco)
│   │   │   ├── dashboard/         # User dashboard
│   │   │   ├── leaderboard/       # Global leaderboard
│   │   │   ├── contests/          # Contests page
│   │   │   └── api/chat/          # S.N.E.T.C.H proxy route
│   │   └── components/
│   │       ├── Sidebar.tsx        # Navigation sidebar
│   │       ├── Navbar.tsx         # Top navbar
│   │       └── SnetchChatbot.tsx  # AI chatbot widget
│   └── Dockerfile
│
├── backend/               # Node.js + Express
│   ├── src/
│   │   ├── index.js               # Server entry
│   │   ├── routes/
│   │   │   ├── auth.js            # POST /signup, /login
│   │   │   ├── problems.js        # GET /problems, /problems/:id
│   │   │   ├── submissions.js     # POST /run, /submit
│   │   │   ├── users.js           # GET /profile, /stats
│   │   │   └── chat.js            # POST /chat (S.N.E.T.C.H)
│   │   ├── middleware/auth.js     # JWT middleware
│   │   ├── db/
│   │   │   ├── index.js           # PostgreSQL pool
│   │   │   └── schema.sql         # Full DB schema + seed
│   │   └── queue/judge.js        # Docker execution engine
│   └── Dockerfile
│
└── docker-compose.yml    # One-command full stack
```

---

## 🚀 Quick Start

### Option 1: Docker (Recommended)

```bash
# Clone and start everything
git clone <repo>
cd snetchcode

# Copy env files
cp backend/.env.example backend/.env

# Start all services
docker compose up -d

# Open
# Frontend: http://localhost:3000
# Backend:  http://localhost:5000
```

### Option 2: Manual

**Prerequisites:** Node.js 20+, PostgreSQL 16, Redis 7

```bash
# 1. Setup Database
psql -U postgres -c "CREATE DATABASE snetchcode;"
psql -U postgres -d snetchcode -f backend/src/db/schema.sql

# 2. Backend
cd backend
cp .env.example .env   # edit .env with your DB/Redis creds
npm install
npm run dev            # runs on :5000

# 3. Frontend (new terminal)
cd frontend
npm install
npm run dev            # runs on :3000
```

---

## 🤖 S.N.E.T.C.H AI Setup

S.N.E.T.C.H uses **HuggingFace MiniMax-M2.5**. Your token is already configured.

The chatbot is accessible via:
- The floating **S** button on every page
- Direct API: `POST /api/chat`

**Backend chat route** (`backend/src/routes/chat.js`) handles:
- Thread memory (conversation history)
- System prompt engineering
- Rate limiting (20 req/min)

---

## ⚙️ Environment Variables

### Backend (`backend/.env`)
| Variable | Description |
|---|---|
| `DATABASE_URL` | PostgreSQL connection string |
| `JWT_SECRET` | Secret key for JWT tokens |
| `REDIS_HOST` | Redis host (default: localhost) |
| `HUGGINGFACE_API_TOKEN` | Your HF API token |
| `HUGGINGFACE_MODEL` | Model to use (MiniMaxAI/MiniMax-M2.5) |
| `EXECUTION_TIMEOUT` | Code execution timeout in ms |
| `MEMORY_LIMIT` | Docker container memory limit |

### Frontend (`frontend/.env.local`)
| Variable | Description |
|---|---|
| `NEXT_PUBLIC_API_URL` | Backend API base URL |
| `HUGGINGFACE_API_TOKEN` | For direct chatbot calls (fallback) |

---

## 🔒 Code Execution Security

The judge engine creates isolated Docker containers with:
- ❌ No network access (`--network none`)
- 🔒 Limited memory (`--memory 256m`)
- ⏱️ Execution timeout (10s default)
- 👤 50 process limit (`--pids-limit 50`)
- 📂 Read-only filesystem (`--read-only`)

---

## 📡 API Reference

### Auth
```
POST /api/auth/signup   { name, email, password }
POST /api/auth/login    { email, password }
GET  /api/auth/me       (JWT required)
```

### Problems
```
GET  /api/problems             ?difficulty=easy&tag=Array&search=two
GET  /api/problems/:id
GET  /api/problems/:id/hints   (JWT required)
```

### Code Execution
```
POST /api/run           { code, language, problemId }  (JWT required)
POST /api/submit        { code, language, problemId }  (JWT required)
GET  /api/submissions   ?problemId=1                   (JWT required)
```

### Users
```
GET  /api/users/profile
GET  /api/users/stats
GET  /api/users/leaderboard
```

### S.N.E.T.C.H AI
```
POST /api/chat          { message, threadId?, context? }
POST /api/chat/clear    { threadId? }
```

---

## 🎨 Tech Stack

| Layer | Technology |
|---|---|
| **Frontend** | Next.js 14, TypeScript, Tailwind CSS |
| **Editor** | Monaco Editor (VS Code engine) |
| **Backend** | Node.js, Express.js |
| **Database** | PostgreSQL 16 |
| **Cache/Queue** | Redis + BullMQ |
| **Execution** | Docker (sandboxed) |
| **Auth** | JWT + bcrypt |
| **AI** | HuggingFace MiniMax-M2.5 via LangGraph |
| **Charts** | Recharts |

---

## 🗺️ Roadmap

- [x] Phase 1: Auth, Problems, Editor, Basic Execution
- [x] Phase 2: Judge System, Submissions, Dashboard
- [x] Phase 3: Leaderboard, Contests
- [x] Phase 4: S.N.E.T.C.H AI (Hints, Explanations, Review)
- [ ] Phase 5: Real-time contest rankings (WebSocket)
- [ ] Phase 6: Mobile-responsive PWA

---

**Built with ❤️ — SnetchCode © 2026**
