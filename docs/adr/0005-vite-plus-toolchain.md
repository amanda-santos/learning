# 5. Vite+ as the unified toolchain

Date: 2025-01-01
Status: Accepted

## Context

The new app needs lint, format, type-check, and test tooling. Nuxt ships its own
Vite-based dev/build via Nitro. We want one consistent command flow and fast CI.

## Decision

Adopt Vite+ (the `vp` CLI, per viteplus.dev): Vite, Rolldown, Vitest, tsdown, Oxlint,
Oxfmt, and Vite Task behind one tool. Let Vite+ own `check` (lint + format + types) and
`test`, and drive Nuxt's dev/build through `vp run` (Nuxt keeps its Nitro build). Use
pnpm as the package manager.

## Consequences

- One command surface (`vp check`, `vp test`, `vp run dev/build`) for the whole stack.
- Fast lint/format/type-check (Oxlint/Oxfmt/tsgo) keeps CI quick.
- `vp check`'s type-check does not cover Vue single-file components, so CI also runs
  `nuxt typecheck` (vue-tsc) to catch type errors in `.vue` files.
- Nuxt's SSR/Nitro build stays Nuxt's; `vp build` does not replace it.
- We follow the Vite+ migrate flow to adopt `vp` on the scaffolded Nuxt app, keeping the
  prerequisites (Vite 7+, Vitest 4+) it requires.
- CI uses Vite+'s `setup-vp` GitHub Action.
