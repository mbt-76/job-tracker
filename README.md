# Job Tracker

A full-stack MERN application for students to track internship and job applications: JWT authentication, role-based access (user/admin), dashboards with charts, full CRUD for applications, and validated forms on the client and server.

## Tech stack

| Layer    | Technologies |
|----------|----------------|
| Frontend | React (Vite), React Router, Axios, React Hook Form, Chart.js, React Toastify, Tailwind CSS |
| Backend  | Node.js, Express, Mongoose, JWT (httpOnly cookie), bcrypt, express-validator, Nodemailer, CORS |
| Database | MongoDB (local or Atlas) |

## Features

- **Authentication:** Register, login (with optional “remember me”), logout, forgot/reset password (email link), session via httpOnly JWT cookie.
- **Authorization:** Normal users vs admins; admin user management (role, active flag); route guards on the client.
- **Applications:** Create, read, update, delete job applications tied to the logged-in user; filters and search on the list view.
- **Analytics:** Dashboard totals, status pie chart, and timeline by application month.
- **Validation:** Client-side and server-side (422 with field errors); consistent password rules.
- **UX:** Responsive layout, sticky nav with mobile menu, loading states, session expiry handling via Axios interceptor.

## Prerequisites

- **Node.js** v18 or newer  
- **MongoDB** running locally (e.g. `mongodb://localhost:27017`) or **MongoDB Atlas** connection string

## Setup

1. **Clone** the repository and open the project root (`job-tracker`).

2. **Backend**

   ```bash
   cd server
   npm install
   ```

   Copy `.env` and set real values (see [Environment variables](#environment-variables)).

   ```bash
   npm run dev
   ```

   API default: `http://localhost:5000`

3. **Frontend**

   ```bash
   cd client
   npm install
   npm run dev
   ```

   App default: `http://localhost:5173`

## Environment variables (`server/.env`)

| Variable       | Description |
|----------------|-------------|
| `PORT`         | HTTP port for the Express API (e.g. `5000`). |
| `MONGO_URI`    | MongoDB connection string (e.g. `mongodb://localhost:27017/jobtracker`). |
| `JWT_SECRET`   | Long random secret used to sign JWTs. |
| `CLIENT_URL`   | Origin of the React app (e.g. `http://localhost:5173`) for CORS and password-reset links. |
| `EMAIL_USER`   | Gmail (or SMTP) address used by Nodemailer. |
| `EMAIL_PASS`   | App password or SMTP password for the mail account. |

## Folder structure

| Path | Purpose |
|------|---------|
| `server/` | Express API, Mongoose models, controllers, middleware, validators, routes. |
| `server/models/` | `User`, `Job` schemas. |
| `server/controllers/` | Request handlers for auth, jobs, and admin. |
| `server/middleware/` | JWT verification, role checks, validation result handler. |
| `server/routes/` | Route definitions wired to controllers and validation chains. |
| `client/src/pages/` | Page components (public, protected, admin — admin code-split with `React.lazy`). |
| `client/src/components/` | Navbar, Footer, charts, `StatusBadge`, route guards. |
| `client/src/context/` | `AuthProvider` and auth state. |
| `client/src/api/` | Shared Axios instance and 401/session handling. |

## First admin account

MongoDB does not assign `admin` by default. Pick one:

1. **MongoDB Compass / mongosh:** open the `users` collection, edit a user document and set `role` to `"admin"` (and ensure `isActive` is `true`).
2. **One-off script:** after registering a normal user, run a small `mongoose` script that `findOneAndUpdate` by email and sets `role: 'admin'`.

Restart the app and log in as that user to access `/admin`.

## API reference

Base URL: `/api` (full URL example: `http://localhost:5000/api`).

| Method | Path | Auth | Description |
|--------|------|------|-------------|
| POST | `/auth/register` | No | Create account; sets cookie. |
| POST | `/auth/login` | No | Login; sets cookie. |
| POST | `/auth/logout` | Yes | Clears cookie. |
| POST | `/auth/forgot-password` | No | Request reset email. |
| POST | `/auth/reset-password/:token` | No | Set new password with token. |
| GET | `/auth/me` | Yes | Current user (password omitted). |
| GET | `/jobs` | Yes | List current user’s applications (`?status=` optional). |
| GET | `/jobs/stats` | Yes | Aggregated counts by status + total. |
| GET | `/jobs/:id` | Yes | Single application (owner only). |
| POST | `/jobs` | Yes | Create application. |
| PUT | `/jobs/:id` | Yes | Update application. |
| DELETE | `/jobs/:id` | Yes | Delete application. |
| GET | `/admin/users` | Admin | List all users. |
| PATCH | `/admin/users/:id/status` | Admin | Toggle `isActive`. |
| PATCH | `/admin/users/:id/role` | Admin | Set `role` to `user` or `admin`. |

## Performance notes

- Admin routes (`/admin`, `/admin/users`) are loaded with `React.lazy` and `Suspense` to split the admin bundle.
- Avoid leaving debug logging in production builds; optimize any images you add under `client/public`.

## Authors

- Syed Muhammad Mustafa — 23i-0661  
- Muhammad bin Taimur — 23i-0810  

Course: Web Programming — Spring 2026.
