import { Navigate, Outlet, useLocation } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import type { Role } from "@/types";

// ─── ProtectedRoute ──────────────────────────────────────────────────────────
//
// Wraps any route tree that requires authentication.
// Preserves the attempted URL so the user is redirected back after login.
//

interface ProtectedRouteProps {
  redirectTo?: string;
}

export function ProtectedRoute({ redirectTo = "/login" }: ProtectedRouteProps) {
  const { user, isLoading } = useAuth();
  const location = useLocation();

  if (isLoading) return <PageSpinner />;

  if (!user) {
    return (
      <Navigate
        to={redirectTo}
        state={{ from: location }}
        replace
      />
    );
  }

  return <Outlet />;
}

// ─── RoleGuard ───────────────────────────────────────────────────────────────
//
// Narrows access within a protected route tree by required role.
// Must be nested inside <ProtectedRoute> — it assumes the user is authenticated.
//

interface RoleGuardProps {
  requiredRole: Role;
  /** Where to send unauthorized users. Defaults to /403 */
  fallback?: string;
}

export function RoleGuard({
  requiredRole,
  fallback = "/403",
}: RoleGuardProps) {
  const { hasRole } = useAuth();

  if (!hasRole(requiredRole)) {
    return <Navigate to={fallback} replace />;
  }

  return <Outlet />;
}

// ─── GuestRoute ──────────────────────────────────────────────────────────────
//
// Redirects already-authenticated users away from public pages (login, register…)
//

interface GuestRouteProps {
  redirectTo?: string;
}

export function GuestRoute({ redirectTo = "/dashboard" }: GuestRouteProps) {
  const { user, isLoading } = useAuth();

  if (isLoading) return <PageSpinner />;
  if (user) return <Navigate to={redirectTo} replace />;

  return <Outlet />;
}

// ─── PageSpinner ─────────────────────────────────────────────────────────────

function PageSpinner() {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        height: "100dvh",
        background: "var(--color-bg)",
      }}
    >
      <span className="spinner" aria-label="Loading…" />
    </div>
  );
}
