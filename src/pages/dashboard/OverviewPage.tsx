import {
  Area, AreaChart, CartesianGrid, ResponsiveContainer,
  Tooltip, XAxis, YAxis,
} from "recharts";
import "./pages.css";

const revenueData = [
  { month: "Aug", revenue: 42000, expenses: 28000 },
  { month: "Sep", revenue: 51000, expenses: 31000 },
  { month: "Oct", revenue: 47000, expenses: 29000 },
  { month: "Nov", revenue: 63000, expenses: 34000 },
  { month: "Dec", revenue: 58000, expenses: 37000 },
  { month: "Jan", revenue: 71000, expenses: 38000 },
  { month: "Feb", revenue: 69000, expenses: 35000 },
  { month: "Mar", revenue: 84000, expenses: 42000 },
];

const activity = [
  { user: "Arjun Mehta",    action: "Upgraded to Pro",       time: "2m ago",  type: "success" },
  { user: "Sofia Chen",     action: "Submitted support ticket", time: "14m ago", type: "warning" },
  { user: "Lucas Ferreira", action: "New signup",            time: "31m ago", type: "info" },
  { user: "Mia Nakamura",   action: "Payment failed",        time: "1h ago",  type: "danger" },
  { user: "Omar Al-Rashid", action: "Exported report",       time: "2h ago",  type: "default" },
];

const tooltipStyle = {
  backgroundColor: "var(--color-surface-2)",
  border: "1px solid var(--color-border-hover)",
  borderRadius: "10px",
  color: "var(--color-text)",
  fontFamily: "var(--font-mono)",
  fontSize: "0.75rem",
};

export default function OverviewPage() {
  return (
    <div className="page-enter">
      <div className="page-header">
        <h1 className="page-title">Overview</h1>
        <p className="page-desc">Your business at a glance</p>
      </div>

      <div className="stat-grid">
        <StatCard label="Total Revenue"  value="$84,240" delta={+18.2} accent="accent"  icon={<IcoRevenue />} />
        <StatCard label="Active Users"   value="12,480"  delta={+6.4}  accent="success" icon={<IcoUsers />} />
        <StatCard label="Churn Rate"     value="2.4%"    delta={-0.8}  accent="warning" icon={<IcoTrend />} />
        <StatCard label="Open Tickets"   value="38"      delta={-12}   accent="danger"  icon={<IcoTicket />} />
      </div>

      <div className="chart-row">
        <div className="card card--wide">
          <div className="card__header">
            <span className="card__title">Revenue vs Expenses</span>
            <span className="card__subtitle">Last 8 months</span>
          </div>
          <ResponsiveContainer width="100%" height={220}>
            <AreaChart data={revenueData} margin={{ top: 8, right: 4, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="gRev" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%"  stopColor="#7c6af7" stopOpacity={0.35} />
                  <stop offset="95%" stopColor="#7c6af7" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="gExp" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%"  stopColor="#f87171" stopOpacity={0.22} />
                  <stop offset="95%" stopColor="#f87171" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid stroke="rgba(255,255,255,0.05)" strokeDasharray="3 3" />
              <XAxis dataKey="month" tick={{ fill: "#9191b0", fontSize: 11, fontFamily: "DM Mono" }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: "#9191b0", fontSize: 11, fontFamily: "DM Mono" }} axisLine={false} tickLine={false} tickFormatter={(v: number) => `$${v / 1000}k`} />
              <Tooltip contentStyle={tooltipStyle} formatter={(v: number) => [`$${v.toLocaleString()}`, ""]} />
              <Area type="monotone" dataKey="revenue"  stroke="#7c6af7" strokeWidth={2} fill="url(#gRev)" name="Revenue" />
              <Area type="monotone" dataKey="expenses" stroke="#f87171" strokeWidth={2} fill="url(#gExp)" name="Expenses" />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        <div className="card">
          <div className="card__header">
            <span className="card__title">Recent Activity</span>
          </div>
          <ul className="activity-list">
            {activity.map((item, i) => (
              <li key={i} className="activity-item">
                <span className={`activity-dot activity-dot--${item.type}`} />
                <div className="activity-body">
                  <span className="activity-user">{item.user}</span>
                  <span className="activity-action">{item.action}</span>
                </div>
                <span className="activity-time">{item.time}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

// ─── StatCard ─────────────────────────────────────────────────────────────────

interface StatCardProps {
  label: string;
  value: string;
  delta: number;
  accent: "accent" | "success" | "warning" | "danger";
  icon: React.ReactNode;
}

function StatCard({ label, value, delta, accent, icon }: StatCardProps) {
  const isUp = delta >= 0;
  return (
    <article className={`stat-card stat-card--${accent}`}>
      <div className="stat-card__icon">{icon}</div>
      <div className="stat-card__body">
        <span className="stat-card__label">{label}</span>
        <span className="stat-card__value">{value}</span>
        <span className={`stat-card__delta stat-card__delta--${isUp ? "up" : "down"}`}>
          {isUp ? "↑" : "↓"} {Math.abs(delta)}% vs last month
        </span>
      </div>
    </article>
  );
}

// ─── Icons ────────────────────────────────────────────────────────────────────
function IcoRevenue() {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>;
}
function IcoUsers() {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/></svg>;
}
function IcoTrend() {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>;
}
function IcoTicket() {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"><path d="M15 5v2M15 11v2M15 17v2M5 5h14a2 2 0 0 1 2 2v3a2 2 0 0 0 0 4v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-3a2 2 0 0 0 0-4V7a2 2 0 0 1 2-2z"/></svg>;
}
