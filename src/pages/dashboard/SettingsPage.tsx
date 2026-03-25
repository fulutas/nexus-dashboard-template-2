import { useAuth } from "@/contexts/AuthContext";
import "./pages.css";

export default function SettingsPage() {
  const { user } = useAuth();

  return (
    <div className="page-enter">
      <div className="page-header">
        <h1 className="page-title">Settings</h1>
        <p className="page-desc">Manage your account preferences</p>
      </div>

      <div className="settings-grid">
        {/* Profile */}
        <section className="card">
          <div className="card__header"><span className="card__title">Profile</span></div>
          <div className="settings-fields">
            <div className="field">
              <label className="label" htmlFor="s-name">Display name</label>
              <input id="s-name" type="text" className="input" defaultValue={user?.name} />
            </div>
            <div className="field">
              <label className="label" htmlFor="s-email">Email address</label>
              <input id="s-email" type="email" className="input" defaultValue={user?.email} />
            </div>
            <div className="field">
              <label className="label" htmlFor="s-tz">Timezone</label>
              <select id="s-tz" className="input settings-select">
                <option>UTC+03:00 Istanbul</option>
                <option>UTC+00:00 London</option>
                <option>UTC-05:00 New York</option>
                <option>UTC+09:00 Tokyo</option>
              </select>
            </div>
            <div style={{ paddingTop: "var(--sp-2)" }}>
              <button className="btn btn--ghost" style={{ paddingInline: "var(--sp-6)" }}>Save changes</button>
            </div>
          </div>
        </section>

        {/* Notifications */}
        <section className="card">
          <div className="card__header"><span className="card__title">Notifications</span></div>
          <div className="toggle-list">
            {[
              { label: "Email digests",   sub: "Weekly summaries",        checked: true  },
              { label: "Security alerts", sub: "Login & access warnings", checked: true  },
              { label: "Product updates", sub: "New features",            checked: false },
              { label: "Marketing",       sub: "Offers and promotions",   checked: false },
            ].map((item) => (
              <div key={item.label} className="toggle-row">
                <div>
                  <div className="toggle-label">{item.label}</div>
                  <div className="toggle-sub">{item.sub}</div>
                </div>
                <label className="toggle">
                  <input type="checkbox" defaultChecked={item.checked} />
                  <span className="toggle-track" />
                </label>
              </div>
            ))}
          </div>
        </section>

        {/* Current session info */}
        <section className="card">
          <div className="card__header"><span className="card__title">Session</span></div>
          <div className="settings-fields">
            <div className="info-row">
              <span className="info-label">Logged in as</span>
              <span className="info-value">{user?.email}</span>
            </div>
            <div className="info-row">
              <span className="info-label">Role</span>
              <span className={`role-chip role-chip--${user?.role}`}>{user?.role}</span>
            </div>
            <div className="info-row">
              <span className="info-label">User ID</span>
              <span className="info-value mono">{user?.id}</span>
            </div>
          </div>
        </section>

        {/* Danger zone */}
        <section className="card">
          <div className="card__header"><span className="card__title">Danger Zone</span></div>
          <p style={{ fontSize: ".875rem", color: "var(--color-text-2)", marginBottom: "var(--sp-5)", lineHeight: 1.6 }}>
            Permanently delete your account and all associated data. This action is irreversible.
          </p>
          <button className="btn btn--danger">Delete account</button>
        </section>
      </div>
    </div>
  );
}
