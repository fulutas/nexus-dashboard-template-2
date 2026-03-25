// ─── Role & Permission ──────────────────────────────────────────────────────

export type Role = "admin" | "manager" | "viewer";

export const ROLE_HIERARCHY: Record<Role, number> = {
  admin:   3,
  manager: 2,
  viewer:  1,
};

// ─── User ───────────────────────────────────────────────────────────────────

export interface User {
  id: string;
  name: string;
  email: string;
  role: Role;
  avatarInitials: string;
}

// ─── Auth ───────────────────────────────────────────────────────────────────

export interface AuthState {
  user: User | null;
  isLoading: boolean;
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface RegisterCredentials {
  name: string;
  email: string;
  password: string;
}

// ─── Route ──────────────────────────────────────────────────────────────────

export interface ProtectedRouteConfig {
  /** Minimum role required. Defaults to any authenticated user. */
  requiredRole?: Role;
  /** Redirect target when unauthenticated. Defaults to /login */
  redirectTo?: string;
}
