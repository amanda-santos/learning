<template>
  <figure class="diagram">
    <svg
      viewBox="0 0 640 260"
      role="img"
      aria-label="Horizontal split shows one page divided into three stacked slices owned by teams A, B and C; vertical split shows separate pages, each owned entirely by one team."
    >
      <text x="150" y="24" text-anchor="middle" class="d-label-bold">Horizontal split</text>
      <text x="150" y="42" text-anchor="middle" class="d-label-sm">one view, many teams</text>
      <rect x="55" y="56" width="190" height="170" rx="8" class="d-box" />
      <rect x="67" y="68" width="166" height="44" rx="5" class="d-box-accent" />
      <text x="150" y="95" text-anchor="middle" class="d-label">Header — Team A</text>
      <rect x="67" y="118" width="166" height="48" rx="5" class="d-box-green" />
      <text x="150" y="147" text-anchor="middle" class="d-label">Catalog — Team B</text>
      <rect x="67" y="172" width="166" height="44" rx="5" class="d-box-purple" />
      <text x="150" y="199" text-anchor="middle" class="d-label">Reviews — Team C</text>

      <line x1="320" y1="40" x2="320" y2="230" class="d-line" stroke-dasharray="3 5" />

      <text x="490" y="24" text-anchor="middle" class="d-label-bold">Vertical split</text>
      <text x="490" y="42" text-anchor="middle" class="d-label-sm">
        one view = one team's domain
      </text>
      <rect x="390" y="70" width="90" height="140" rx="8" class="d-box-accent" />
      <text x="435" y="135" text-anchor="middle" class="d-label">Auth</text>
      <text x="435" y="152" text-anchor="middle" class="d-label-sm">Team A</text>
      <rect x="500" y="70" width="90" height="140" rx="8" class="d-box-green" />
      <text x="545" y="135" text-anchor="middle" class="d-label">Catalog</text>
      <text x="545" y="152" text-anchor="middle" class="d-label-sm">Team B</text>
    </svg>
    <figcaption>
      Figure 2-1 (redrawn). Horizontal: several micro-frontends share one page. Vertical: each page
      is one team's whole domain.
    </figcaption>
  </figure>
</template>
