# 1. Nuxt app wrapping existing lessons as content

Date: 2025-01-01
Status: Accepted

## Context

The app is 28 static HTML lessons (19 GCP, 9 micro-frontends) with hand-drawn inline SVG
diagrams, shared CSS, and two vanilla-JS widgets (`quiz.js`, `theme.js`). Progress is
stored in `localStorage`, so it does not survive a device change. We want cross-device
progress sync, spaced-repetition review of wrong answers, and a maintainable Vue/TS stack.

A full rewrite of every lesson into Vue components would be weeks of work, risks regressing
hand-tuned prose and diagrams, and teaches the learner nothing.

## Decision

Build a fresh Nuxt + Vue + TypeScript app in this same repo. Keep the existing lessons as
**authored content** rendered through Nuxt Content, not as rewritten components. Rebuild
only the *interactive* parts — quiz engine, theme, navigation, progress/sync, review — as
typed Vue components.

Lessons become Markdown using MDC custom components for repeating blocks (`::note`,
`::cards`, `::source`, `::quiz`). Each SVG diagram becomes a small standalone Vue component
the Markdown embeds.

## Consequences

- The 28 lessons migrate as content, preserving their prose and diagrams.
- Diagrams become type-checked, theme-aware Vue components (a gain over inline SVG blobs).
- We take on a build step and an SSR runtime where there was none; deployment moves from
  GitHub Pages (static) to Vercel (Nitro).
- The old `quiz.js`/`theme.js` widgets are retired once their Vue equivalents ship.
