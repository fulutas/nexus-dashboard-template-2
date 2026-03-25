import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import type {
  AuthState,
  LoginCredentials,
  RegisterCredentials,
  Role,
  User,
} from "@/types";
import { ROLE_HIERARCHY } from "@/types";

// ─── Mock users (replace with real API) ─────────────────────────────────────

const MOCK_USERS: Array<User & { password: string }> = [
  {
    id: "1",
    name: "Admin User",
    email: "admin@example.com",
    password: "admin123",
    role: "admin",
    avatarInitials: "AU",
  },
  {
    id: "2",
    name: "Manager User",
    email: "manager@example.com",
    password: "manager123",
    role: "manager",
    avatarInitials: "MU",
  },
  {
    id: "3",
    name: "Viewer User",
    email: "viewer@example.com",
    password: "viewer123",
    role: "viewer",
    avatarInitials: "VU",
  },
];

const SESSION_KEY = "dashboard:session";

// ─── Context shape ───────────────────────────────────────────────────────────

interface AuthContextValue extends AuthState {
  login: (credentials: LoginCredentials) => Promise<void>;
  register: (credentials: RegisterCredentials) => Promise<void>;
  logout: () => void;
  forgotPassword: (email: string) => Promise<void>;
  hasRole: (required: Role) => boolean;
}

const AuthContext = createContext<AuthContextValue | null>(null);

// ─── Provider ────────────────────────────────────────────────────────────────

export function AuthProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<AuthState>({ user: null, isLoading: true });

  // Rehydrate session on mount
  useEffect(() => {
    try {
      const raw = sessionStorage.getItem(SESSION_KEY);
      const user: User | null = raw ? (JSON.parse(raw) as User) : null;
      setState({ user, isLoading: false });
    } catch {
      setState({ user: null, isLoading: false });
    }
  }, []);

  const login = useCallback(async ({ email, password }: LoginCredentials) => {
    // Simulate network latency
    await delay(600);

    const found = MOCK_USERS.find(
      (u) => u.email === email && u.password === password
    );

    if (!found) {
      throw new Error("Invalid email or password.");
    }

    const { password: _pw, ...user } = found;
    sessionStorage.setItem(SESSION_KEY, JSON.stringify(user));
    setState({ user, isLoading: false });
  }, []);

  const register = useCallback(async ({ name, email }: RegisterCredentials) => {
    await delay(800);

    const exists = MOCK_USERS.some((u) => u.email === email);
    if (exists) throw new Error("An account with this email already exists.");

    // In a real app this would call POST /auth/register
    const newUser: User = {
      id: Date.now().toString(),
      name,
      email,
      role: "viewer",
      avatarInitials: name
        .split(" ")
        .slice(0, 2)
        .map((w) => w[0])
        .join("")
        .toUpperCase(),
    };

    sessionStorage.setItem(SESSION_KEY, JSON.stringify(newUser));
    setState({ user: newUser, isLoading: false });
  }, []);

  const logout = useCallback(() => {
    sessionStorage.removeItem(SESSION_KEY);
    setState({ user: null, isLoading: false });
  }, []);

  const forgotPassword = useCallback(async (email: string) => {
    await delay(700);
    const exists = MOCK_USERS.some((u) => u.email === email);
    // Always "succeed" to prevent email enumeration
    if (!exists) return;
    console.info(`[mock] Password reset email sent to ${email}`);
  }, []);

  const hasRole = useCallback(
    (required: Role): boolean => {
      if (!state.user) return false;
      return ROLE_HIERARCHY[state.user.role] >= ROLE_HIERARCHY[required];
    },
    [state.user]
  );

  const value = useMemo(
    () => ({ ...state, login, register, logout, forgotPassword, hasRole }),
    [state, login, register, logout, forgotPassword, hasRole]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

// ─── Hook ────────────────────────────────────────────────────────────────────

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within <AuthProvider>");
  return ctx;
}

// ─── Helpers ─────────────────────────────────────────────────────────────────

function delay(ms: number) {
  return new Promise<void>((res) => setTimeout(res, ms));
}
