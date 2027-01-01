<template>
  <figure class="diagram">
    <svg
      viewBox="0 0 660 290"
      role="img"
      aria-label="Three composition approaches along the path from origin to user. Client-side: the browser's application shell pulls micro-frontends from the CDN. Edge-side: the CDN assembles the page from the origin. Server-side: the origin server assembles the page, then the CDN caches it."
    >
      <text x="95" y="20" text-anchor="middle" class="d-label-bold">Origin</text>
      <text x="330" y="20" text-anchor="middle" class="d-label-bold">CDN / Edge</text>
      <text x="570" y="20" text-anchor="middle" class="d-label-bold">Client (browser)</text>
      <line x1="190" y1="30" x2="190" y2="278" class="d-line" stroke-dasharray="3 5" />
      <line x1="455" y1="30" x2="455" y2="278" class="d-line" stroke-dasharray="3 5" />

      <text x="20" y="52" class="d-label-accent">1 · Client-side</text>
      <rect x="40" y="60" width="110" height="36" rx="5" class="d-box" />
      <text x="95" y="82" text-anchor="middle" class="d-label-sm">MFEs (origin)</text>
      <rect x="270" y="60" width="110" height="36" rx="5" class="d-box-muted" />
      <text x="325" y="82" text-anchor="middle" class="d-label-sm">cached MFEs</text>
      <rect x="500" y="56" width="140" height="44" rx="6" class="d-box-accent" />
      <text x="570" y="74" text-anchor="middle" class="d-label-sm">app shell</text>
      <text x="570" y="90" text-anchor="middle" class="d-label-sm">assembles here</text>
      <line x1="150" y1="78" x2="268" y2="78" class="d-line" />
      <line x1="380" y1="78" x2="498" y2="78" class="d-line-accent" />

      <text x="20" y="138" class="d-label-accent">2 · Edge-side</text>
      <rect x="40" y="146" width="110" height="36" rx="5" class="d-box" />
      <text x="95" y="168" text-anchor="middle" class="d-label-sm">MFEs (origin)</text>
      <rect x="265" y="142" width="120" height="44" rx="6" class="d-box-accent" />
      <text x="325" y="160" text-anchor="middle" class="d-label-sm">ESI assembles</text>
      <text x="325" y="176" text-anchor="middle" class="d-label-sm">here</text>
      <rect x="500" y="146" width="140" height="36" rx="5" class="d-box-muted" />
      <text x="570" y="168" text-anchor="middle" class="d-label-sm">final page</text>
      <line x1="150" y1="164" x2="263" y2="164" class="d-line" />
      <line x1="385" y1="164" x2="498" y2="164" class="d-line" />

      <text x="20" y="224" class="d-label-accent">3 · Server-side</text>
      <rect x="40" y="232" width="120" height="44" rx="6" class="d-box-accent" />
      <text x="100" y="250" text-anchor="middle" class="d-label-sm">origin</text>
      <text x="100" y="266" text-anchor="middle" class="d-label-sm">assembles here</text>
      <rect x="270" y="236" width="110" height="36" rx="5" class="d-box-muted" />
      <text x="325" y="258" text-anchor="middle" class="d-label-sm">caches page</text>
      <rect x="500" y="236" width="140" height="36" rx="5" class="d-box-muted" />
      <text x="570" y="258" text-anchor="middle" class="d-label-sm">final page</text>
      <line x1="160" y1="254" x2="268" y2="254" class="d-line" />
      <line x1="380" y1="254" x2="498" y2="254" class="d-line" />
    </svg>
    <figcaption>
      Figure 2-4 (redrawn). The assembly point moves from the browser (client-side) to the edge
      (CDN) to the origin server.
    </figcaption>
  </figure>
</template>
