# Learning

A personal, interactive study workspace. Each course is a set of short lessons with diagrams
and self-check quizzes. Sign in to sync your progress across devices and have questions you
miss resurfaced on a spaced-repetition schedule. Answers submitted while signed out are
stored only in local storage and are not synced when you sign in.

**Live site:** https://amanda-learns.vercel.app

## Courses

- **Building Micro-Frontends** — study notes for *Building Micro-Frontends* by Luca Mezzalira,
  2nd ed. (O'Reilly, 2025): architecture, splits, composition, routing, communication.
- **Google Associate Cloud Engineer** — certification prep: compute, networking, storage, IAM,
  gcloud.

## How it works

The app is a Nuxt + Vue + TypeScript project in [`app/`](app), built with
[Vite+](https://viteplus.dev). Lessons are authored as Markdown + MDC through Nuxt Content;
quiz answers sync to a Neon Postgres database (GitHub sign-in), with a local-first IndexedDB
queue so answering works offline. The **Review** page resurfaces due questions across courses.

See [`docs/design.md`](docs/design.md) and the ADRs in [`docs/adr/`](docs/adr) for the
architecture and decisions, and [`GLOSSARY.md`](GLOSSARY.md) for the project's vocabulary.

## Running locally

```sh
cd app
pnpm install          # postinstall runs `nuxt prepare`
pnpm run dev          # Nuxt dev server on http://localhost:3000
pnpm run check        # vp check: lint + format + type-check
pnpm run typecheck    # nuxt typecheck (vue-tsc)
pnpm run test         # vitest
pnpm run ci           # all of the above, as CI runs it
```

Local runs need `app/.env` with `DATABASE_URL`, `NUXT_OAUTH_GITHUB_CLIENT_ID`,
`NUXT_OAUTH_GITHUB_CLIENT_SECRET`, and `NUXT_APP_SECRET` (see `docs/adr/0003` and `0005`).
After configuring `app/.env`, run `pnpm run db:migrate` from `app/` so a fresh database has
the required tables (including `learners`) before GitHub sign-in.
