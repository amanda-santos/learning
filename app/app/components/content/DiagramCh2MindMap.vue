<template>
  <figure class="diagram">
    <svg
      viewBox="0 0 720 440"
      role="img"
      aria-label="Mind map of Chapter 2. Center: Decision Framework. Four branches: Define (horizontal or vertical split; DDD subdomains core, supporting, generic; bounded context; boundary test = small API surface). Compose (client side, edge side, server side). Route (client, edge, server; tied to composition). Communicate (notify via event bus or custom events; share via web storage or query strings; never a global store)."
    >
      <rect x="270" y="196" width="180" height="48" rx="10" class="d-box-accent" />
      <text x="360" y="216" text-anchor="middle" class="d-label-bold">Decision</text>
      <text x="360" y="234" text-anchor="middle" class="d-label-bold">Framework</text>

      <line x1="300" y1="200" x2="150" y2="70" class="d-line-accent" />
      <line x1="420" y1="200" x2="575" y2="70" class="d-line-accent" />
      <line x1="300" y1="240" x2="150" y2="370" class="d-line-accent" />
      <line x1="420" y1="240" x2="575" y2="370" class="d-line-accent" />

      <rect x="40" y="46" width="220" height="118" rx="8" class="d-box-green" />
      <text x="56" y="66" class="d-label-bold">1 · Define</text>
      <text x="56" y="86" class="d-label-sm">horizontal vs. vertical split</text>
      <text x="56" y="104" class="d-label-sm">DDD subdomains:</text>
      <text x="66" y="120" class="d-label-sm">core · supporting · generic</text>
      <text x="56" y="138" class="d-label-sm">bounded context + contract</text>
      <text x="56" y="156" class="d-label-sm">test = small API surface</text>

      <rect x="470" y="46" width="220" height="84" rx="8" class="d-box-yellow" />
      <text x="486" y="66" class="d-label-bold">2 · Compose</text>
      <text x="486" y="86" class="d-label-sm">client side (app shell)</text>
      <text x="486" y="104" class="d-label-sm">edge side (CDN / ESI)</text>
      <text x="486" y="122" class="d-label-sm">server side (origin)</text>

      <rect x="470" y="310" width="220" height="84" rx="8" class="d-box-purple" />
      <text x="486" y="330" class="d-label-bold">3 · Route</text>
      <text x="486" y="350" class="d-label-sm">client · edge · server</text>
      <text x="486" y="368" class="d-label-sm">tied to composition</text>
      <text x="486" y="386" class="d-label-sm">can be combined</text>

      <rect x="40" y="300" width="220" height="104" rx="8" class="d-box" />
      <text x="56" y="320" class="d-label-bold">4 · Communicate</text>
      <text x="56" y="340" class="d-label-sm">notify: event bus (1st),</text>
      <text x="66" y="356" class="d-label-sm">or custom events</text>
      <text x="56" y="374" class="d-label-sm">share: web storage, query</text>
      <text x="56" y="392" class="d-label-sm">never a global store</text>
    </svg>
    <figcaption>
      One center, four branches. If you can redraw this from memory, you own Chapter 2.
    </figcaption>
  </figure>
</template>
