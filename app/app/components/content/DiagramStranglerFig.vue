<template>
  <figure class="diagram">
    <svg
      viewBox="0 0 660 230"
      role="img"
      aria-label="Strangler fig migration in three stages. Start: a shell routes everything to the monolith. Middle: the catalog route goes to a new micro-frontend while the rest still hits the monolith. End: all routes go to micro-frontends and the monolith is removed."
    >
      <text x="110" y="24" text-anchor="middle" class="d-label-bold">Start</text>
      <rect x="60" y="40" width="100" height="30" rx="5" class="d-box-accent" />
      <text x="110" y="60" text-anchor="middle" class="d-label-sm">shell</text>
      <line x1="110" y1="70" x2="110" y2="92" class="d-line" />
      <rect x="55" y="92" width="110" height="46" rx="6" class="d-box" />
      <text x="110" y="112" text-anchor="middle" class="d-label-sm">monolith</text>
      <text x="110" y="128" text-anchor="middle" class="d-label-sm">(everything)</text>

      <text x="210" y="82" text-anchor="middle" class="d-label-sm">→</text>

      <text x="330" y="24" text-anchor="middle" class="d-label-bold">Migrating</text>
      <rect x="280" y="40" width="100" height="30" rx="5" class="d-box-accent" />
      <text x="330" y="60" text-anchor="middle" class="d-label-sm">shell</text>
      <line x1="300" y1="70" x2="300" y2="92" class="d-line" />
      <line x1="360" y1="70" x2="360" y2="92" class="d-line" />
      <rect x="250" y="92" width="100" height="40" rx="6" class="d-box-green" />
      <text x="300" y="109" text-anchor="middle" class="d-label-sm">catalog MFE</text>
      <text x="300" y="124" text-anchor="middle" class="d-label-sm">(new) ✓</text>
      <rect x="360" y="92" width="100" height="40" rx="6" class="d-box" />
      <text x="410" y="109" text-anchor="middle" class="d-label-sm">monolith</text>
      <text x="410" y="124" text-anchor="middle" class="d-label-sm">rest</text>

      <text x="495" y="82" text-anchor="middle" class="d-label-sm">→</text>

      <text x="580" y="24" text-anchor="middle" class="d-label-bold">Done</text>
      <rect x="530" y="40" width="100" height="30" rx="5" class="d-box-accent" />
      <text x="580" y="60" text-anchor="middle" class="d-label-sm">shell</text>
      <line x1="580" y1="70" x2="580" y2="92" class="d-line" />
      <rect x="525" y="92" width="110" height="46" rx="6" class="d-box-green" />
      <text x="580" y="112" text-anchor="middle" class="d-label-sm">micro-frontends</text>
      <text x="580" y="128" text-anchor="middle" class="d-label-sm">(monolith gone)</text>
    </svg>
    <figcaption>
      Named after strangler fig trees (Martin Fowler): the new system grows around the old one until
      the old one is gone. The book returns to this in Chapter 11 (Migrating).
    </figcaption>
  </figure>
</template>
