import { useAuth } from "@/contexts/AuthContext";
import "./pages.css";

const USERS = [
  { id: "USR-001", name: "Arjun Mehta",    email: "arjun@example.com",   role: "admin",   plan: "Enterprise", status: "active",   joined: "Jan 12, 2025" },
  { id: "USR-002", name: "Sofia Chen",     email: "sofia@example.com",   role: "manager", plan: "Pro",        status: "active",   joined: "Feb 3, 2025"  },
  { id: "USR-003", name: "Lucas Ferreira", email: "lucas@example.com",   role: "viewer",  plan: "Free",       status: "active",   joined: "Feb 18, 2025" },
  { id: "USR-004", name: "Mia Nakamura",   email: "mia@example.com",     role: "viewer",  plan: "Pro",        status: "inactive", joined: "Mar 1, 2025"  },
  { id: "USR-005", name: "Omar Al-Rashid", email: "omar@example.com",    role: "manager", plan: "Pro",        status: "active",   joined: "Mar 9, 2025"  },
  { id: "USR-006", name: "Elif Yıldız",    email: "elif@example.com",    role: "viewer",  plan: "Free",       status: "active",   joined: "Mar 15, 2025" },
  { id: "USR-007", name: "Noah Williams",  email: "noah@example.com",    role: "viewer",  plan: "Enterprise", status: "active",   joined: "Mar 21, 2025" },
];

export default function UsersPage() {
  const { user: currentUser } = useAuth();

  return (
    <div className="page-enter">
      <div className="page-header">
        <div>
          <h1 className="page-title">Users</h1>
          <p className="page-desc">Manage team members and their roles</p>
        </div>
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "var(--sp-2)",
            padding: "var(--sp-2) var(--sp-4)",
            background: "rgba(251,191,36,.1)",
            border: "1px solid rgba(251,191,36,.2)",
            borderRadius: "var(--r-full)",
            fontSize: ".75rem",
            color: "var(--color-warning)",
            fontWeight: 600,
          }}
        >
          <span>🔒</span>
          Manager+ access required · You are: {currentUser?.role}
        </div>
      </div>

      <div className="table-card">
        <div className="table-card__header">
          <span className="card__title">All Users</span>
          <span
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: ".75rem",
              color: "var(--color-text-3)",
              background: "var(--color-surface-2)",
              border: "1px solid var(--color-border)",
              borderRadius: "var(--r-full)",
              padding: "2px 10px",
            }}
          >
            {USERS.length} total
          </span>
        </div>
        <div className="table-wrap">
          <table className="data-table">
            <thead>
              <tr>
                <th>User</th>
                <th>Role</th>
                <th>Plan</th>
                <th>Status</th>
                <th>Joined</th>
                <th>ID</th>
              </tr>
            </thead>
            <tbody>
              {USERS.map((u) => (
                <tr key={u.id}>
                  <td>
                    <div className="user-cell">
                      <div className="user-avatar">{u.name[0]}</div>
                      <div>
                        <div className="user-name">{u.name}</div>
                        <div className="user-email">{u.email}</div>
                      </div>
                    </div>
                  </td>
                  <td>
                    <span className={`role-chip role-chip--${u.role}`}>{u.role}</span>
                  </td>
                  <td>
                    <span className={`plan-chip plan-chip--${u.plan.toLowerCase()}`}>{u.plan}</span>
                  </td>
                  <td>
                    <span className={`status-chip status-chip--${u.status}`}>
                      <span className="status-dot" />
                      {u.status}
                    </span>
                  </td>
                  <td className="mono-cell">{u.joined}</td>
                  <td className="mono-cell dim">{u.id}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
