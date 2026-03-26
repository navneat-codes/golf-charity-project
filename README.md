# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.

## Email Notification Backend (Resend + Express)

This project now includes a production-ready email notification API in `server/`.

### 1) Environment setup

Create `.env` (or use your existing environment manager) using `.env.example`:

- `RESEND_API_KEY`
- `EMAIL_FROM`
- `PORT`
- `CORS_ORIGIN`
- `SUPABASE_URL` (optional, for server-side user lookup)
- `SUPABASE_SERVICE_ROLE_KEY` (optional, for server-side user lookup)

### 2) Start backend

```bash
npm run server:dev
```

Health endpoint:

```bash
GET http://localhost:4000/health
```

### 3) Notification endpoints

Base path: `http://localhost:4000/api/notifications`

- `POST /system-update`
- `POST /draw-result`
- `POST /winner-alert`
- `POST /winner-alert/by-user-id` (uses Supabase `profiles` table)
- `POST /draw-result/bulk` (uses Supabase `profiles` table)

Example payload:

```json
{
  "userEmail": "player@example.com",
  "userName": "Alex",
  "message": "Weekly maintenance completes tonight at 11 PM UTC."
}
```

### 4) Reusable email utility functions

Located in `server/services/emailService.js`:

- `sendSystemUpdateEmail(userEmail, message, userName?)`
- `sendDrawResultEmail(userEmail, result, userName?)`
- `sendWinnerEmail(userEmail, prizeDetails, userName?)`

The HTML templates are in:

- `server/templates/baseTemplate.js`
- `server/templates/notificationTemplates.js`
