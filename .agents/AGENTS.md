# Project Health Monitor Frontend Architecture & Development Rules

This document defines the mandatory architectural rules, coding standards, and design patterns for the **Project Health Monitor** frontend codebase. All engineers and AI subagents working on this workspace MUST adhere to these rules strictly.

---

## 1. Feature-Based Architecture Rules

- **Feature Modular Structure**:
  All business domain features live inside `src/features/<feature-name>/`.
  Allowed features include: `auth`, `dashboard`, `organization`, `projects`, `project-members`, `project-clients`, `integrations`, `metrics`, `health`, `risks`, `feedback`, `notifications`, `reports`, `settings`, `profile`.

- **Feature Internal Layout**:
  Within a feature directory, organize code logically as needed:
  ```
  src/features/<feature-name>/
  ├── api/           # Feature-specific TanStack Query hooks & services
  ├── components/    # Feature-specific UI components
  ├── hooks/         # Feature-specific custom React hooks
  ├── types/         # Feature-specific TypeScript interfaces/types
  ├── validation/    # Feature-specific Zod schemas
  ├── pages/         # Feature page components
  └── index.ts       # Public API barrel export
  ```

- **Feature Isolation Boundary Rule**:
  - Features MUST NOT import directly from the internal files of another feature (e.g. `import { ProjectCard } from '@/features/projects/components/ProjectCard'` from `metrics` is FORBIDDEN).
  - Cross-feature communication MUST happen via `src/shared/` or through the feature's public barrel export (`index.ts`).

- **Barrel Export Requirement**:
  Every feature MUST export its public interface through `src/features/<feature-name>/index.ts`.

---

## 2. Code Organization & Import Rules

- **Absolute Imports**:
  Always use the `@/` path alias mapped to `src/`.
  - ✅ **Allowed**: `import { Button } from '@/shared/components';`
  - ❌ **Forbidden**: `import { Button } from '../../../shared/components/ui/Button';`

- **Shared Directory Structure**:
  - `src/app/`: Providers (`providers/`), Layouts (`layouts/`), Router & Guards (`router/`)
  - `src/shared/api/`: Axios client & TanStack Query client configuration
  - `src/shared/components/`: Reusable design system (`ui/`), feedback (`feedback/`), navigation (`navigation/`), and error pages (`pages/`)
  - `src/shared/constants/`: API endpoints, routes, storage keys, theme defaults, regex patterns, environment constants
  - `src/shared/hooks/`: Reusable custom React hooks (`useAuth`, `useTheme`, `useSidebar`, `useDebounce`, `usePagination`, `useConfirmDialog`)
  - `src/shared/lib/`: Class merger utility (`cn.ts`)
  - `src/shared/services/`: Service API calls
  - `src/shared/stores/`: Zustand stores (`authStore`, `themeStore`, `sidebarStore`, `organizationStore`, `notificationStore`)
  - `src/shared/styles/`: Global CSS variables & Tailwind setup (`globals.css`)
  - `src/shared/types/`: Central TypeScript interfaces (`api.types`, `auth.types`, `common.types`, `theme.types`)
  - `src/shared/utils/`: Formatters, storage, API error parsers, permissions, route helpers
  - `src/shared/validation/`: Shared Zod validation schemas

---

## 3. Centralized Tailwind Design System & Styling Rules

- **Centralized Design System Architecture**:
  - All color tokens, typography scales, surfaces, border variables, and status colors are centralized in `tailwind.config.js`, `src/shared/styles/globals.css`, and programmatically exported via `DESIGN_TOKENS` in `@/shared/constants`.
  - **Component Utility Classes**: Use centralized component utility classes defined in `globals.css`:
    - Cards & Surfaces: `.phm-card`, `.phm-card-interactive`, `.phm-glass`
    - Typography: `.phm-heading-1`, `.phm-heading-2`, `.phm-heading-3`, `.phm-subtitle`, `.phm-label`
    - Health Status Badges: `.phm-badge-good`, `.phm-badge-warning`, `.phm-badge-danger`, `.phm-badge-neutral`
    - Form Controls: `.phm-input`
  - Combine conditional classes exclusively using `cn(...)` from `@/shared/lib/cn`.

- **Semantic Color Tokens**:
  - Primary Brand: `brand-50` through `brand-950`
  - Project Health Indicators: `health-good`, `health-warning`, `health-danger`, `health-neutral`
  - Surfaces: `bg-background`, `bg-background-card`, `bg-background-popover`, `bg-background-muted`
  - Text States: `text-foreground`, `text-foreground-muted`, `text-foreground-inverse`

- **Dark Mode Support**:
  - All custom components must support dark mode seamlessly using CSS semantic variables and `dark:` variant overrides.

- **Accessibility (ARIA)**:
  - Interactive elements must include clear focus rings (`focus:ring-2 focus:ring-brand-500`).
  - Modals and Drawers must handle `ESC` key closes and backdrop clicks.
  - Form inputs must link labels using `htmlFor` and display descriptive error messages.

---

## 4. State Management Guidelines

- **Server State vs. Client State**:
  - **Server State** (API data from NestJS backend): MUST be managed using **TanStack Query** (`useQuery`, `useMutation`). Never mirror or cache API server data in Zustand stores.
  - **Client State** (UI/app state): MUST be managed using **Zustand stores** in `src/shared/stores/`.
    - `authStore`: User profile, `accessToken`, auth status.
    - `themeStore`: Theme selection (`light`, `dark`, `system`).
    - `sidebarStore`: Sidebar collapse & mobile drawer toggle.
    - `organizationStore`: Selected organization workspace ID.
    - `notificationStore`: Unread count & notification drawer visibility.

---

## 5. API Layer & Error Handling Rules

- **Axios Client**:
  - All network requests MUST use `@/shared/api/axiosClient`. Never create separate `axios` instances.
  - Bearer token is automatically attached to requests via request interceptor.
  - 401 Unauthorized responses trigger automatic logout and redirect.

- **Error Parser & Error Boundaries**:
  - Always parse API error responses using `parseApiError(error)` from `@/shared/utils/apiErrorParser`.
  - Use `react-hot-toast` for user notifications.
  - Wrap top-level feature trees in `<ErrorBoundary>`.

---

## 6. Form Handling & Validation Rules

- **React Hook Form + Zod**:
  - Manage form state with `react-hook-form` and schema validation with `@hookform/resolvers/zod`.
  - Shared schemas (email, password, pagination query, id) MUST be imported from `@/shared/validation`.

---

## 7. Router & Navigation Rules

- **React Router v7**:
  - Define routes in `@/app/router/index.tsx` using `createBrowserRouter`.
  - Use route path constants from `@/shared/constants/routes.constants` (`ROUTES.PROTECTED.PROJECTS`, etc.).
  - Wrap protected layouts in `<ProtectedRoute>` and public-only forms in `<PublicOnlyRoute>`.

---

## 8. Code Quality & TypeScript Rules

- **Strict TypeScript**:
  - `strict: true` and `noImplicitAny: true` are enabled.
  - **Zero `any` types allowed**. Use proper interfaces, generics, or `unknown`.
  - Unused imports or variables will fail the TypeScript build (`noUnusedLocals: true`).

- **Verification before completion**:
  - Before completing any task, run `npx tsc -b` and `npm run build` to verify clean compilation with 0 type errors.
