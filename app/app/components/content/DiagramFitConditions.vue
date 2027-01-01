<template>
  <figure class="diagram">
    <svg
      viewBox="0 0 680 210"
      role="img"
      aria-label="Four fit conditions shown as green boxes: iterative long-term maintenance, large development team, multi-tenant applications, replacing a legacy project iteratively. A separate muted box warns: otherwise a monolith or SPA may be the better call."
    >
      <text x="340" y="24" text-anchor="middle" class="d-label-bold">
        Micro-frontends are a sensible option when…
      </text>

      <rect x="30" y="46" width="300" height="50" rx="8" class="d-box-green" />
      <text x="46" y="68" class="d-label">Iterative, long-term maintenance</text>
      <text x="46" y="86" class="d-label-sm">platforms meant to live for years</text>

      <rect x="350" y="46" width="300" height="50" rx="8" class="d-box-green" />
      <text x="366" y="68" class="d-label">A large development team</text>
      <text x="366" y="86" class="d-label-sm">many people / distributed teams</text>

      <rect x="30" y="108" width="300" height="50" rx="8" class="d-box-green" />
      <text x="46" y="130" class="d-label">Multi-tenant applications</text>
      <text x="46" y="148" class="d-label-sm">many tenants, varied needs</text>

      <rect x="350" y="108" width="300" height="50" rx="8" class="d-box-green" />
      <text x="366" y="130" class="d-label">Replacing a legacy project</text>
      <text x="366" y="148" class="d-label-sm">iteratively, not big-bang</text>

      <rect x="30" y="170" width="620" height="30" rx="6" class="d-box-muted" />
      <text x="340" y="190" text-anchor="middle" class="d-label-accent">
        otherwise → a monolith or SPA is likely the better, cheaper call
      </text>
    </svg>
    <figcaption>
      Four green lights. Micro-frontends are one more option on the menu, not the default.
    </figcaption>
  </figure>
</template>
