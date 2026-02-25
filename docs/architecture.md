# Recommended Next.js Project Structure and Backend Patterns

This project uses the Next.js `app/` router. Below are recommended folders and patterns to organize frontend and backend code.

Top-level structure (examples present in this repo):

- `app/` — UI routes, layouts, server components and API routes (app router). Keep route UI here.
  - `app/api/*/route.ts` — App-router API routes. Keep them thin and call server utilities in `lib/server`.
- `components/` — Shared React components (client and server components). Use `"use client"` at the top of files for client components.
- `lib/` — Shared libraries and helpers.
  - `lib/server/` — Server-only utilities: DB access, external API calls, auth checks. Import these from `app/api` or server components only.
  - `lib/client/` — Client helpers: hooks, browser-only utilities.
- `services/` (optional) — Business logic that composes `lib` utilities and is usable from both server and client (export server-safe and client-safe entry points).
- `scripts/` — Dev or build scripts.

Patterns and best practices
- Keep API route handlers minimal; delegate logic to `lib/server/*` functions (see `app/api/todos/route.ts`).
- Avoid importing server-only modules (DB drivers, secrets) into client code or components that will be bundled for the browser.
- For data fetching in UI:
  - Use server components where possible to fetch data on the server (async components), and use client components + TanStack Query for client-side interactions and caching.
  - When using TanStack Query in Next.js app router, wrap your app with a `QueryProvider` (client) at the top-level and use `useQuery` in client components.
- For authentication and middleware, prefer Next.js Middleware or server functions in `lib/server/auth.ts`.
- For databases, colocate DB client setup under `lib/server/db` (or `server/db`) and export helper functions.

Example flow (this repo):
1. `app/page.tsx` renders UI and may import client components.
2. A client component calls `useQuery` and hits `app/api/todos/route.ts`.
3. `route.ts` calls `lib/server/todos.ts` which does the external DB/API call.

This keeps concerns separated and makes server code testable and auditable.
