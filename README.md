# Golf Charity Platform

Frontend + backend monorepo for the GolfDraw platform.

- Frontend: React + Vite
- Data store: Firebase Firestore
- Auth flow: database-based user login (stored in `users` collection)
- Email service: Express + Resend API

## Project Structure

- `src/` - React application
- `src/lib/firebase.js` - Firebase app initialization
- `src/lib/firebaseClient.js` - Firestore query adapter used across the app
- `src/lib/platformStats.js` - persisted platform/admin stats snapshots
- `src/lib/userStats.js` - persisted user dashboard stats snapshots
- `server/` - Express backend for email notifications

## Environment Setup

Create a local `.env` file using `.env.example`.

Required backend env vars:

- `RESEND_API_KEY`
- `EMAIL_FROM`
- `PORT` (default `4000`)
- `CORS_ORIGIN`

Firebase config is currently defined directly in `src/lib/firebase.js`.

## Install

```bash
npm install
```

## Run

Frontend:

```bash
npm run dev
```

Email backend:

```bash
npm run server:dev
```

Production build:

```bash
npm run build
```

## Firebase Collections Used

The app expects these collections:

- `users`
- `charities`
- `draws`
- `donations`
- `platform_stats`
- `user_stats`
- `signup_events`

## Email Notification API

Base URL: `http://localhost:4000/api/notifications`

Endpoints:

- `POST /system-update`
- `POST /draw-result`
- `POST /winner-alert`

Health:

- `GET /health`

## Resend Email Functions

Defined in `server/services/emailService.js`:

- `sendSystemUpdateEmail(userEmail, message, userName?)`
- `sendDrawResultEmail(userEmail, result, userName?)`
- `sendWinnerEmail(userEmail, prizeDetails, userName?)`

Templates:

- `server/templates/baseTemplate.js`
- `server/templates/notificationTemplates.js`
