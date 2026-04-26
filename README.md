# Golf Charity Platform 🏌️‍♂️⛳

A full-stack, mobile-responsive web platform designed to manage golf-based charity draws, donations, and user statistics. The platform seamlessly integrates a user-facing dashboard for scoring and winnings, an administrative control center for financial and user management, and an automated backend for email notifications.

## 🌟 Features

### 👤 User Portal
- **Dashboard Overview:** Track personal golf scores, entered draws, and donation history.
- **Charities & Donations:** Browse supported charities and submit donations effortlessly.
- **Draws & Payouts:** Participate in charity draws and monitor past winnings.
- **Profile Management:** Update personal details and notification preferences.

### 🔐 Admin Dashboard
- **Financial Ledger:** Track platform statistics, manage payouts, and analyze overall financials.
- **Draw Management:** Create, update, and manage monthly/weekly charity draws.
- **Charity Management:** Add and update partnered charities.
- **User Management:** Oversee users, monitor activities, and handle support.
- **Comprehensive Reports:** Generate insights on user engagement and donation metrics.

### 🛠 Automated System
- **Email Notifications:** Custom Express server integrated with Resend API.
- Alerts for system updates, draw results, and winner payouts.

---

## 💻 Tech Stack

- **Frontend:** [React.js](https://react.dev/) + [Vite](https://vitejs.dev/) + [React Router](https://reactrouter.com/)
- **Backend (Emails):** [Node.js](https://nodejs.org/) & [Express](https://expressjs.com/)
- **Database & Auth:** [Firebase Firestore](https://firebase.google.com/) & Firebase Authentication
- **Email Delivery:** [Resend API](https://resend.com/)
- **Styling & Icons:** CSS (Responsive Mobile-first Design) + [Lucide React](https://lucide.dev/)

---

## 📂 Project Structure

```text
golf-platform/
├── public/                 # Static public assets
├── server/                 # Express backend for email notifications
│   ├── services/           # Resend email triggers functions
│   ├── templates/          # HTML Templates for emails
│   └── index.js            # Express server entry point
├── src/                    # React application source code
│   ├── components/         # Reusable UI components
│   ├── lib/                # Firebase adapters, auth, and state snapshots
│   ├── pages/              # Application pages (Admin, Dashboard, Public, Auth)
│   ├── App.jsx             # React Main Component
│   └── main.jsx            # Application Entry Point
├── .env.example            # Example environment configurations
├── package.json            # Project dependencies and scripts
└── vite.config.js          # Vite bundler configuration
```

---

## ⚙️ Prerequisites

Please ensure you have the following installed on your local machine:
- **Node.js** (v18 or higher recommended)
- **Firebase Project** (Firestore and Authentication enabled)
- **Resend API Key** (for local backend mailing)

---

## 🚀 Getting Started

### 1. Installation

Clone the repository and install all required node dependencies:

```bash
# Install dependencies for both React & Express
npm install
```

### 2. Environment Configuration

Create a `.env.local` file (using the provided `.env.example`) in the root directory and fill in your keys:

```env
# Firebase Configuration (Vite Frontend)
VITE_FIREBASE_API_KEY=your_key
VITE_FIREBASE_AUTH_DOMAIN=your_domain
VITE_FIREBASE_PROJECT_ID=your_id
VITE_FIREBASE_STORAGE_BUCKET=your_bucket
VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
VITE_FIREBASE_APP_ID=your_app_id
VITE_FIREBASE_MEASUREMENT_ID=your_measurement_id

# Mail Server Configurations (Express Backend)
PORT=4000
NODE_ENV=development
CORS_ORIGIN=http://localhost:5173
APP_NAME="Golf Platform"

# Resend API Key
RESEND_API_KEY=re_your_api_key_here
EMAIL_FROM="Golf Platform <notifications@yourdomain.com>"
```

### 3. Running the Application

You can spin up the application in a local development state.

**Start the React Frontend:**
```bash
npm run dev
# The frontend portal will be available at http://localhost:5173
```

**Start the Express Email Backend:**
```bash
npm run server:dev
# The email notification API runs at http://localhost:4000/api/notifications
```

### 4. Build for Production

```bash
npm run build
```

---

## 🗄️ Database Architecture

The platform scales on Firebase Firestore using relational data mapping. Existing structures include:

- `users` — Complete user profile and auth mappings.
- `charities` — Supported charity profiles.
- `draws` — Configured and executed prize draws.
- `donations` — Ledger of incoming charity donations.
- `platform_stats` — Rolled-up platform analytics dashboard metrics.
- `user_stats` — Sub-document data corresponding to individual user success/scores.
- `signup_events` — Registration tracking logs.

---

## 📫 Email Notification API

A standalone Express REST API to fire event-based emails.

**Base URL:** `http://localhost:4000/api/notifications`

| Endpoint              | Method | Uses                                    |
| --------------------- | ------ | --------------------------------------- |
| `/health`             | `GET`  | Sever healthcheck                       |
| `/system-update`      | `POST` | Dispatches system-wide update notices   |
| `/draw-result`        | `POST` | Informs users of recent draw results    |
| `/winner-alert`       | `POST` | Dedicated alerts for winning developers |

*Requires standard API headers properly configured mapping with the active CORS setup.*
