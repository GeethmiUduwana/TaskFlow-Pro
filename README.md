# TaskFlow Pro - Production-Grade Task Management System

> **Last Updated:** 23rd July, 2026

![TaskFlow Pro Banner](https://img.shields.io/badge/TaskFlow-Pro-0c8de9?style=for-the-badge&logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)
![Express](https://img.shields.io/badge/Express.js-000000?style=for-the-badge&logo=express&logoColor=white)
![MySQL](https://img.shields.io/badge/MySQL-4479A1?style=for-the-badge&logo=mysql&logoColor=white)
![Prisma](https://img.shields.io/badge/Prisma-2D3748?style=for-the-badge&logo=prisma&logoColor=white)

TaskFlow Pro is an enterprise-grade full-stack **Task Management System** developed for **Koncepthive Technical Assessment** for the **Intern - Full Stack Web Developer** position.

---

## Live Deployment

| Service | URL |
| :--- | :--- |
| **Frontend (Vercel)** | https://frontend-alpha-nine-95.vercel.app |
| **Backend API (Railway)** | https://backend-production-e173.up.railway.app |

---

## 🌟 Key Features & Highlights

- 🔐 **JWT Session & Refresh Token Lifecycle**: Secure authentication using Access Token (1h) + Refresh Token (7d) stored securely in `localStorage` with automatic silent token refresh on 401 expiration.
- 📊 **Interactive Analytics Dashboard**: Real-time summary cards for Total, Pending, In Progress, Completed, and Overdue tasks, complete with custom loading skeletons and smooth entry animations.
- ⚡ **Debounced Global & Title Search**: Instant live search with 300ms debounce to minimize unnecessary network calls.
- 🎯 **Multi-Select Filters & Multi-Column Sorting**: Filter simultaneously by multiple Statuses (`PENDING`, `IN_PROGRESS`, `COMPLETED`) and Priorities (`LOW`, `MEDIUM`, `HIGH`) alongside flexible sorting (`createdAt`, `dueDate`, `title`, `priority`, `status`).
- 🌙 **Dark Mode & Glassmorphic UI**: Sleek, fully responsive modern SaaS UI with dark mode support, glassmorphism card styling, responsive drawer navigation for mobile/tablet, and accessible Tailwind CSS controls.
- 🛡️ **Clean Architecture & Strict Validation**: Multi-layer backend validation using **Zod** (never trust client input) and frontend form handling using **React Hook Form + Zod**.
- 🐳 **Full Docker Containerization**: Multi-stage `Dockerfile` configurations and `docker-compose.yml` for instant zero-config environment spinning.
- 🧪 **Unit Testing Suite**: Comprehensive unit tests covering business logic, services, and Zod validators using Jest / Vitest.

---

## 🏗️ Architecture & Folder Structure

TaskFlow Pro follows **Clean Architecture** principles to separate concerns, enforce single-responsibility, and maintain high testability and scalability.

```
TaskFlow Pro/
├── backend/
│   ├── prisma/
│   │   ├── schema.prisma          # Database models, relations & enums
│   │   └── seed.ts                # Auto-seeds default admin user & sample tasks
│   ├── src/
│   │   ├── config/                # Environment configuration & constants
│   │   ├── controllers/           # HTTP Request/Response Controllers
│   │   ├── database/              # Prisma Client instance
│   │   ├── middlewares/           # Auth, Validation & Global Error Handlers
│   │   ├── repositories/          # Data Access Abstraction Layer
│   │   ├── routes/                # Express REST API Routes
│   │   ├── services/              # Pure Business Logic Layer
│   │   ├── types/                 # TypeScript DTOs & Custom Interfaces
│   │   ├── utils/                 # JWT, Password & Response formatters
│   │   ├── validators/            # Zod Validation Schemas
│   │   ├── app.ts                 # Express Application setup
│   │   └── server.ts              # Server Entrypoint
│   ├── tests/                     # Jest Unit Tests
│   ├── Dockerfile
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── common/            # Button, Input, Select, Badge, Card, Modal, Toast
│   │   │   ├── dashboard/         # StatCard, DashboardOverview
│   │   │   ├── layout/            # Sidebar, TopNav, AppLayout, ProtectedRoute
│   │   │   └── tasks/             # TaskTable, TaskFormModal, TaskViewModal, FilterBar
│   │   ├── constants/             # API Endpoints & Theme Options
│   │   ├── contexts/              # AuthContext, ThemeContext, ToastContext
│   │   ├── hooks/                 # useAuth, useTasks, useDebounce, useToast
│   │   ├── pages/                 # LoginPage, DashboardPage, TasksPage, NotFoundPage
│   │   ├── routes/                # React Router DOM AppRoutes
│   │   ├── services/              # Axios API Client & Interceptors
│   │   ├── types/                 # Frontend TypeScript Contracts
│   │   ├── utils/                 # Date formatters, Tailwind CN helper, LocalStorage
│   │   ├── App.tsx
│   │   └── main.tsx
│   ├── Dockerfile
│   └── package.json
├── docker-compose.yml
├── git-commit-history.sh
└── README.md
```

---

## 🔑 Default Seed Login Credentials

Per the technical specification, no public registration page is required. Running `npm run prisma:seed` automatically inserts the administrator account into MySQL:

| Credential | Value |
| :--- | :--- |
| **Email** | `admin@test.com` |
| **Password** | `123456` |

> *Note: Seed passwords are strictly hashed using `bcrypt` (10 salt rounds) before insertion.*

---

## 🛠️ Technology Stack

### Frontend
- **Framework**: React.js 18 + Vite + TypeScript
- **Routing**: React Router DOM v6
- **State & Data Fetching**: TanStack Query (React Query v5)
- **Form Management & Validation**: React Hook Form + Zod
- **Styling**: Tailwind CSS + Glassmorphic Utilities
- **Icons**: Lucide React
- **HTTP Client**: Axios

### Backend
- **Runtime**: Node.js + Express.js + TypeScript
- **Database**: MySQL 8.0
- **ORM**: Prisma ORM
- **Authentication**: JWT (JSON Web Tokens) with `bcrypt` password hashing
- **Validation**: Zod
- **Testing**: Jest + ts-jest

---

## 🚀 Quick Start & Installation

### Option 1: Running with Docker Compose (Recommended)

Spins up MySQL 8.0, Backend Node.js service, and Frontend Nginx web server in one command:

```bash
docker-compose up --build
```
- **Frontend App**: `http://localhost:80`
- **Backend API**: `http://localhost:5000/api`

---

### Option 2: Running Locally (Manual Setup)

#### Prerequisites
- Node.js (v18 or v20+)
- MySQL Server (v8.0 running on localhost:3306)

#### 1. Setup Backend
```bash
cd backend
npm install

# Copy environment variables
cp .env.example .env

# Generate Prisma Client & Run Database Migration
npx prisma db push

# Seed default admin user (admin@test.com / 123456)
npx prisma db seed

# Start Backend Dev Server
npm run dev
```
*Backend will start on `http://localhost:5000`*

#### 2. Setup Frontend
```bash
cd ../frontend
npm install

# Copy environment variables
cp .env.example .env

# Start Vite Frontend Dev Server
npm run dev
```
*Frontend will start on `http://localhost:3000`*

---

## 📖 API Documentation

All API responses strictly adhere to the unified JSON contract:

**Success Standard Response (`200 OK`, `201 Created`)**:
```json
{
  "success": true,
  "message": "Operation completed successfully",
  "data": {}
}
```

**Failure Standard Response (`400 Bad Request`, `401 Unauthorized`, `404 Not Found`, `500 Error`)**:
```json
{
  "success": false,
  "message": "Validation failed",
  "errors": [
    "dueDate: Due date cannot be before today"
  ]
}
```

### Endpoints Overview

| Method | Endpoint | Description | Auth Required |
| :--- | :--- | :--- | :---: |
| `POST` | `/api/auth/login` | Login with email & password | ❌ |
| `POST` | `/api/auth/refresh` | Refresh expired access token | ❌ |
| `POST` | `/api/auth/logout` | Logout & clear refresh token | ✅ |
| `GET` | `/api/auth/me` | Fetch currently authenticated user | ✅ |
| `GET` | `/api/tasks/stats` | Get dashboard counters (Total, Pending, etc.) | ✅ |
| `GET` | `/api/tasks` | List tasks (Supports `search`, `status`, `priority`, `sortBy`, `sortOrder`, `page`, `limit`) | ✅ |
| `GET` | `/api/tasks/:id` | Get specific task details | ✅ |
| `POST` | `/api/tasks` | Create a new task | ✅ |
| `PUT` | `/api/tasks/:id` | Update an existing task | ✅ |
| `DELETE` | `/api/tasks/:id` | Delete a task by ID | ✅ |

---

## 🧪 Unit Testing

Run unit tests for backend services, repositories, and Zod validators:

```bash
cd backend
npm test
```

---

## 🚢 Production Deployment Guide

### Live Deployment URLs
- **Frontend**: https://frontend-alpha-nine-95.vercel.app
- **Backend API**: https://backend-production-e173.up.railway.app

### 1. Frontend Deployment (Vercel)
- **Framework Preset**: Vite
- **Root Directory**: `frontend`
- **Build Command**: `npm run build`
- **Output Directory**: `dist`
- **Environment Variables**:
  - `VITE_API_BASE_URL`: `https://backend-production-e173.up.railway.app/api`

### 2. Backend Deployment (Railway)
- **Runtime**: Node.js 20 (Docker)
- **Root Directory**: `backend`
- **Build Command**: `npm install && npx prisma generate && npm run build`
- **Start Command**: `npx prisma db push --skip-generate && node dist/server.js`
- **Environment Variables**:
  - `PORT`: `5000`
  - `DATABASE_URL`: `mysql://<user>:<pass>@<railway-mysql-host>:3306/<dbname>`
  - `JWT_SECRET`: `<strong_secret_key>`
  - `JWT_REFRESH_SECRET`: `<strong_refresh_secret_key>`
  - `NODE_ENV`: `production`

### 3. Database Deployment (Railway MySQL)
- Provisioned a MySQL 9.4 database instance on Railway.
- Connection string copied into `DATABASE_URL`.

---

## 💡 Assumptions Made

1. **Single User System**: Since no registration page was required and only one default admin account is seeded, the application is designed as a single-user task management system. All tasks belong to the authenticated admin user.
2. **Description is Required**: Although the specification listed Description as "No" (optional), all fields were implemented as required with validation to ensure data completeness.
3. **Past Dates Not Allowed**: Due dates in the past are blocked on both frontend (HTML `min` attribute + Zod validation) and backend (Zod validation), as overdue tasks are tracked separately on the dashboard.
4. **Overdue = Incomplete + Past Due**: A task is considered "overdue" only if its status is not `COMPLETED` and its `dueDate` is before today. Completed tasks are never shown as overdue.
5. **Auto-Generated Timestamps**: `created_at` and `updated_at` are managed entirely by the database/Prisma (`@default(now())` and `@updatedAt`) and are not user-editable.
6. **Prisma db push over migrations**: For rapid development, `prisma db push` was used during development. A manual migration SQL file has been generated for submission purposes.

---

## ⚠️ Known Limitations

1. **No Registration**: There is no user registration page as per the requirements. Only the seeded admin account can log in.
2. **No User Management**: There is no admin panel to create, edit, or delete user accounts.
3. **No Task Assignment**: Tasks can only be created by and belong to the authenticated user. There is no multi-user task assignment or collaboration feature.
4. **No File Attachments**: Tasks support text-based title and description only. File or image attachments are not supported.
5. **Single Database**: The application connects to a single MySQL instance. There is no read replica or clustering support.
6. **No Email Notifications**: There are no email or push notification reminders for upcoming or overdue tasks.

---

## 🏗️ Architectural Decisions

1. **Clean Architecture Layering**: Controllers delegate strictly to Services, which interface with Repositories. Controllers never execute SQL or Prisma queries directly.
2. **Never Trust Frontend**: Both client (React Hook Form) and server (Zod Middleware) perform strict validations (e.g. past due date rejection).
3. **Repository Pattern for Data Access**: Abstracts Prisma ORM operations, making service layer testing clean with mock repositories.
4. **JWT Session Refresh Pattern**: Keeps access token expiry short (1 hour) and uses background refresh tokens for uninterrupted user session experience.

---

## 📄 License & Attribution

Developed for **Koncepthive Technical Assessment** — Intern Full Stack Web Developer Position.
