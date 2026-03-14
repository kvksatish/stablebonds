# STABLE BONDS - Project Context

## Overview

Production-ready admin dashboard template cloned from `shadcn-admin` (v2.2.1). Built with **Vite + React 19 + TypeScript**, styled with **Tailwind CSS v4 + shadcn/ui**.

---

## Tech Stack

| Layer | Technology | Version |
|-------|-----------|---------|
| **Runtime** | React | 19.2.3 |
| **Bundler** | Vite | 7.3.0 |
| **Language** | TypeScript | 5.9.3 |
| **Routing** | TanStack Router | 1.141.2 |
| **Server State** | TanStack React Query | 5.90.12 |
| **Client State** | Zustand | 5.0.9 |
| **Tables** | TanStack Table | 8.21.3 |
| **Styling** | Tailwind CSS | 4.1.18 |
| **UI Library** | shadcn/ui (Radix primitives) | — |
| **Charts** | Recharts | 3.6.0 |
| **Forms** | React Hook Form | 7.68.0 |
| **Validation** | Zod | 4.2.0 |
| **Auth (optional)** | Clerk | 5.58.1 |
| **HTTP** | Axios | 1.13.2 |
| **Icons** | Lucide React | 0.561.0 |
| **Toasts** | Sonner | 2.0.7 |
| **Dates** | date-fns | 4.1.0 |

---

## Scripts

```bash
pnpm dev           # Vite dev server with HMR
pnpm build         # TypeScript check + Vite production bundle
pnpm lint          # ESLint
pnpm preview       # Preview production build
pnpm format        # Prettier auto-format
pnpm format:check  # Check formatting
pnpm knip          # Find unused files/exports
```

---

## Directory Structure

```
/
├── public/images/              # Favicons, OG image
├── src/
│   ├── assets/                 # Brand icons (GitHub, Facebook)
│   ├── components/
│   │   ├── ui/                 # 30+ shadcn/ui primitives
│   │   ├── layout/             # Sidebar, header, nav, team-switcher
│   │   ├── data-table/         # Reusable table components (pagination, filters, bulk actions)
│   │   ├── command-menu.tsx    # ⌘K command palette
│   │   ├── config-drawer.tsx   # Theme/layout config drawer
│   │   ├── theme-switch.tsx    # Dark/light toggle
│   │   ├── profile-dropdown.tsx
│   │   ├── password-input.tsx
│   │   ├── search.tsx
│   │   └── navigation-progress.tsx
│   ├── config/
│   │   └── fonts.ts            # Font options: inter, manrope, system
│   ├── context/
│   │   ├── theme-provider.tsx  # Dark/light/system theme
│   │   ├── font-provider.tsx   # Font family switching
│   │   ├── direction-provider.tsx  # LTR/RTL
│   │   ├── layout-provider.tsx # Sidebar variant/collapsible
│   │   └── search-provider.tsx
│   ├── features/
│   │   ├── auth/               # Sign-in, sign-up, forgot-password, OTP
│   │   ├── dashboard/          # KPI cards, bar chart, recent sales, analytics
│   │   ├── tasks/              # Advanced data table with CRUD, filters, bulk ops, CSV import
│   │   ├── users/              # User directory
│   │   ├── chats/              # Messaging UI
│   │   ├── apps/               # App integrations list
│   │   ├── settings/           # Profile, account, appearance, display, notifications
│   │   └── errors/             # Error pages (general, not-found)
│   ├── hooks/
│   │   ├── use-mobile.tsx      # Mobile breakpoint detection
│   │   ├── use-dialog-state.tsx
│   │   └── use-table-url-state.ts  # URL-synced table state
│   ├── lib/
│   │   ├── utils.ts            # cn(), sleep(), pagination helpers
│   │   ├── cookies.ts          # Cookie get/set/remove
│   │   └── handle-server-error.ts
│   ├── routes/                 # TanStack file-based routing
│   │   ├── __root.tsx          # Root with error boundaries
│   │   ├── _authenticated/     # Protected layout (sidebar + header)
│   │   ├── (auth)/             # Public auth pages
│   │   ├── (errors)/           # 401, 403, 404, 500, 503
│   │   └── clerk/              # Optional Clerk auth routes
│   ├── stores/
│   │   └── auth-store.ts       # Zustand: user, accessToken, cookie persistence
│   ├── styles/
│   │   ├── index.css           # Tailwind base + custom utilities
│   │   └── theme.css           # OKLCh color variables (light + dark)
│   └── main.tsx                # Entry: QueryClient, RouterProvider, devtools
├── index.html                  # HTML entry (Google Fonts: Manrope, Inter)
├── vite.config.ts              # TanStack Router plugin, React SWC, Tailwind, @ alias
├── components.json             # shadcn/ui config (New York style, zinc base)
├── tsconfig.app.json           # ES2020, strict, react-jsx
├── eslint.config.js            # TS + React Hooks + React Refresh + TanStack Query
├── .prettierrc                 # No semi, single quotes, import sorting, Tailwind plugin
└── knip.config.ts              # Unused file detection config
```

---

## Route Map

```
/                              → Dashboard (KPI cards, charts, recent sales)
/tasks                         → Task management (data table, CRUD, filters)
/users                         → User directory
/apps                          → App integrations
/chats                         → Chat/messaging
/settings                      → Profile settings
/settings/account              → Account/security
/settings/appearance           → Theme, font, direction
/settings/display              → Display preferences
/settings/notifications        → Notification preferences
/sign-in                       → Email + password login
/sign-in-2                     → 2-column login variant
/sign-up                       → Registration
/forgot-password               → Password reset
/otp                           → OTP verification
/401, /403, /404, /500, /503   → Error pages
/clerk/*                       → Optional Clerk-managed auth
```

---

## Authentication

**Default:** Zustand store + cookie-based token persistence (7-day max-age).

```typescript
interface AuthUser {
  accountNo: string
  email: string
  role: string[]
  exp: number
}
```

**Optional Clerk:** Set `VITE_CLERK_PUBLISHABLE_KEY` in `.env` to enable Clerk routes under `/clerk/`.

---

## Styling System

- **Tailwind CSS v4** with CSS-first configuration
- **OKLCh color system** (perceptually uniform) in `src/styles/theme.css`
- **Light + Dark** themes with system preference detection
- **RTL support** via direction provider
- **Custom utilities:** `container`, `no-scrollbar`, `faded-bottom`
- **Fonts:** Inter (default), Manrope, System — switchable in settings

---

## State Management

| Concern | Solution |
|---------|----------|
| Auth state | Zustand store with cookie persistence |
| Server data | TanStack React Query (10s stale, 3 retries, no retry on 401/403) |
| Table state | URL search params via `use-table-url-state` |
| Theme/Layout | React Context (theme, font, direction, layout, search) |

---

## Key Components

- **Sidebar:** Collapsible app sidebar with team switcher, nav groups, user profile
- **Data Table:** Full-featured table (sort, filter, paginate, select, bulk actions, CSV import)
- **Command Menu:** ⌘K palette for quick navigation
- **Config Drawer:** Runtime theme/font/direction/layout customization
- **Charts:** Recharts bar charts + analytics views

---

## Brand Assets (in root)

| File | Description |
|------|-------------|
| `globe.png` | Wireframe globe illustration |
| `globe and title.png` | Globe + "STABLE BONDS" text side by side |
| `STABLE BONDS.png` | Text logo |
| `superimposed.png` | Text overlaid on globe |

---

## Environment Variables

```
VITE_CLERK_PUBLISHABLE_KEY=   # Optional: enables Clerk auth
```

---

## Dev Tools (development only)

- TanStack React Query Devtools (bottom-left)
- TanStack Router Devtools (bottom-right)
