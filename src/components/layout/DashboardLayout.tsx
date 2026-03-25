import { NavLink, Outlet, useLocation } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { useSidebar } from "@/contexts/SidebarContext";
import type { Role } from "@/types";
import "@/styles/layout.css";

// ─── Nav config ──────────────────────────────────────────────────────────────

interface NavItem {
  path: string;
  label: string;
  icon: React.ReactNode;
  badge?: number;
  requiredRole?: Role;
}

const NAV_ITEMS: NavItem[] = [
  { path: "/dashboard",  label: "Overview",  icon: <IcoGrid />  },
  { path: "/analytics",  label: "Analytics", icon: <IcoChart />, badge: 2 },
  { path: "/users",      label: "Users",     icon: <IcoUsers />, requiredRole: "manager" },
  { path: "/settings",   label: "Settings",  icon: <IcoCog />   },
];

// ─── Layout ──────────────────────────────────────────────────────────────────

export function DashboardLayout() {
  const { user, logout } = useAuth();
  const { isCollapsed, toggle } = useSidebar();
  const { hasRole } = useAuth();
  const location = useLocation();

  const currentLabel =
    NAV_ITEMS.find((n) => n.path === location.pathname)?.label ?? "Dashboard";

  return (
    <div className="shell">
      {/* ── Sidebar ────────────────────────────────────────────────────── */}
      <aside className={`sidebar${isCollapsed ? " sidebar--collapsed" : ""}`}>
        {/* Toggle button */}
        <button
          className="sidebar__toggle"
          onClick={toggle}
          aria-label={isCollapsed ? "Expand sidebar" : "Collapse sidebar"}
          title={isCollapsed ? "Expand" : "Collapse"}
        >
          <IcoChevronLeft />
        </button>

        {/* Brand */}
        <div className="sidebar__brand">
          <span className="sidebar__logo" aria-hidden="true">◈</span>
          <span className="sidebar__brand-name">Nexus</span>
        </div>

        {/* Navigation */}
        <nav className="sidebar__nav" aria-label="Main navigation">
          <span className="nav-section-label">Main</span>

          {NAV_ITEMS.map((item) => {
            const visible = !item.requiredRole || hasRole(item.requiredRole);
            if (!visible) return null;

            return (
              <NavLink
                key={item.path}
                to={item.path}
                className={({ isActive }) =>
                  `nav-link${isActive ? " nav-link--active" : ""}`
                }
                title={isCollapsed ? item.label : undefined}
              >
                <span className="nav-link__icon" aria-hidden="true">
                  {item.icon}
                </span>
                <span className="nav-link__label">{item.label}</span>
                {item.requiredRole && (
                  <span className="nav-link__role">{item.requiredRole}+</span>
                )}
                {item.badge !== undefined && item.badge > 0 && (
                  <span className="nav-link__badge" aria-label={`${item.badge} notifications`}>
                    {item.badge}
                  </span>
                )}
              </NavLink>
            );
          })}
        </nav>

        {/* User footer */}
        <div className="sidebar__footer">
          <div className="sidebar__avatar" aria-hidden="true">
            {user?.avatarInitials}
          </div>
          <div className="sidebar__user-info">
            <div className="sidebar__user-name">{user?.name}</div>
            <div className="sidebar__user-role">{user?.role}</div>
          </div>
          <button
            className="sidebar__logout-btn"
            onClick={logout}
            title="Sign out"
            aria-label="Sign out"
          >
            <IcoLogout />
          </button>
        </div>
      </aside>

      {/* ── Main area ──────────────────────────────────────────────────── */}
      <div className={`main${isCollapsed ? " main--sidebar-collapsed" : ""}`}>
        {/* Topbar */}
        <header className="topbar">
          <div className="topbar__breadcrumb">
            <span>Dashboard</span>
            <span className="topbar__breadcrumb-sep">/</span>
            <span className="topbar__breadcrumb-current">{currentLabel}</span>
          </div>
          <div className="topbar__actions">
            {user && (
              <span className={`topbar__role-chip topbar__role-chip--${user.role}`}>
                {user.role}
              </span>
            )}
          </div>
        </header>

        {/* Page */}
        <main className="page-content">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

// ─── SVG Icons ────────────────────────────────────────────────────────────────

function IcoGrid() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/>
      <rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/>
    </svg>
  );
}
function IcoChart() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/>
      <line x1="6" y1="20" x2="6" y2="14"/>
    </svg>
  );
}
function IcoUsers() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
      <circle cx="9" cy="7" r="4"/>
      <path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/>
    </svg>
  );
}
function IcoCog() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="3"/>
      <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/>
    </svg>
  );
}
function IcoChevronLeft() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="15 18 9 12 15 6"/>
    </svg>
  );
}
function IcoLogout() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/>
      <polyline points="16 17 21 12 16 7"/>
      <line x1="21" y1="12" x2="9" y2="12"/>
    </svg>
  );
}
