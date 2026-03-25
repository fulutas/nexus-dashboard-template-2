import {
  Bar, BarChart, CartesianGrid, ResponsiveContainer,
  Tooltip, XAxis, YAxis,
} from "recharts";
import "./pages.css";

const weekData = [
  { day: "Mon", sessions: 4200 },
  { day: "Tue", sessions: 5800 },
  { day: "Wed", sessions: 5100 },
  { day: "Thu", sessions: 6400 },
  { day: "Fri", sessions: 7200 },
  { day: "Sat", sessions: 4800 },
  { day: "Sun", sessions: 3900 },
];

const sources = [
  { name: "Organic Search", value: 42, color: "#7c6af7" },
  { name: "Direct",         value: 28, color: "#34d399" },
  { name: "Referral",       value: 16, color: "#fbbf24" },
  { name: "Social Media",   value: 9,  color: "#60a5fa" },
  { name: "Email",          value: 5,  color: "#a78bfa" },
];

const tooltipStyle = {
  backgroundColor: "var(--color-surface-2)",
  border: "1px solid var(--color-border-hover)",
  borderRadius: "10px",
  color: "var(--color-text)",
  fontFamily: "var(--font-mono)",
  fontSize: "0.75rem",
};

export default function AnalyticsPage() {
  return (
    <div className="page-enter">
      <div className="page-header">
        <h1 className="page-title">Analytics</h1>
        <p className="page-desc">Traffic and engagement metrics</p>
      </div>

      <div className="stat-grid">
        <StatCard label="Page Views"    value="1.2M"   delta={+9.1}  accent="accent"  />
        <StatCard label="Sessions"      value="284K"   delta={+4.3}  accent="info"    />
        <StatCard label="Bounce Rate"   value="38.5%"  delta={-2.1}  accent="success" />
        <StatCard label="Avg. Duration" value="3m 42s" delta={+11.6} accent="warning" />
      </div>

      <div className="chart-row">
        <div className="card card--wide">
          <div className="card__header">
            <span className="card__title">Weekly Sessions</span>
            <span className="card__subtitle">Current week</span>
          </div>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={weekData} margin={{ top: 8, right: 4, left: -20, bottom: 0 }}>
              <CartesianGrid stroke="rgba(255,255,255,0.05)" strokeDasharray="3 3" vertical={false} />
              <XAxis dataKey="day" tick={{ fill: "#9191b0", fontSize: 11, fontFamily: "DM Mono" }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: "#9191b0", fontSize: 11, fontFamily: "DM Mono" }} axisLine={false} tickLine={false} tickFormatter={(v: number) => `${v / 1000}k`} />
              <Tooltip contentStyle={tooltipStyle} formatter={(v: number) => [v.toLocaleString(), "Sessions"]} />
              <Bar dataKey="sessions" fill="#7c6af7" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="card">
          <div className="card__header">
            <span className="card__title">Traffic Sources</span>
          </div>
          <ul className="source-list">
            {sources.map((s) => (
              <li key={s.name} className="source-item">
                <span className="source-name">{s.name}</span>
                <div className="source-track">
                  <div className="source-fill" style={{ width: `${s.value}%`, background: s.color }} />
                </div>
                <span className="source-pct">{s.value}%</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

interface StatCardProps {
  label: string;
  value: string;
  delta: number;
  accent: "accent" | "success" | "warning" | "danger" | "info";
}
function StatCard({ label, value, delta, accent }: StatCardProps) {
  const isUp = delta >= 0;
  return (
    <article className={`stat-card stat-card--${accent}`}>
      <div className="stat-card__body">
        <span className="stat-card__label">{label}</span>
        <span className="stat-card__value">{value}</span>
        <span className={`stat-card__delta stat-card__delta--${isUp ? "up" : "down"}`}>
          {isUp ? "↑" : "↓"} {Math.abs(delta)}% vs last week
        </span>
      </div>
    </article>
  );
}
