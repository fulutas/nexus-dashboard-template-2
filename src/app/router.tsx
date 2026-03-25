import { createBrowserRouter, Navigate } from "react-router-dom";
import { ProtectedRoute, RoleGuard, GuestRoute } from "@/components/guards/RouteGuards";

// Lazy-loaded pages
import { lazy, Suspense } from "react";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { PageFallback } from "@/components/ui/PageFallback";

const LoginPage        = lazy(() => import("@/pages/auth/LoginPage"));
const RegisterPage     = lazy(() => import("@/pages/auth/RegisterPage"));
const ForgotPassword   = lazy(() => import("@/pages/auth/ForgotPasswordPage"));

const OverviewPage     = lazy(() => import("@/pages/dashboard/OverviewPage"));
const AnalyticsPage    = lazy(() => import("@/pages/dashboard/AnalyticsPage"));
const UsersPage        = lazy(() => import("@/pages/dashboard/UsersPage"));
const SettingsPage     = lazy(() => import("@/pages/dashboard/SettingsPage"));
const ForbiddenPage    = lazy(() => import("@/pages/dashboard/ForbiddenPage"));

function Lazy({ children }: { children: React.ReactNode }) {
  return <Suspense fallback={<PageFallback />}>{children}</Suspense>;
}

export const router = createBrowserRouter([
  // ── Public routes (guest-only) ──────────────────────────────────────────
  {
    element: <GuestRoute />,
    children: [
      {
        path: "/login",
        element: <Lazy><LoginPage /></Lazy>,
      },
      {
        path: "/register",
        element: <Lazy><RegisterPage /></Lazy>,
      },
      {
        path: "/forgot-password",
        element: <Lazy><ForgotPassword /></Lazy>,
      },
    ],
  },

  // ── Protected routes (authenticated) ───────────────────────────────────
  {
    element: <ProtectedRoute />,
    children: [
      {
        element: <DashboardLayout />,
        children: [
          // Any authenticated user
          {
            path: "/dashboard",
            element: <Lazy><OverviewPage /></Lazy>,
          },
          {
            path: "/analytics",
            element: <Lazy><AnalyticsPage /></Lazy>,
          },
          {
            path: "/settings",
            element: <Lazy><SettingsPage /></Lazy>,
          },

          // Manager + Admin only
          {
            element: <RoleGuard requiredRole="manager" />,
            children: [
              {
                path: "/users",
                element: <Lazy><UsersPage /></Lazy>,
              },
            ],
          },

          // 403 page (still inside layout so it gets the shell)
          {
            path: "/403",
            element: <Lazy><ForbiddenPage /></Lazy>,
          },
        ],
      },
    ],
  },

  // ── Fallbacks ───────────────────────────────────────────────────────────
  {
    path: "/",
    element: <Navigate to="/dashboard" replace />,
  },
  {
    path: "*",
    element: <Navigate to="/dashboard" replace />,
  },
]);
