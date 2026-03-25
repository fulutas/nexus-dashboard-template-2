import { useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { useForm } from "@/hooks/useForm";
import { validators } from "@/lib/validators";

interface FormValues {
  email: string;
}

type PageState = "idle" | "submitting" | "sent";

export default function ForgotPasswordPage() {
  const { forgotPassword } = useAuth();
  const [pageState, setPageState] = useState<PageState>("idle");
  const [serverError, setServerError] = useState<string | null>(null);

  const { fields, values, touchAll, setValue } = useForm<FormValues>({
    email: {
      initialValue: "",
      validate: validators.compose(validators.required(), validators.email),
    },
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    touchAll();
    setServerError(null);

    if (fields.email.error || !fields.email.touched) return;

    setPageState("submitting");
    try {
      await forgotPassword(values.email);
      setPageState("sent");
    } catch {
      setServerError("Something went wrong. Please try again.");
      setPageState("idle");
    }
  };

  if (pageState === "sent") {
    return (
      <div className="auth-shell">
        <div className="auth-card" style={{ textAlign: "center" }}>
          <div style={{ fontSize: "2.5rem", marginBottom: "var(--sp-4)" }}>✉️</div>
          <h1 className="auth-heading">Check your inbox</h1>
          <p className="auth-sub" style={{ marginBottom: "var(--sp-6)" }}>
            If an account exists for <strong style={{ color: "var(--color-text)" }}>{values.email}</strong>,
            we've sent a password reset link.
          </p>
          <Link to="/login" className="btn btn--ghost" style={{ width: "100%", justifyContent: "center" }}>
            Back to sign in
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="auth-shell">
      <div className="auth-card">
        <div className="auth-logo">
          <span className="auth-logo-mark">◈</span>
          Nexus
        </div>

        <h1 className="auth-heading">Reset your password</h1>
        <p className="auth-sub">
          Enter the email associated with your account and we'll send a reset link.
        </p>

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
              disabled={pageState === "submitting"}
            />
            {fields.email.touched && fields.email.error && (
              <span className="field-error" role="alert">{fields.email.error}</span>
            )}
          </div>

          <button
            type="submit"
            className="btn btn--primary"
            disabled={pageState === "submitting"}
          >
            {pageState === "submitting"
              ? <span className="spinner" style={{ width: 18, height: 18, borderWidth: 2 }} />
              : "Send reset link"}
          </button>
        </form>

        <p className="auth-footer">
          Remembered it? <Link to="/login">Back to sign in</Link>
        </p>
      </div>
    </div>
  );
}
