import { createBrowserRouter, Navigate } from 'react-router-dom';
import { AuthLayout } from '@/app/layouts/AuthLayout';
import { ProtectedLayout } from '@/app/layouts/ProtectedLayout';
import { ProtectedRoute } from './ProtectedRoute';
import { PublicOnlyRoute } from './PublicOnlyRoute';
import { NotFoundPage } from '@/shared/components/pages/NotFoundPage';
import { UnauthorizedPage } from '@/shared/components/pages/UnauthorizedPage';
import { ROUTES } from '@/shared/constants/routes.constants';
import { EmptyState } from '@/shared/components/feedback/EmptyState';
import {
  LoginPage,
  ForgotPasswordPage,
  ResetPasswordPage,
  SessionExpiredPage,
} from '@/features/auth';
import {
  OrganizationSetupPage,
  OrganizationProfilePage,
} from '@/features/organization';
import {
  ProjectsListPage,
  CreateProjectPage,
  EditProjectPage,
  ProjectWorkspacePage,
} from '@/features/projects';
import { DashboardPage } from '@/features/dashboard';
import { ProjectHealthPage } from '@/features/health';
import { ProjectRiskPage } from '@/features/risks';
import { ProjectFeedbackPage } from '@/features/feedback';
import { SettingsPage } from '@/features/settings';

export const router = createBrowserRouter([
  // Public Root Redirect
  {
    path: '/',
    element: <Navigate to={ROUTES.PROTECTED.DASHBOARD} replace />,
  },

  // Dedicated Auth Routes Shell
  {
    element: <AuthLayout />,
    children: [
      {
        path: ROUTES.PUBLIC.LOGIN,
        element: (
          <PublicOnlyRoute>
            <LoginPage />
          </PublicOnlyRoute>
        ),
      },
      {
        path: ROUTES.PUBLIC.FORGOT_PASSWORD,
        element: (
          <PublicOnlyRoute>
            <ForgotPasswordPage />
          </PublicOnlyRoute>
        ),
      },
      {
        path: ROUTES.PUBLIC.RESET_PASSWORD,
        element: (
          <PublicOnlyRoute>
            <ResetPasswordPage />
          </PublicOnlyRoute>
        ),
      },
      {
        path: ROUTES.PUBLIC.SESSION_EXPIRED,
        element: <SessionExpiredPage />,
      },
    ],
  },

  // Standalone Full-screen Organization Setup Onboarding
  {
    path: ROUTES.PROTECTED.ORGANIZATION_SETUP,
    element: (
      <ProtectedRoute>
        <OrganizationSetupPage />
      </ProtectedRoute>
    ),
  },

  // Protected Enterprise Application Shell
  {
    element: (
      <ProtectedRoute>
        <ProtectedLayout />
      </ProtectedRoute>
    ),
    children: [
      {
        path: ROUTES.PROTECTED.DASHBOARD,
        element: <DashboardPage />,
      },
      {
        path: ROUTES.PROTECTED.ORGANIZATION,
        element: <OrganizationProfilePage />,
      },
      {
        path: ROUTES.PROTECTED.PROJECTS,
        element: <ProjectsListPage />,
      },
      {
        path: ROUTES.PROTECTED.PROJECT_CREATE,
        element: <CreateProjectPage />,
      },
      {
        path: ROUTES.PROTECTED.PROJECT_EDIT(),
        element: <EditProjectPage />,
      },
      {
        path: ROUTES.PROTECTED.PROJECT_DETAILS(),
        element: <ProjectWorkspacePage />,
      },
      {
        path: ROUTES.PROTECTED.HEALTH,
        element: <ProjectHealthPage />,
      },
      {
        path: ROUTES.PROTECTED.METRICS,
        element: (
          <EmptyState
            title="Metrics Feature Architecture Ready"
            description="Metrics tracking route entry ready."
          />
        ),
      },
      {
        path: ROUTES.PROTECTED.RISKS,
        element: <ProjectRiskPage />,
      },
      {
        path: ROUTES.PROTECTED.FEEDBACK,
        element: <ProjectFeedbackPage />,
      },
      {
        path: ROUTES.PROTECTED.SETTINGS,
        element: <SettingsPage />,
      },
      {
        path: ROUTES.PROTECTED.PROFILE,
        element: (
          <EmptyState
            title="Profile Architecture Ready"
            description="User profile management route entry ready."
          />
        ),
      },
    ],
  },

  // System Utility Pages
  {
    path: ROUTES.SYSTEM.UNAUTHORIZED,
    element: <UnauthorizedPage />,
  },
  {
    path: '*',
    element: <NotFoundPage />,
  },
]);
