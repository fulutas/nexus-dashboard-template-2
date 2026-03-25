import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { useForm } from "@/hooks/useForm";
import { validators } from "@/lib/validators";

interface FormValues {
  name: string;
  email: string;
  password: string;
}

export default function RegisterPage() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [serverError, setServerError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const { fields, values, touchAll, setValue } = useForm<FormValues>({
    name: {
      initialValue: "",
      validate: validators.compose(
        validators.required("Full name is required."),
        validators.minLength(2)
      ),
    },
    email: {
      initialValue: "",
      validate: validators.compose(validators.required(), validators.email),
    },
    password: {
      initialValue: "",
      validate: validators.compose(
        validators.required("Password is required."),
        validators.minLength(8)
      ),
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
      await register({
        name: values.name,
        email: values.email,
        password: values.password,
      });
      navigate("/dashboard", { replace: true });
    } catch (err) {
      setServerError(err instanceof Error ? err.message : "Registration failed.");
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

        <h1 className="auth-heading">Create an account</h1>
        <p className="auth-sub">Get started — it's free</p>

        {serverError && (
          <div className="form-error" role="alert" style={{ marginBottom: "var(--sp-4)" }}>
            {serverError}
          </div>
        )}

        <form className="form" onSubmit={handleSubmit} noValidate>
          <div className="field">
            <label className="label" htmlFor="name">Full name</label>
            <input
              id="name"
              type="text"
              className={`input${fields.name.touched && fields.name.error ? " input--error" : ""}`}
              placeholder="Alex Johnson"
              autoComplete="name"
              value={fields.name.value}
              onChange={(e) => setValue("name", e.target.value)}
              disabled={isSubmitting}
            />
            {fields.name.touched && fields.name.error && (
              <span className="field-error" role="alert">{fields.name.error}</span>
            )}
          </div>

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
              placeholder="Min. 8 characters"
              autoComplete="new-password"
              value={fields.password.value}
              onChange={(e) => setValue("password", e.target.value)}
              disabled={isSubmitting}
            />
            {fields.password.touched && fields.password.error && (
              <span className="field-error" role="alert">{fields.password.error}</span>
            )}
          </div>

          <p style={{ fontSize: ".75rem", color: "var(--color-text-3)", marginTop: "calc(var(--sp-1) * -1)" }}>
            New accounts are assigned the <strong style={{ color: "var(--color-info)" }}>Viewer</strong> role by default.
          </p>

          <button
            type="submit"
            className="btn btn--primary"
            disabled={isSubmitting}
          >
            {isSubmitting
              ? <span className="spinner" style={{ width: 18, height: 18, borderWidth: 2 }} />
              : "Create account"}
          </button>
        </form>

        <p className="auth-footer">
          Already have an account? <Link to="/login">Sign in</Link>
        </p>
      </div>
    </div>
  );
}
