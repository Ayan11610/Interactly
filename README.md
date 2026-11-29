# Interactly
A Real-Time Interactive Presentation and Audience Engagement Platform

Instructors build presentations with live activities (polls, true / false, quizzes), start a
session, and show a join code and QR code on the projector. Students join from their phones,
with an account or as guests, answer live, and see results and scores as they come in.

Final Year Project, phase 1.

**Live demo:** https://interactly-dxry.vercel.app
(the free backend sleeps when idle, so the first page can take about a minute)

## Tech stack

| Part      | Tool                                      |
| --------- | ----------------------------------------- |
| Frontend  | Next.js (App Router) + React, JavaScript, CSS Modules |
| Backend   | Node.js + Express                         |
| Real-time | Socket.IO                                 |
| Database  | PostgreSQL on Supabase (plain SQL through `pg`) |
| Auth      | Supabase Auth (email login, guest sign-in) |
| Hosting   | Vercel (frontend), Render (backend)       |

## Folders

```
database/migrations/   SQL files, run in number order in the Supabase SQL editor
server/                Express API + Socket.IO (route -> controller -> service -> query)
frontend/              Next.js app (pages in app/, shared parts in components/)
```

## Run it locally

You need Node.js 20+ and a Supabase project.

1. Run every file in `database/migrations/` in the Supabase SQL editor, in number order.
2. Backend: create `server/.env` with `DATABASE_URL`, `SUPABASE_URL`,
   `SUPABASE_SERVICE_ROLE_KEY` and `CLIENT_URL=http://localhost:3000`, then:
   ```bash
   cd server
   npm install
   npm run dev        # http://localhost:4000/api/health -> {"status":"ok"}
   ```
3. Frontend: create `frontend/.env.local` with `NEXT_PUBLIC_API_URL=http://localhost:4000`,
   `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY`, then:
   ```bash
   cd frontend
   npm install
   npm run dev        # http://localhost:3000
   ```

`CLIENT_URL` can list several addresses separated by commas (for example the deployed site and
localhost). Join links and QR codes use the first one.

The service role key belongs only in `server/.env`; it must never be given to the frontend.
`.env` files are not committed.
