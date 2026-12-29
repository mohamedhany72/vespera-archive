# Vespera Archive

An outerwear shop in English and Arabic, with light and dark themes. It is a demo: no payment is taken and no email is sent. TanStack Start, Drizzle on Postgres, Better Auth, Intlayer, Tailwind, GSAP and Lenis.

## Run it locally

`.env.local` needs `DATABASE_URL`, `BETTER_AUTH_URL` and `BETTER_AUTH_SECRET`. For the local database, use `postgresql://postgres:postgres@localhost:5439/vespera`.

```bash
npm install
npm run db:dev        # local Postgres, data in .pgdata; leave it running
npm run db:migrate
npm run db:seed       # 15 garments, stock, size guide, one sample order
npm run dev           # http://localhost:3000
```

The sample order is `VA-20417`, with mobile `0100 000 0000`.

`npm run db:seed -- --reset` puts stock back and **deletes all orders**.

## Production

```bash
npm run build
npm start
```

For Neon, set `DATABASE_URL` to the Neon URL; the Neon driver is picked from the host. The seed script refuses a remote database unless you add `--remote`.

Values in `.env.local` and `.env` win over variables already set in the shell (`scripts/env.mjs`).

## Where things are

| Path                                | What                                                |
| ----------------------------------- | --------------------------------------------------- |
| `src/routes/{-$locale}/`            | Pages. English has no prefix, Arabic is under `/ar` |
| `src/content/`                      | All copy, English and Arabic                        |
| `src/db/`                           | Schema and seed; migrations are in `drizzle/`       |
| `src/server/`, `src/lib/functions/` | Queries and the server functions that call them     |
| `src/motion/`                       | GSAP and Lenis, loaded after the page is idle       |
| `src/styles.css`                    | Colour, type and spacing tokens for both themes     |

`node scripts/build-photos.mjs <folder>` rebuilds `public/photos` and `src/lib/photos.gen.ts` from source images.

## Checks

```bash
npm run typecheck
npm run lint
```
