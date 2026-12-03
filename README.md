# Sweety – Blood Glucose Tracker

A small web app where a diabetes patient records up to 4 blood glucose
readings a day and views daily, month-to-date and monthly reports.

**Stack:** React (Vite) + Tailwind CSS, Node.js + Express, PostgreSQL (Neon), JWT auth.

## Features

- Register and log in (passwords hashed with bcrypt, JWT sessions)
- Each user only sees their own readings
- Add, view, edit and delete readings (date, time slot, value in mg/dl)
- Validation with clear error messages in the UI
- Daily, month-to-date and previous-month reports (highest, lowest, average, count)
- Bonus: pagination on `GET /api/readings`, line chart of the month's readings

## Project structure

```
backend/    Express API (Routes, Controllers, Models, helper, middleware, db)
frontend/   React app (api, context, route, helper, webpages)
```

## Prerequisites

- Node.js 18+
- A PostgreSQL database (local install, or a free one from [Neon](https://neon.tech))
- `psql` (optional, to run the schema from the terminal)

## Setup

### 1. Install

```bash
cd backend && npm install
cd ../frontend && npm install
```

### 2. Database

Create a PostgreSQL database, then create the tables:

```bash
psql "<your DATABASE_URL>" -f backend/db/schema.sql
```

If you don't have `psql`, paste the contents of `backend/db/schema.sql`
into your database's SQL editor (for Neon: SQL Editor) and run it.

### 3. Environment variables

```bash
cp backend/.env.example backend/.env
cp frontend/.env.example frontend/.env
```

| File | Variable | Meaning |
|---|---|---|
| `backend/.env` | `PORT` | API port (3000) |
| `backend/.env` | `DATABASE_URL` | PostgreSQL connection string |
| `backend/.env` | `JWT_SECRET` | Any long random string |
| `frontend/.env` | `VITE_API_URL` | API base URL, e.g. `http://localhost:3000/api` |

### 4. Seed demo data

```bash
cd backend
npm run seed
```

Demo login: `demo@sweety.com` / `Demo@1234` (about 45 days of readings).

## Run

```bash
# terminal 1: API
cd backend && npm run dev

# terminal 2: client
cd frontend && npm run dev
```

Open http://localhost:5173.

## Tests

```bash
cd backend && npm test
```

## API

| Method | URL | Description |
|---|---|---|
| POST | `/api/auth/register` | Create account |
| POST | `/api/auth/login` | Returns a JWT |
| GET | `/api/readings?page=1&limit=20` | List your readings |
| POST | `/api/readings` | Add a reading |
| PUT | `/api/readings/:id` | Edit a reading |
| DELETE | `/api/readings/:id` | Delete a reading |
| GET | `/api/reports?date=YYYY-MM-DD` | Daily, month-to-date and previous-month reports |

Readings and reports routes need the header `Authorization: Bearer <token>`.

## Notes

**Assumptions**

- "Monthly" means the whole calendar month before the selected date, so for
  15 Oct 2026 it is 1 Sep – 30 Sep 2026 (January maps to December of the previous year).
- Dates are plain `YYYY-MM-DD` values with no timezone, so "not in the future"
  is a simple date comparison against the server's local date.
- With only 4 slots and one reading per slot per day, the "max 4 per day"
  rule can only fire first. It is checked before the slot rule so a full day
  shows that message.
- Editing a reading re-runs every rule, excluding the reading being edited.
- Password minimum length is 6 characters.
- Rules are enforced in the API and also in the database
  (`UNIQUE (user_id, reading_date, slot)` and `CHECK` on the value range).

**What I'd improve with more time**

- Forgot-password flow and refresh tokens
- Rate limiting on login
- Frontend tests for the reading form and end-to-end tests
- An end-of-day view to enter all four readings of a day in one form
- Docker Compose setup, Redis caching for reports, and a doctor role