# SkillHub

| No. | Name | Student ID | Role |
| :---: | :--- | :--- | :--- |
| 1 | **Yeabsira Wondwosen** | `DBU1601732` | Backend Developer |
| 2 | **Fozia Yimer** | `DBU 1601187` | Frontend Developer |
| 3 | **Abebech Nega** | `DBU 1601466` | Backend Developer |
| 4 | **Fantayenesh Worku** | `DBU1601171` | Frontend Developer & PPT |
| 5 | **Bereket Ashenafi** | `DBU 1601438` | Documentation |

- **Academic Mentors**: Amdework A., Emaway D., and Yordanos F.
- **Company Supervisor**: Kidus Abrham


> **Live Application**: [https://skillhub-lyart-rho.vercel.app/](https://skillhub-lyart-rho.vercel.app/)

A full-stack freelance marketplace built with **Node.js / Express / MongoDB** (`backend/`) and **React / Vite / Tailwind CSS** (`frontend/`), featuring job posting, talent discovery, service catalogs, contracts & milestones, escrow & multi-gateway payments, real-time messaging, AI-assisted tools, and role-based dashboards for **Freelancers**, **Clients**, and **Admins**.

---

## Table of Contents

- [System Preview](#system-preview)
- [Key Features](#key-features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [Environment Variables](#environment-variables)
- [Scripts & Testing](#scripts--testing)
- [Project Team](#project-team)

---

## System Preview

### Landing & Marketplace Discovery

| Landing Page | Find Talent Directory |
| :---: | :---: |
| ![SkillHub Landing Page](backend/docs/screenshots/landing.png) | ![Browse Freelancers](backend/docs/screenshots/browse-freelancers.png) |

| Browse Jobs | Sign In |
| :---: | :---: |
| ![Browse Jobs](backend/docs/screenshots/browse-jobs.png) | ![Sign In Page](backend/docs/screenshots/login.png) |

### Authenticated Workspace & Tools

| Freelancer Dashboard | Wallet & Payment Gateways |
| :---: | :---: |
| ![Freelancer Dashboard](backend/docs/screenshots/freelancer-dashboard.png) | ![Wallet & Gateways](backend/docs/screenshots/wallet.png) |

| AI Cost Estimator | AI Project Planner |
| :---: | :---: |
| ![AI Cost Estimator](backend/docs/screenshots/cost-estimator.png) | ![AI Project Planner](backend/docs/screenshots/project-planner.png) |

---

## Key Features

- **Marketplace & Hiring Workflow**: Job posting, proposal submission and management, freelancer discovery with category/availability/rating filtering, and fixed-scope service catalogs & orders.
- **Contracts, Projects & Milestones**: End-to-end project workspace, milestone creation/approval, delivery review, and state-machine-driven lifecycle tracking.
- **Wallet, Escrow & Multi-Gateway Payments**: Escrow holds and releases, platform commission snapshots, PDF invoice generation, and support for **Demo**, **Stripe**, **Chapa**, **Telebirr**, and **CBE Birr** payment modes.
- **Real-Time Communication & Scheduling**: Socket.IO chat, read receipts, unread notification tracking, freelancer availability rules, and meeting booking/reminders.
- **AI & Career Tools**: AI Cost Estimator, AI Project Planner, AI Support Assistant (Gemini / OpenAI providers), Code Review, Resume Builder, Portfolio Site Builder, Learning Hub, and Interview Assistant.
- **Trust, Verification & Admin Suite**: JWT access/refresh auth, email OTP verification, developer verification workflows, reputation scoring, reviews, moderation, and dedicated admin finance/service dashboards.
- **Internationalization & Theming**: Dark/light theme support and multi-language UI (`en` and `am` via `i18next`).

---

## Tech Stack

### Backend (`backend/`)
- **Runtime & Framework**: Node.js (`>=18.0.0`), Express.js (`express-async-errors`)
- **Database**: MongoDB & Mongoose
- **Real-Time**: Socket.IO
- **Auth & Security**: JWT (`jsonwebtoken`), `bcryptjs`, Helmet, CORS, `express-rate-limit`, `express-mongo-sanitize`, Joi & `express-validator`
- **Media & Documents**: Cloudinary, Multer, PDFKit, QRCode
- **Payments**: Stripe, Chapa, Telebirr, CBE Birr, plus local Demo mode
- **AI & Tooling**: `@google/generative-ai` (Gemini), `openai`, Nodemailer, `node-cron`, Winston

### Frontend (`frontend/`)
- **Core**: React 18, Vite 5, React Router DOM v6
- **State & Data**: TanStack React Query v5, Zustand, Axios
- **UI & Visualization**: Tailwind CSS 3, Framer Motion, Headless UI, Heroicons, Lucide React, Chart.js (`react-chartjs-2`), `@dnd-kit`
- **Forms, Dates & i18n**: React Hook Form, `date-fns`, `i18next` / `react-i18next`, React Hot Toast, Socket.IO Client

---

## Project Structure

The repository is organized cleanly into two independent application roots (`backend/` and `frontend/`):

```text
skillhub/
├── backend/
│   ├── docs/
│   │   ├── PLAN.md
│   │   └── screenshots/        # System UI screenshots
│   ├── src/
│   │   ├── config/             # Environment validation, MongoDB, pricing config
│   │   ├── controllers/        # Route handlers (auth, jobs, payments, admin, AI, ...)
│   │   ├── data/               # Category and static data catalogs
│   │   ├── middleware/         # Auth, RBAC, rate limiting, upload, validation, errors
│   │   ├── models/             # Mongoose schemas
│   │   ├── routes/             # Express API v1 routers
│   │   ├── scripts/            # Seed & maintenance utilities
│   │   ├── services/           # Business logic, payments, escrow, sockets, AI, email
│   │   ├── utils/              # Helpers, state machines, logger, unit tests
│   │   ├── validations/        # Joi request validation schemas
│   │   ├── app.js              # Express app setup (/health, /api/v1)
│   │   └── server.js           # HTTP + Socket.IO entry point
│   ├── .env.example
│   ├── eslint.config.js
│   ├── package.json
│   └── render.yaml
├── frontend/
│   ├── public/                 # Static assets & logos
│   ├── src/
│   │   ├── components/         # Reusable UI, layouts, guards, feature modules
│   │   ├── config/             # API configuration
│   │   ├── hooks/              # React Query & feature hooks
│   │   ├── i18n/               # English (en) & Amharic (am) translations
│   │   ├── pages/              # Public, auth, freelancer, client, and admin pages
│   │   ├── services/           # Axios API & Socket.IO clients
│   │   ├── store/              # Zustand stores
│   │   ├── utils/              # Formatting, validation, navigation helpers & tests
│   │   ├── App.jsx
│   │   ├── index.css
│   │   └── main.jsx
│   ├── .env.example
│   ├── .eslintrc.cjs
│   ├── index.html
│   ├── package.json
│   ├── tailwind.config.js
│   ├── vercel.json
│   └── vite.config.js
└── README.md
```

---

## Getting Started

### Prerequisites
- **Node.js** `>= 18.0.0` and **npm** `>= 9.0.0`
- **MongoDB** (MongoDB Atlas or a local MongoDB instance)

### 1. Install Dependencies

Install dependencies separately in both `backend/` and `frontend/`:

```bash
cd backend
npm install

cd ../frontend
npm install
```

### 2. Configure Environment Variables

Copy the example environment files and fill in your credentials:

```bash
cp backend/.env.example backend/.env
cp frontend/.env.example frontend/.env
```

> **Windows PowerShell tip**: If `npm` is blocked by execution policy (`npm.ps1 cannot be loaded`), run `npm.cmd` instead (e.g., `npm.cmd install`, `npm.cmd run dev`).

### 3. Run Locally

Start the backend and frontend servers in two separate terminals:

```bash
# Terminal 1 — Backend API (http://localhost:5999)
cd backend
npm run dev
```

```bash
# Terminal 2 — Frontend Web App (http://localhost:5173)
cd frontend
npm run dev
```

- **Frontend**: `http://localhost:5173`
- **Backend API**: `http://localhost:5999/api/v1`
- **Health Check**: `http://localhost:5999/health`

---

## Environment Variables

### Backend (`backend/.env`)

| Variable | Description | Example / Default |
| :--- | :--- | :--- |
| `NODE_ENV` | Runtime environment | `development` |
| `PORT` | API server port | `5999` |
| `FRONTEND_URL` | Allowed CORS origin & email link base URL | `http://localhost:5173` |
| `MONGODB_URI` | MongoDB connection string (**required**) | `mongodb+srv://...` |
| `JWT_ACCESS_SECRET` | Access token signing secret (**required**) | `>=48 chars in production` |
| `JWT_REFRESH_SECRET` | Refresh token signing secret (**required**) | `>=48 chars in production` |
| `PAYMENT_MODE` | Active payment gateway mode | `demo` (`demo`, `stripe`, `chapa`, `telebirr`, `cbe`) |
| `CLOUDINARY_*` | Media upload credentials (optional in dev) | — |
| `GEMINI_API_KEY` / `OPENAI_API_KEY` | AI provider keys (optional) | — |

### Frontend (`frontend/.env`)

| Variable | Description | Example / Default |
| :--- | :--- | :--- |
| `VITE_API_URL` | Backend API base URL | `http://localhost:5999/api/v1` |
| `VITE_SOCKET_URL` | Socket.IO server URL | `http://localhost:5999` |
| `VITE_STRIPE_PUBLISHABLE_KEY` | Stripe publishable key (when using Stripe) | — |

---

## Scripts & Testing

### Backend (`cd backend`)
```bash
npm run dev         # Start API server with file watching
npm start           # Start API server in production mode
npm test            # Run backend unit tests (node --test)
npm run lint        # Run ESLint across src/**/*.js
npm run seed        # Seed default categories
npm run seed:admin  # Seed initial admin user
```

### Frontend (`cd frontend`)
```bash
npm run dev         # Start Vite development server
npm run build       # Build production bundle into dist/
npm run preview     # Preview production build locally
npm test            # Run frontend utility unit tests (node --test)
npm run lint        # Run ESLint across src/**/*.{js,jsx}
```

---

## Project Team

Developed during the internship program at **Ashewa Technology** (Addis Ababa, Ethiopia) for **Debre Berhan University — College of Computing** (Departments of Information Technology & Information Systems).
