# Learning app (Nuxt + Vite+)

The v2 rewrite of the learning workspace: a Nuxt + Vue 3 + TypeScript app with Nuxt
Content for lessons, cross-device progress sync, and spaced-repetition review. See the
repo-root [`docs/design.md`](../docs/design.md) and [`docs/adr/`](../docs/adr) for the
architecture and decisions.

## Toolchain

[Vite+](https://viteplus.dev) (`vp`) owns lint, format, type-check, and tests; Nuxt owns
dev and build. Package manager is pnpm.

```sh
pnpm install        # installs deps; postinstall runs `nuxt prepare`
pnpm run dev        # Nuxt dev server
pnpm run build      # Nuxt production build (Nitro)
pnpm run check      # vp check: Oxlint + Oxfmt + tsgo type-check
pnpm run typecheck  # nuxt typecheck (vue-tsc): type-checks .vue SFCs
pnpm run test       # vp test run (Vitest)
pnpm run ci         # check + typecheck + test (what CI runs)
```

`vp check` does not type-check Vue single-file components, so `nuxt typecheck` runs
alongside it (see ADR 0005).

## Deploying to Vercel

The app lives in this `app/` subdirectory; the repo root still hosts the legacy static
site until cutover. When creating the Vercel project, set **Root Directory** to `app`
(a Vercel project setting). Vercel then reads `app/vercel.json` (framework preset
`nuxtjs`, plus build and install commands) from that root.
