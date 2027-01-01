<template>
  <figure class="diagram">
    <svg
      viewBox="0 0 660 230"
      role="img"
      aria-label="An event bus sits between three micro-frontends. One micro-frontend emits an event to the bus; the bus delivers it to the others, which react. The micro-frontends never reference each other directly."
    >
      <text x="330" y="22" text-anchor="middle" class="d-label-bold">Event bus (recommended)</text>

      <rect x="210" y="96" width="240" height="40" rx="8" class="d-box-accent" />
      <text x="330" y="121" text-anchor="middle" class="d-label">event bus</text>

      <rect x="40" y="60" width="130" height="40" rx="6" class="d-box-green" />
      <text x="105" y="85" text-anchor="middle" class="d-label-sm">Sign-in MFE</text>
      <line x1="170" y1="86" x2="208" y2="104" class="d-line-accent" />
      <text x="235" y="80" text-anchor="middle" class="d-label-sm">emit</text>

      <rect x="490" y="55" width="130" height="40" rx="6" class="d-box" />
      <text x="555" y="80" text-anchor="middle" class="d-label-sm">Header MFE</text>
      <line x1="450" y1="108" x2="490" y2="80" class="d-line" />
      <rect x="490" y="140" width="130" height="40" rx="6" class="d-box" />
      <text x="555" y="165" text-anchor="middle" class="d-label-sm">Catalog MFE</text>
      <line x1="450" y1="126" x2="490" y2="156" class="d-line" />
      <text x="520" y="120" text-anchor="middle" class="d-label-sm">listen &amp; react</text>

      <text x="330" y="165" text-anchor="middle" class="d-label-sm">
        no slice references another directly
      </text>
    </svg>
    <figcaption>
      A container (or the application shell) creates one event bus and injects it into every
      micro-frontend.
    </figcaption>
  </figure>
</template>
