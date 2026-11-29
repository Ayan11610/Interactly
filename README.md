# Interactly

Interactly is a live audience interaction platform for classes. An instructor runs a
presentation with polls, true / false questions and quizzes, and students answer from their
phones by joining with a code or a QR code.

This repository is a Final Year Project. This README covers Phase 1.

## Phase 1 features

- Sign up, log in, email verification by code, password reset, guest join without an account
- Instructor profile, account settings, email change, password change, account deletion
- Presentations: create, edit, delete, slides (text, activity, or pages from an uploaded PDF)
- Activity bank: poll, true / false and quiz activities with options, timer and scoring settings
- Sessions: create, schedule, edit, start, pause, resume and end; join code, join link and QR code
- Access settings: code only, names required, waiting room; admit and remove participants
- Live control panel and projector view, kept in sync with the phones through Socket.IO
- Running activities live: answers, timer, add time, lock, close, show results, CSV export
- Rule-based scoring for quiz and true / false answers, with streaks, ranks and a recap
- Instructor dashboard
- Help page with searchable questions, public at `/help` and inside the app
- Public site: landing, features, pricing, terms, privacy and about pages
- Error, empty and loading screens for failed requests, lost connections and closed sessions

## Tech stack

| Part      | Tool                                                   |
| --------- | ------------------------------------------------------ |
| Frontend  | Next.js 16 (App Router), React, JavaScript, CSS Modules |
| Backend   | Node.js, Express 5                                     |
| Real-time | Socket.IO                                              |
| Database  | PostgreSQL on Supabase, plain SQL through `pg`         |
| Auth      | Supabase Auth                                          |
| Files     | Supabase Storage (presentation PDFs)                   |

## Project structure

```
database/migrations/   SQL migrations, run in number order
server/                Express API and Socket.IO
  routes/              URL to controller mapping
  controllers/         read the request, call a service, send the response
  services/            business rules
  queries/             SQL only
  sockets/             Socket.IO event handlers
  middleware/          auth, roles, errors
  config/              environment, database, plans, storage settings
frontend/              Next.js app
  app/                 pages, grouped by module
  components/          shared components (ui, layout, feedback, activity, presentation, session)
  services/            calls to the backend and Supabase
  hooks/, context/     shared React state
  utils/               small helpers with no network calls
  styles/              design tokens and shared CSS
ai-service/            empty for now (planned for a later phase)
```

## Setup

### Prerequisites

- Node.js 20.9 or newer
- A Supabase project

### Environment variables

`server/.env`:

| Name                        | What it is                                                        |
| --------------------------- | ----------------------------------------------------------------- |
| `DATABASE_URL`              | Supabase Postgres connection string                               |
| `SUPABASE_URL`              | Supabase project URL                                              |
| `SUPABASE_SERVICE_ROLE_KEY` | Supabase service role key (server only, never in the frontend)    |
| `CLIENT_URL`                | Frontend address. Can be a comma-separated list; join links use the first one |
| `PORT`                      | Optional, defaults to 4000                                        |

`frontend/.env.local`:

| Name                            | What it is                       |
| ------------------------------- | -------------------------------- |
| `NEXT_PUBLIC_API_URL`           | Backend address, no trailing `/` |
| `NEXT_PUBLIC_SUPABASE_URL`      | Supabase project URL             |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Supabase anon key                |

Both folders have a `.env.example`. The `.env` files are not committed.

### Database

Run each file in `database/migrations/` in the Supabase SQL editor, in number order.

### Run the server

```bash
cd server
npm install
npm run dev
```

The server runs on http://localhost:4000. `GET /api/health` returns `{"status":"ok"}`.
Use `npm start` in production.

### Run the frontend

```bash
cd frontend
npm install
npm run dev
```

Open http://localhost:3000. Use `npm run build` and `npm start` in production.

## Supabase setup

Authentication:

- Email sign-in on, with "Confirm email" on.
- Anonymous sign-ins on (guests join this way).
- "Secure email change" on. A code is sent to both the old and the new address.
- Email OTP length: 6 digits. The app has six code boxes.
- URL configuration: add `http://localhost:3000/**` and the deployed frontend address
  (for example `https://your-site.vercel.app/**`) to Redirect URLs. Password reset links use them.

Email templates (Authentication, Emails):

- Confirm signup: must include `{{ .Token }}`. The app checks a code, not a link.
- Change email address: must include `{{ .Token }}`.
- Reset password: must include `{{ .ConfirmationURL }}`. It opens `/reset-password`.
- Magic link, invite and reauthentication templates are not used.

SMTP:

- The built-in Supabase mailer only sends a few emails per hour. For a class or a demo,
  add your own SMTP server under Authentication, Emails, SMTP Settings.

Storage:

- Create a private bucket named `presentation-files` for uploaded PDFs (50 MB, `application/pdf`).
  The server reads it with the service role key and gives the browser signed links.

## Deployment

The frontend can be deployed to Vercel (root directory `frontend`) and the server to Render
(root directory `server`, health check `/api/health`). Set the same environment variables in each
dashboard. `NEXT_PUBLIC_` values are built into the frontend, so redeploy after changing them.

## Planned next

- More activity types (word cloud, open-ended, rating, exit ticket and the others greyed out in the type picker)
- Live Q&A
- Reports and session analytics
- AI service (FastAPI) for session-level feedback and recommendations
- Participant management and participant profile pages
- Subscriptions and plan limits
