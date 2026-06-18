# thenookhq Bootcamp Registration System

A full React + Node.js bootcamp registration platform.

## Tech Stack

- **Frontend:** React, Vite, React Router (`frontend/`)
- **Backend:** Node.js, Express, MongoDB, JWT auth (`backend/`)

## Quick Start

**Terminal 1 — Backend:**
```bash
cd backend
npm install
cp env.example .env
npm run dev:local
```

**Terminal 2 — Frontend:**
```bash
cd frontend
npm install
cp .env.example .env
npm run dev
```

Open **http://localhost:5173**

Or from the project root after `npm run install:all`:
```bash
npm run dev:backend   # terminal 1
npm run dev:frontend  # terminal 2
```

## React Routes

| Route | Page |
|-------|------|
| `/` | Home |
| `/curriculum` | Curriculum roadmaps |
| `/community` | Community links |
| `/mentors` | Mentors |
| `/jobs` | Job board |
| `/signup` | Register |
| `/login` | Sign in |
| `/programs` | Choose bootcamp program |
| `/dashboard` | Application status |
| `/admin` | Admin dashboard |

## Admin Login

Set in `backend/.env`:
```env
ADMIN_EMAIL=admin@thenookhq.com
ADMIN_PASSWORD=admin123456
PORT=5001
MONGODB_URI=
```

## Production Build

```bash
cd frontend
npm run build
npm run preview
```

Set `VITE_API_URL` to your deployed API URL before building.
