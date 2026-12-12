# GarmentLine Client

Next.js App Router + TypeScript client for GarmentLine (garment factory line-wise production, efficiency, QC defects, attendance, downtime and shipment-risk tracking).

## Run
```bash
npm install
cp .env.example .env.local   # NEXT_PUBLIC_BASE_URL=http://localhost:5000
npm run dev                  # http://localhost:3000
npm run build
```

## Structure (SkillSwap structure, TypeScript)
- `src/app` — routes only (no route groups): home, `auth/signin`, `dashboard/<role>/...` for owner, manager, supervisor, qc, hr, merchandiser, each with a role-guard `layout.tsx`
- `src/components` — Navbar, Footer, home sections, `Dashboard/` (sidebar, shared overview, lists, entry forms, risk list), Bangla/English `LanguageProvider`
- `src/lib` — `types.ts`, `demo-data.ts`, `core/server.ts` + `core/session.ts`, `api/<resource>.ts` reads, `actions/<resource>.ts` `'use server'` writes
- `src/proxy.ts` — protects `/dashboard/:path*`
- No better-auth. Auth is backend JWT: `POST /api/auth/login {email,password} -> {token,user}`, token + user stored in httpOnly cookies, sent as `Authorization: Bearer`.

## API contract used
`POST /api/auth/login`, `GET /api/dashboard`, `GET/POST /api/buyers|orders|styles|lines|workers|production|attendance|defects|downtime`, `GET /api/risk`, `POST /api/risk/explain {orderId}`, `GET /api/reports`. Backend base: `NEXT_PUBLIC_BASE_URL` (default `http://localhost:5000`).

## Demo fallback (honest note)
If the backend is unreachable, `lib/api/*` returns rich seeded demo data (6 lines with efficiency, hourly target/actual, defect Pareto, at-risk orders) and the UI labels it **"Demo data"**. Writes in demo mode show a toast and are **not persisted**. Demo logins (password `demo1234`): `owner|manager|supervisor|qc|hr|merchandiser@demo.garmentline`.

## Styling
Tailwind CSS 4 + HeroUI (`@heroui/react`, `@heroui/styles` imported in `globals.css`) with CSS-variable design tokens in `src/app/globals.css` (approved GarmentLine design: teal `#0F766E`, dark-teal `#0F2A26` sidebar, amber At Risk, red Critical, Inter + Hind Siliguri). Dark sidebar dashboard shell with top bar, mobile bottom nav, KPI cards, CSS charts (no chart library), big-stepper supervisor/QC entry, split-screen sign-in with demo role chips, Bangla/English toggle. Toasts via react-hot-toast.

Live demo: https://garmentline-client.vercel.app (API: https://garmentline-server.vercel.app/api/health, demo-memory seed)
