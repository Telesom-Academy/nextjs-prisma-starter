# Next.js + Prisma + Better Auth starter

The starting point for **week 15** and the default stack for **Project 3** and the **capstone**. Everything a full-stack app needs is wired up: email and password sign-up and sign-in, a protected dashboard, and an example feature (notes) that saves to PostgreSQL with server actions.

| Part | Tool |
| --- | --- |
| Framework | [Next.js](https://nextjs.org/docs) (App Router) |
| Language | TypeScript |
| Styling | [Tailwind CSS](https://tailwindcss.com/docs) |
| Database | PostgreSQL with [Prisma](https://www.prisma.io/docs) |
| Auth | [Better Auth](https://www.better-auth.com/docs) |
| Validation | [Zod](https://zod.dev/) |

## Set it up

1. Click **Use this template** on GitHub (or fork), then clone your copy.
2. Install and configure:

```bash
npm install
cp .env.example .env
```

3. Create a database and put its URL in `.env` as `DATABASE_URL`. Locally: `createdb myapp`. Or create a free Postgres on [Railway](https://railway.com/) or [Neon](https://neon.com/).
4. Set `BETTER_AUTH_SECRET` in `.env` to a long random string (see the comment in `.env.example`).
5. Create the tables and start the app:

```bash
npm run db:deploy
npm run dev
```

Open http://localhost:3000, sign up, and add a note.

## Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Dev server with hot reload |
| `npm run build` | Production build (also type-checks) |
| `npm run start` | Runs the production build |
| `npm run typecheck` | TypeScript check only |
| `npm run db:migrate` | After you change `prisma/schema.prisma`: creates a migration and applies it |
| `npm run db:deploy` | Applies existing migrations (first setup, CI and production) |
| `npm run db:studio` | Opens Prisma Studio to browse your data |

## How it fits together

```
prisma/
├── schema.prisma            # your models (Note) + Better Auth's (User, Session, Account, Verification)
└── migrations/              # SQL migrations, committed to git
src/
├── proxy.ts                 # sends visitors without a session cookie from /dashboard to /sign-in
├── lib/
│   ├── prisma.ts            # the shared Prisma client
│   ├── auth.ts              # Better Auth config (server)
│   ├── auth-client.ts       # Better Auth client (use in client components)
│   └── session.ts           # getSession() and requireUser() for server code
├── app/
│   ├── api/auth/[...all]/   # Better Auth's endpoints
│   ├── sign-in/, sign-up/   # auth pages
│   ├── dashboard/
│   │   ├── page.tsx         # server component: reads notes straight from the database
│   │   ├── actions.ts       # server actions: create and delete notes, with Zod and ownership checks
│   │   └── NoteForm.tsx     # client component using useActionState
│   └── layout.tsx           # header and nav
└── components/              # AuthForm, NavAuth, SignOutButton
```

**Server vs client components.** Files are server components unless they start with `"use client"`. Server components can read the database and the session directly. Client components handle clicks, typing and state.

**Protecting pages and actions.** Call `requireUser()` at the top of every page or server action that needs a signed-in user. `proxy.ts` is only a quick first check; `requireUser()` is the real one. In every action, also check the user owns the data they're changing (see `deleteNote`).

## Making it yours

1. Add your models to `prisma/schema.prisma`, then `npm run db:migrate -- --name what_you_changed`.
2. Copy the `dashboard/` pattern for each feature: a server component page, an `actions.ts`, and client components for forms.
3. Need roles? `User` already has a `role` field (`"user"` by default). Change a user to `"admin"` in Prisma Studio, and check `user.role` in your pages and actions.
4. Delete the notes example when you no longer need it.

## Deploy

1. Create a PostgreSQL database on Railway (or Neon) and copy its connection URL.
2. Import the repo on [Vercel](https://vercel.com/). Add the three variables from `.env.example`, with `BETTER_AUTH_URL` set to your Vercel URL.
3. Set the build command to `npm run db:deploy && npm run build`, so migrations run on every deploy.

## Resources

- [Next.js Learn](https://nextjs.org/learn)
- [Better Auth: Next.js integration](https://www.better-auth.com/docs/integrations/next)
- [Prisma: Next.js guide](https://www.prisma.io/docs/guides/nextjs)
- [React: useActionState](https://react.dev/reference/react/useActionState)
