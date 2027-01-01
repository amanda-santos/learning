<template>
  <figure class="diagram">
    <svg
      viewBox="0 0 700 220"
      role="img"
      aria-label="Three stages. Stage one: a monolith, one artifact containing frontend, API and database, good for a minimum viable product. Stage two: microservices with a single-page-application frontend, the backend split into scoped services with their own databases. Stage three: micro-frontends plus microservices, the frontend also split into business slices so a team owns a domain end to end."
    >
      <text x="110" y="24" text-anchor="middle" class="d-label-bold">1 · Monolith</text>
      <text x="110" y="42" text-anchor="middle" class="d-label-sm">great for an MVP</text>
      <rect x="50" y="56" width="120" height="140" rx="8" class="d-box" />
      <rect x="62" y="68" width="96" height="36" rx="5" class="d-box-accent" />
      <text x="110" y="91" text-anchor="middle" class="d-label-sm">frontend</text>
      <rect x="62" y="110" width="96" height="36" rx="5" class="d-box-yellow" />
      <text x="110" y="133" text-anchor="middle" class="d-label-sm">API layer</text>
      <rect x="62" y="152" width="96" height="36" rx="5" class="d-box-green" />
      <text x="110" y="175" text-anchor="middle" class="d-label-sm">database</text>

      <text x="200" y="130" text-anchor="middle" class="d-label-accent">→</text>

      <text x="340" y="24" text-anchor="middle" class="d-label-bold">2 · Microservices + SPA</text>
      <text x="340" y="42" text-anchor="middle" class="d-label-sm">backend scales per team</text>
      <rect x="265" y="56" width="150" height="36" rx="5" class="d-box-accent" />
      <text x="340" y="79" text-anchor="middle" class="d-label-sm">SPA frontend (still one)</text>
      <rect x="265" y="104" width="44" height="40" rx="5" class="d-box-yellow" />
      <rect x="318" y="104" width="44" height="40" rx="5" class="d-box-yellow" />
      <rect x="371" y="104" width="44" height="40" rx="5" class="d-box-yellow" />
      <text x="340" y="160" text-anchor="middle" class="d-label-sm">services, own databases</text>
      <rect x="265" y="166" width="44" height="26" rx="4" class="d-box-green" />
      <rect x="318" y="166" width="44" height="26" rx="4" class="d-box-green" />
      <rect x="371" y="166" width="44" height="26" rx="4" class="d-box-green" />

      <text x="445" y="130" text-anchor="middle" class="d-label-accent">→</text>

      <text x="590" y="24" text-anchor="middle" class="d-label-bold">3 · + Micro-frontends</text>
      <text x="590" y="42" text-anchor="middle" class="d-label-sm">
        a team owns a domain end to end
      </text>
      <rect x="510" y="56" width="50" height="36" rx="5" class="d-box-accent" />
      <rect x="565" y="56" width="50" height="36" rx="5" class="d-box-accent" />
      <rect x="620" y="56" width="50" height="36" rx="5" class="d-box-accent" />
      <text x="590" y="108" text-anchor="middle" class="d-label-sm">UI split into slices</text>
      <rect x="510" y="114" width="50" height="30" rx="4" class="d-box-yellow" />
      <rect x="565" y="114" width="50" height="30" rx="4" class="d-box-yellow" />
      <rect x="620" y="114" width="50" height="30" rx="4" class="d-box-yellow" />
      <rect x="510" y="160" width="50" height="30" rx="4" class="d-box-green" />
      <rect x="565" y="160" width="50" height="30" rx="4" class="d-box-green" />
      <rect x="620" y="160" width="50" height="30" rx="4" class="d-box-green" />
    </svg>
    <figcaption>
      Figure 1-1 → 1-3 (redrawn). Each arrow is a response to growth, not a fashion.
    </figcaption>
  </figure>
</template>
