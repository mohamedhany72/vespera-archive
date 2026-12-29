---
name: tanstack-neon-stack
description: Enforces architecture, security, and coding conventions for full-stack apps using TanStack Start, Neon PostgreSQL, Drizzle ORM, Zod, TanStack Form, Shadcn UI (Base UI), Intlayer, Better Auth, Tailwind CSS, and Axios.
---

# Full-Stack Architecture Skill (TanStack Start + Neon)

Follow these exact conventions across all routes, server functions, schemas, forms, and UI components. Do not introduce competing libraries (e.g., Prisma, React Hook Form, next-intl, or raw `fetch` where Axios is specified).

## 1. Core Framework: TanStack Start
- Use file-based routing under `src/routes/`.
- Keep server-only database and auth logic strictly inside `.server.ts` files or `createServerFn()` handlers.
- Use route `loader`s for SSR data fetching and `validateSearch` with **Zod** for URL search params (filters, pagination, sorting).
- Never trust client-sent prices, totals, or role flags—always recompute authoritative values on the server.

## 2. Database & ORM: Neon PostgreSQL + Drizzle ORM
- Connect using `@neondatabase/serverless` paired with `drizzle-orm/neon-http` (for standard serverless queries) or `drizzle-orm/neon-serverless` (when interactive transactions are required).
- Define all tables, enums, indexes, and relations in `src/db/schema.ts` and export typed `$inferSelect` / `$inferInsert` types.
- **Transactional Integrity:** Wrap stock decrements, slot bookings, and reservation overlap checks in Postgres transactions using atomic conditional updates (e.g., `WHERE stock_qty >= qty`) or database `UNIQUE` constraints.
- Never store large images, videos, or 3D models in Postgres—store CDN/R2 URLs only.

## 3. Validation: Zod
- Define shared Zod schemas in `src/lib/validators/` so both **TanStack Form** (client) and **TanStack Start `createServerFn`** (server) validate against the exact same source of truth.
- Always parse and sanitize user input on the server before touching Drizzle.

## 4. Forms: TanStack Form
- Build all forms (checkout, reservations, bookings, inquiries, auth) with `@tanstack/react-form`.
- Bind Zod schemas directly to form/field validators for real-time feedback and accessible error messages.
- Handle pending/submitting states cleanly on submit buttons to prevent duplicate submissions.

## 5. UI System: Shadcn UI (Base UI) + Tailwind CSS
- Use **Shadcn UI configured with Base UI** primitives (`@base-ui-components/react`)—do not mix in Radix UI primitives unless explicitly required.
- Style exclusively with **Tailwind CSS** utility classes and semantic CSS custom properties defined in `src/styles/app.css`.
- Keep all interactive drawers, modals, dialogs, and comboboxes keyboard-accessible with proper focus management and Escape dismissal.

## 6. Internationalization: Intlayer
- Use **Intlayer** (`intlayer` / `react-intlayer`) for all user-facing copy, labels, validation messages, and metadata.
- Co-locate `.content.ts` declaration files alongside features/components so translations stay type-safe and modular.
- Support seamless **LTR / RTL** switching (`dir="ltr"` / `dir="rtl"`) using Tailwind logical properties (`ms-*`, `me-*`, `ps-*`, `pe-*`, `start-*`, `end-*`) whenever Arabic or other RTL locales are active.

## 7. Authentication: Better Auth
- Configure **Better Auth** with the Drizzle adapter pointing to Neon PostgreSQL (`src/lib/auth.ts`).
- Protect private routes (client portals, order history, staff/admin/kitchen dashboards) in route `beforeLoad` hooks and re-verify sessions inside every protected `createServerFn()`.
- Never expose sensitive user or session fields to unauthenticated loaders.

## 8. Client-Side Requests: Axios
- Create a centralized Axios instance in `src/lib/api-client.ts` with `baseURL`, `withCredentials: true`, consistent timeout defaults, and response error interceptors.
- Use this Axios client for all client-side HTTP requests (API endpoints, webhooks, third-party services, or polling endpoints).
- Type all Axios responses explicitly with TypeScript interfaces/Zod-inferred types.

## 9. Recommended Project Structure
```text
src/
├── db/
│   ├── index.ts          # Neon + Drizzle client
│   └── schema.ts         # Tables, relations, constraints
├── lib/
│   ├── api-client.ts     # Configured Axios instance
│   ├── auth.ts           # Better Auth server config
│   ├── auth-client.ts    # Better Auth client hooks
│   └── validators/       # Shared Zod schemas
├── components/
│   └── ui/               # Shadcn UI (Base UI) components
├── routes/               # TanStack Start file-based routes
└── styles/
    └── app.css           # Tailwind CSS + design tokens
```