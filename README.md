# Dashboard Tabs

Production-grade React dashboard with a tab-driven navigation system.

## Tech Stack

| Layer        | Tool                          |
|--------------|-------------------------------|
| UI           | React 19                      |
| Language     | TypeScript 5                  |
| Bundler      | Webpack 5                     |
| Transpiler   | SWC (via `swc-loader`)        |
| Charts       | Recharts                      |
| Styling      | Plain CSS with design tokens  |

## Project Structure

```
src/
├── components/
│   ├── Tab/                  # Core tab primitives
│   │   ├── Tabs.tsx          # Sliding-indicator tab bar
│   │   ├── TabPanel.tsx      # Accessible tab panel
│   │   ├── Tab.types.ts      # Shared types
│   │   └── Tab.css
│   ├── Dashboard/            # Layout + views
│   │   ├── Dashboard.tsx     # Shell (sidebar + topbar)
│   │   ├── Views.tsx         # Overview / Analytics / Users / Settings
│   │   ├── Dashboard.css
│   │   └── Views.css
│   └── widgets/
│       ├── StatCard.tsx      # Metric card widget
│       └── StatCard.css
├── hooks/
│   └── useTab.ts             # Tab state hook
├── styles/
│   └── global.css            # Design tokens + reset
└── index.tsx                 # Entry point
```

## Getting Started

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # Production build → dist/
npm run lint     # ESLint
npm run type-check  # TypeScript
```

## Tab System

The tab mechanism is a self-contained set of primitives:

```tsx
import { Tabs, TabPanel, useTab } from "@/components/Tab";
import type { TabItem } from "@/components/Tab";

const TABS: TabItem[] = [
  { id: "home",     label: "Home",     icon: <HomeIcon /> },
  { id: "settings", label: "Settings", icon: <CogIcon />,  badge: 2 },
  { id: "archived", label: "Archived", icon: <BoxIcon />,  disabled: true },
];

function MyPage() {
  const { activeTab, setActiveTab } = useTab({ defaultTab: "home" });

  return (
    <>
      <Tabs tabs={TABS} activeTab={activeTab} onChange={setActiveTab} />

      <TabPanel id="home"     activeTab={activeTab}><HomeView /></TabPanel>
      <TabPanel id="settings" activeTab={activeTab}><SettingsView /></TabPanel>
    </>
  );
}
```

### Features
- Smooth sliding indicator (ResizeObserver-aware)
- Full keyboard navigation (← → arrow keys)
- ARIA roles: `tablist`, `tab`, `tabpanel`
- Badge support
- Disabled state
- CSS custom properties for easy theming
