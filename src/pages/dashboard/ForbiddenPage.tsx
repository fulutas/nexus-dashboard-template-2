import { Link } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import "./pages.css";

export default function ForbiddenPage() {
  const { user } = useAuth();

  return (
    <div
      className="page-enter"
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        minHeight: "60vh",
        textAlign: "center",
        gap: "var(--sp-4)",
      }}
    >
      <div
        style={{
          width: 72,
          height: 72,
          borderRadius: "var(--r-xl)",
          background: "rgba(248,113,113,.1)",
          border: "1px solid rgba(248,113,113,.2)",
          display: "grid",
          placeItems: "center",
          fontSize: "2rem",
          marginBottom: "var(--sp-2)",
        }}
      >
        🔒
      </div>
      <h1
        style={{
          fontSize: "1.5rem",
          fontWeight: 700,
          letterSpacing: "-.025em",
          color: "var(--color-text)",
        }}
      >
        Access Denied
      </h1>
      <p
        style={{
          fontSize: ".9375rem",
          color: "var(--color-text-2)",
          maxWidth: 380,
          lineHeight: 1.6,
        }}
      >
        You don't have permission to view this page.{" "}
        {user && (
          <>
            Your current role is{" "}
            <span className={`role-chip role-chip--${user.role}`}>{user.role}</span>.
          </>
        )}
      </p>
      <Link
        to="/dashboard"
        className="btn btn--ghost"
        style={{ marginTop: "var(--sp-2)", paddingInline: "var(--sp-8)" }}
      >
        ← Back to Dashboard
      </Link>
    </div>
  );
}
