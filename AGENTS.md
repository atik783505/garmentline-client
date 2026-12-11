# GarmentLine Client — Agent Guide
- SkillSwap structure exactly, TypeScript: only `src/app`, `src/components`, `src/lib` (+ `src/proxy.ts`). No route groups, no extra src folders.
- No better-auth, no `lib/auth.ts`/`auth-client.ts`. Backend JWT via `lib/core/server.ts` + `lib/core/session.ts`; login/logout in `lib/actions/auth.ts`, current user in `lib/api/auth.ts`.
- Reads in `lib/api/<resource>.ts`, writes in `lib/actions/<resource>.ts` (`'use server'`). Never fetch the backend directly from components.
- Thin server `page.tsx`; interactive client components beside the page or in `components/Dashboard/` if shared.
- Roles: owner, manager, supervisor, qc, hr, merchandiser — one `dashboard/<role>/` folder each, guard in its `layout.tsx` (owner/manager may view other areas).
- Backend base `NEXT_PUBLIC_BASE_URL` (default http://localhost:5000). If backend is unreachable, demo fallback data must stay clearly labelled "Demo data" and demo writes must not claim persistence.
- Tailwind 4 + HeroUI, CSS variables in `globals.css`, `@/*` import alias.
