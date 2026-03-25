import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { useForm } from "@/hooks/useForm";
import { validators } from "@/lib/validators";

interface FormValues {
  email: string;
  password: string;
}

export default function LoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const from = (location.state as { from?: Location })?.from?.pathname ?? "/dashboard";

  const [serverError, setServerError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const { fields, values, touchAll, setValue } = useForm<FormValues>({
    email: {
      initialValue: "",
      validate: validators.compose(validators.required(), validators.email),
    },
    password: {
      initialValue: "",
      validate: validators.required("Password is required."),
    },
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    touchAll();
    setServerError(null);

    const hasErrors = Object.values(fields).some((f) => f.error || !f.touched);
    if (hasErrors) return;

    setIsSubmitting(true);
    try {
      await login({ email: values.email, password: values.password });
      navigate(from, { replace: true });
    } catch (err) {
      setServerError(err instanceof Error ? err.message : "Something went wrong.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="auth-shell">
      <div className="auth-card">
        <div className="auth-logo">
          <span className="auth-logo-mark">◈</span>
          Nexus
        </div>

        <h1 className="auth-heading">Welcome back</h1>
        <p className="auth-sub">Sign in to your account to continue</p>

        {serverError && (
          <div className="form-error" role="alert" style={{ marginBottom: "var(--sp-4)" }}>
            {serverError}
          </div>
        )}

        <form className="form" onSubmit={handleSubmit} noValidate>
          <div className="field">
            <label className="label" htmlFor="email">Email address</label>
            <input
              id="email"
              type="email"
              className={`input${fields.email.touched && fields.email.error ? " input--error" : ""}`}
              placeholder="you@example.com"
              autoComplete="email"
              value={fields.email.value}
              onChange={(e) => setValue("email", e.target.value)}
              disabled={isSubmitting}
            />
            {fields.email.touched && fields.email.error && (
              <span className="field-error" role="alert">{fields.email.error}</span>
            )}
          </div>

          <div className="field">
            <label className="label" htmlFor="password">Password</label>
            <input
              id="password"
              type="password"
              className={`input${fields.password.touched && fields.password.error ? " input--error" : ""}`}
              placeholder="••••••••"
              autoComplete="current-password"
              value={fields.password.value}
              onChange={(e) => setValue("password", e.target.value)}
              disabled={isSubmitting}
            />
            {fields.password.touched && fields.password.error && (
              <span className="field-error" role="alert">{fields.password.error}</span>
            )}
          </div>

          <div style={{ textAlign: "right", marginTop: "calc(var(--sp-1) * -1)" }}>
            <Link
              to="/forgot-password"
              style={{ fontSize: ".8125rem", color: "var(--color-accent-hover)" }}
            >
              Forgot password?
            </Link>
          </div>

          <button
            type="submit"
            className="btn btn--primary"
            disabled={isSubmitting}
          >
            {isSubmitting ? <span className="spinner" style={{ width: 18, height: 18, borderWidth: 2 }} /> : "Sign in"}
          </button>
        </form>

        <div className="divider">or try a demo account</div>

        <DemoAccounts onSelect={(email, pwd) => { setValue("email", email); setValue("password", pwd); }} />

        <p className="auth-footer">
          Don't have an account?{" "}
          <Link to="/register">Create one</Link>
        </p>
      </div>
    </div>
  );
}

// ── Demo credential helper ─────────────────────────────────────────────────

interface DemoAccountsProps {
  onSelect: (email: string, password: string) => void;
}

function DemoAccounts({ onSelect }: DemoAccountsProps) {
  const accounts = [
    { role: "Admin",   email: "admin@example.com",   password: "admin123",   color: "var(--color-accent)" },
    { role: "Manager", email: "manager@example.com", password: "manager123", color: "var(--color-warning)" },
    { role: "Viewer",  email: "viewer@example.com",  password: "viewer123",  color: "var(--color-info)" },
  ];

  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(3, 1fr)",
        gap: "var(--sp-2)",
        marginBottom: "var(--sp-2)",
      }}
    >
      {accounts.map((a) => (
        <button
          key={a.role}
          type="button"
          onClick={() => onSelect(a.email, a.password)}
          style={{
            background: "var(--color-surface-2)",
            border: "1px solid var(--color-border)",
            borderRadius: "var(--r-md)",
            padding: "var(--sp-3) var(--sp-2)",
            cursor: "pointer",
            color: a.color,
            fontSize: ".75rem",
            fontWeight: 600,
            fontFamily: "var(--font-sans)",
            transition: "border-color var(--t-fast), background var(--t-fast)",
          }}
          onMouseEnter={(e) => {
            (e.currentTarget as HTMLButtonElement).style.background = "var(--color-surface-3)";
            (e.currentTarget as HTMLButtonElement).style.borderColor = "var(--color-border-hover)";
          }}
          onMouseLeave={(e) => {
            (e.currentTarget as HTMLButtonElement).style.background = "var(--color-surface-2)";
            (e.currentTarget as HTMLButtonElement).style.borderColor = "var(--color-border)";
          }}
        >
          {a.role}
        </button>
      ))}
    </div>
  );
}
