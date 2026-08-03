<div align="center">

<img src="https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=white" />
<img src="https://img.shields.io/badge/TypeScript-5.x-3178C6?style=for-the-badge&logo=typescript&logoColor=white" />
<img src="https://img.shields.io/badge/Vite-6.x-646CFF?style=for-the-badge&logo=vite&logoColor=white" />
<img src="https://img.shields.io/badge/TailwindCSS-3.x-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white" />

# ?? Project Health Monitor — Frontend

**An enterprise-grade SaaS dashboard for monitoring the real-time health of software engineering projects.**

Track GitHub activity, ClickUp task velocity, client feedback, risk scores, and team performance — all in one unified workspace.

</div>

---

## ?? Table of Contents

- [Overview](#overview)
- [Completed Modules](#completed-modules)
- [Technology Stack](#technology-stack)
- [Architecture](#architecture)
- [Getting Started](#getting-started)
- [Project Structure](#project-structure)
- [Environment Variables](#environment-variables)
- [Scripts](#scripts)
- [Design System](#design-system)

---

## ?? Overview

Project Health Monitor is a React-based SaaS application built for engineering leads and organization owners. It provides real-time visibility into:

- **Project Health Scores** — Composite scoring across GitHub commits, PR activity, ClickUp velocity, and client satisfaction
- **Risk Detection** — Automated identification of commit drops, stale PRs, overdue tasks, and team bottlenecks
- **Client Feedback** — Structured feedback collection and sentiment tracking per project
- **Integration Status** — Live GitHub repository and ClickUp workspace connection management
- **Owner Dashboard** — Cross-project portfolio health overview

---

## ? Completed Modules

| # | Module | Description |
|---|---|---|
| 1 | **Frontend Foundation** | Vite + React 19 + TypeScript + TailwindCSS + design system |
| 2 | **Authentication** | Login, forgot password, token refresh, protected routes |
| 3 | **Application Shell** | Sidebar, topbar, layout, dark mode, responsive design |
| 4 | **Organization Setup** | Organization creation, onboarding, profile management |
| 5 | **Project Workspace** | Project CRUD, workspace navigation, tab routing |
| 6 | **Project Members** | Member management, role assignment, invitation flow |
| 7 | **Project Clients** | Client profiles, contact management, project assignment |
| 8 | **Integration Workspace** | GitHub + ClickUp connection management framework |
| 9 | **GitHub Integration** | Repository linking, webhook status, commit feed |
| 10 | **ClickUp Integration** | Workspace linking, task sync status, velocity tracking |
| 11 | **Owner Dashboard** | Portfolio overview, health summary, risk alerts, metrics |
| 12 | **Project Workspace Overview** | Per-project landing dashboard with widget grid |
| 13 | **Project Health** | Health scorecard, metric breakdown, trend charts |
| 14 | **Project Risk** | Risk registry, severity matrix, risk timeline |
| 15 | **Client Feedback** | Feedback submission, satisfaction scores, history |
| 16 | **Settings Framework** | Centralized settings with sidebar navigation |
| 17 | **Account & Profile** | Profile management, password change, preferences, sessions |

---

## ?? Technology Stack

| Category | Technology |
|---|---|
| **UI Framework** | React 19 |
| **Language** | TypeScript 5.x (strict mode) |
| **Build Tool** | Vite 6.x |
| **Styling** | TailwindCSS 3.x + custom design tokens |
| **Routing** | React Router v7 |
| **Server State** | TanStack Query v5 |
| **Client State** | Zustand |
| **HTTP Client** | Axios (with interceptors) |
| **Forms** | React Hook Form + Zod |
| **Charts** | Recharts |
| **Icons** | Lucide React |
| **Notifications** | React Hot Toast |
| **Fonts** | Inter (Google Fonts) |

---

## ??? Architecture

This project follows a **Feature-Based Architecture** with strict isolation boundaries.

```
src/
+-- app/
¦   +-- providers/          # QueryClient, ThemeProvider, Toaster
¦   +-- layouts/            # AuthLayout, AppLayout
¦   +-- router/             # createBrowserRouter, ProtectedRoute
+-- features/
¦   +-- auth/               # Login, token management, authStore
¦   +-- dashboard/          # Owner dashboard widgets
¦   +-- organization/       # Org profile, onboarding
¦   +-- projects/           # Project CRUD, overview, tabs
¦   +-- project-members/    # Member management
¦   +-- project-clients/    # Client profiles
¦   +-- integrations/       # Integration workspace
¦   +-- health/             # Health scorecard + charts
¦   +-- risks/              # Risk registry + matrix
¦   +-- feedback/           # Client feedback forms
¦   +-- settings/           # Settings framework + Account module
+-- shared/
    +-- api/                # Axios client + Query client
    +-- components/         # Design system (Button, Input, Badge, Avatar...)
    +-- constants/          # Routes, endpoints, storage keys
    +-- hooks/              # useAuth, useTheme, useSidebar, useDebounce
    +-- lib/                # cn() class merger
    +-- services/           # Shared API services
    +-- stores/             # Zustand stores (auth, theme, sidebar, org)
    +-- styles/             # globals.css, TailwindCSS config
    +-- types/              # Shared TypeScript interfaces
    +-- utils/              # Formatters, storage, apiErrorParser
    +-- validation/         # Shared Zod schemas
```

### Core Architectural Rules

- **Feature Isolation**: Features must not import directly from each other's internal files — cross-feature communication goes through each feature's `index.ts` barrel export
- **Server State**: All API data managed exclusively by TanStack Query (`useQuery`, `useMutation`)
- **Client State**: UI-only state managed exclusively by Zustand stores
- **Absolute Imports**: All imports use `@/` path alias mapped to `src/`
- **Strict TypeScript**: `strict: true`, `noImplicitAny: true`, zero `any` types

---

## ?? Getting Started

### Prerequisites

- **Node.js** 20+ (LTS recommended)
- **npm** 9+
- **Backend API** running (NestJS) — see `/backend` directory

### Installation

```bash
# Clone the repository
git clone https://github.com/jaivik001/project-health-monitoring-frontend.git
cd project-health-monitoring-frontend

# Install dependencies
npm install

# Copy environment variables
cp .env.example .env

# Configure your backend URL in .env
# VITE_API_BASE_URL=http://localhost:7007/api

# Start development server
npm run dev
```

The app will be available at **http://localhost:3000**

---

## ?? Project Structure

```
frontend/
+-- public/                 # Static assets
+-- src/
¦   +-- app/                # App bootstrap (providers, layouts, router)
¦   +-- features/           # Feature modules (see Architecture)
¦   +-- shared/             # Shared utilities, components, stores
+-- .env.example            # Environment variable template
+-- index.html              # HTML entry point
+-- tailwind.config.js      # Tailwind + custom design tokens
+-- tsconfig.json           # TypeScript configuration
+-- vite.config.ts          # Vite configuration
+-- package.json
```

---

## ?? Environment Variables

Create a `.env` file in the `frontend/` directory:

```env
# Backend API base URL (NestJS)
VITE_API_BASE_URL=http://localhost:7007/api

# Application display name
VITE_APP_NAME="Project Health Monitor"

# Enable mock API responses (for offline development)
VITE_ENABLE_MOCK_API=false
```

---

## ?? Scripts

```bash
# Start development server (http://localhost:3000)
npm run dev

# Run TypeScript type checking
npx tsc -b

# Build for production
npm run build

# Preview production build
npm run preview

# Run linter
npm run lint
```

---

## ?? Design System

The design system is centralized in `tailwind.config.js` and `src/shared/styles/globals.css`.

### Color Tokens

| Token | Usage |
|---|---|
| `brand-*` (50–950) | Primary brand color scale |
| `health-good` | Green — healthy status |
| `health-warning` | Amber — warning status |
| `health-danger` | Red — critical status |
| `health-neutral` | Gray — neutral/unknown |

### Component Utility Classes

```css
.phm-card              /* Surface card with border + shadow */
.phm-card-interactive  /* Hover-animated card */
.phm-glass             /* Glassmorphism surface */
.phm-badge-good        /* Green health badge */
.phm-badge-warning     /* Amber health badge */
.phm-badge-danger      /* Red health badge */
.phm-input             /* Styled form input */
```

### Dark Mode

All components support dark mode via CSS semantic variables and `dark:` Tailwind variants. Theme is managed by `themeStore` (Zustand) with `light | dark | system` options.

---

## ?? License

This project is proprietary software built for **Project Health Monitor**.

---

<div align="center">
  Built with ?? using React 19, TypeScript, and TailwindCSS
</div>
