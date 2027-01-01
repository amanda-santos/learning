<template>
  <figure class="diagram">
    <svg
      viewBox="0 0 720 440"
      role="img"
      aria-label="Mind map of Chapter 1. Center: Micro-Frontend Principles. Four branches. Growth path: monolith for MVP, microservices, micro-frontends, move on real pressure. Definition: independently deployed UI slice, owns a business domain, composed at runtime. Seven principles: domains, automation, hidden details, decentralization, independent deployment, isolated failures, observable; tell is a small API surface. Not a silver bullet: challenges are shared state, routing, performance, UX consistency; fits iterative, large team, multi-tenant, legacy replacement; aim for least worst trade-offs."
    >
      <rect x="270" y="196" width="180" height="48" rx="10" class="d-box-accent" />
      <text x="360" y="216" text-anchor="middle" class="d-label-bold">Chapter 1</text>
      <text x="360" y="234" text-anchor="middle" class="d-label-bold">Principles</text>

      <line x1="300" y1="200" x2="150" y2="70" class="d-line-accent" />
      <line x1="420" y1="200" x2="575" y2="70" class="d-line-accent" />
      <line x1="300" y1="240" x2="150" y2="370" class="d-line-accent" />
      <line x1="420" y1="240" x2="575" y2="370" class="d-line-accent" />

      <rect x="40" y="40" width="220" height="104" rx="8" class="d-box-green" />
      <text x="56" y="60" class="d-label-bold">Growth path</text>
      <text x="56" y="80" class="d-label-sm">monolith (best for MVP)</text>
      <text x="56" y="98" class="d-label-sm">→ microservices</text>
      <text x="56" y="116" class="d-label-sm">→ micro-frontends</text>
      <text x="56" y="134" class="d-label-sm">move only on real pressure</text>

      <rect x="470" y="40" width="220" height="104" rx="8" class="d-box-yellow" />
      <text x="486" y="60" class="d-label-bold">Definition</text>
      <text x="486" y="80" class="d-label-sm">independently deployed</text>
      <text x="486" y="98" class="d-label-sm">UI slice = a business domain</text>
      <text x="486" y="116" class="d-label-sm">composed at runtime</text>
      <text x="486" y="134" class="d-label-sm">tell: small API surface</text>

      <rect x="40" y="296" width="220" height="118" rx="8" class="d-box" />
      <text x="56" y="316" class="d-label-bold">Seven principles</text>
      <text x="56" y="336" class="d-label-sm">domains · automation</text>
      <text x="56" y="354" class="d-label-sm">hidden details · decentralize</text>
      <text x="56" y="372" class="d-label-sm">independent deploy</text>
      <text x="56" y="390" class="d-label-sm">isolated failure * · observe *</text>
      <text x="56" y="408" class="d-label-sm">* newly key on frontend</text>

      <rect x="470" y="296" width="220" height="118" rx="8" class="d-box-purple" />
      <text x="486" y="316" class="d-label-bold">Not a silver bullet</text>
      <text x="486" y="336" class="d-label-sm">state · routing · perf · UX</text>
      <text x="486" y="354" class="d-label-sm">fits: iterative, large team,</text>
      <text x="486" y="372" class="d-label-sm">multi-tenant, legacy swap</text>
      <text x="486" y="390" class="d-label-sm">aim: least worst</text>
      <text x="486" y="408" class="d-label-sm">combination of trade-offs</text>
    </svg>
    <figcaption>
      One center, four branches. If you can redraw this from memory, you own Chapter 1.
    </figcaption>
  </figure>
</template>
