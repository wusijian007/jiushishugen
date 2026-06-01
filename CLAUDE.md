# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

Single-page React 19 + TypeScript app rendered with Vite + Tailwind v4. It is an **iPhone-frame UI simulator** for a fictional ticketing/sports app ("莓塔票务"). The whole app draws an iPhone bezel + dynamic island + status bar at `393×852` and renders all screens inside that frame — there is no real native shell. Originally scaffolded from Google AI Studio (`@google/genai` is a dependency but not exercised by the current UI code).

## Commands

```sh
npm install
npm run dev      # vite dev server, port 3000, host 0.0.0.0
npm run build    # vite build -> dist/
npm run preview  # serve the built bundle
npm run lint     # tsc --noEmit (this is the only type-check/lint)
```

There are no tests configured. `npm run clean` uses POSIX `rm -rf`; on Windows use `Remove-Item -Recurse -Force dist, server.js` instead.

`.env.local` must define `GEMINI_API_KEY` (and optionally `APP_URL`) — see `.env.example`. AI Studio injects these at runtime in production. Setting `DISABLE_HMR=true` turns off HMR and file watching (used when an agent is editing files to prevent reload flicker — see [vite.config.ts](vite.config.ts)).

## Architecture

### Navigation model (important — don't replace it casually)

[src/App.tsx](src/App.tsx) is the single root component and owns essentially all global state. It implements a **hand-rolled iOS-style nav stack** for the Home tab using `AnimatePresence` from `motion/react` (the rebranded framer-motion v12 — import from `motion/react`, not `framer-motion`):

- `activeTab: 'home' | 'member' | 'wallet' | 'profile'` — bottom tab bar. Member / Wallet / Profile tabs are rendered inline inside `App.tsx` itself (each is a large block of JSX), **not** as separate component files.
- `navHistory: { name: 'feed' | 'details' | 'booking' | 'paid', event?, bookingDetails? }[]` — stack used only by the Home tab. `App.tsx` passes a synthetic `nav={{ push, pop, reset }}` prop to each screen; child screens never own routing state. To add a screen, extend the `name` union, add an `AnimatePresence` entry with the same `initial: { x: '100%' }` / `exit: { x: '100%' }` slide pattern, and `push` it from the previous screen's `nav.push`.
- The `@ionic/react` dependency is listed in `package.json` but the runtime navigation is the custom stack above — comments reference legacy `IonNav`; treat those as outdated.

### Status bar coupling

The faux iOS status bar lives in `App.tsx` and is themed via `statusBarTheme: { bg, isDark }`. The effect at [src/App.tsx:94](src/App.tsx:94) sets the theme for the inline tabs (member / wallet / profile / feed) and for overlays (scanner, member coupon modal). **For pushed screens (`details`, `booking`, `paid`), `App.tsx` deliberately does NOT set the theme** — those views receive `setStatusBarTheme` as a prop and own their own color so transitions don't flash. If you add a new pushed screen, mirror that pattern.

### State ownership

All mutable app state — `events`, `myTickets`, `loyaltyPoints`, overlays (`showScanner`, `showNotificationDrawer`, `showMemberCouponModal`), search/category filters, and the toast queue — lives in `App.tsx` and is passed down by prop. Child views are presentational and call setters/`showToast` upward. There is no context, store, or router. Initial data comes from `mockEvents` / `mockBanners` in [src/data.ts](src/data.ts); types are in [src/types.ts](src/types.ts) (`TicketEvent`, `BannerPromo`, `MyTicket`).

### Styling

Tailwind v4 via `@tailwindcss/vite` (no `tailwind.config.js` — theme tokens are declared in `@theme { … }` inside [src/index.css](src/index.css)). Fonts: Plus Jakarta Sans (sans) + JetBrains Mono (mono), loaded from Google Fonts in `index.css`. Hand-written keyframes (e.g. `confetti-burst`) and the `.glass-effect` helper also live there. Icons come from `lucide-react`; raster/svg assets in [src/resources/](src/resources/) are imported as ES modules (types declared in [src/declarations.d.ts](src/declarations.d.ts)).

The `@` path alias resolves to the repo root (see [vite.config.ts](vite.config.ts) and [tsconfig.json](tsconfig.json)) — note it points to `.` (project root), not `./src`.

### UI conventions

- All screen content is rendered inside the `393×852` iPhone frame in `App.tsx`; new screens should assume that viewport and account for the fixed bottom tab bar (`pb-22`) and top status bar / dynamic island (`pt-16`/`pt-17`).
- User-facing copy and toasts are written in Simplified Chinese — preserve that voice when editing strings.
