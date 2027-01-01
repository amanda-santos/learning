<template>
  <figure class="diagram">
    <svg
      viewBox="0 0 660 230"
      role="img"
      aria-label="A component exposes many props and is small and reusable; a micro-frontend exposes a tiny API — a product ID and a session token — and is coarse-grained and independent."
    >
      <text x="155" y="24" text-anchor="middle" class="d-label-bold">Component</text>
      <text x="155" y="42" text-anchor="middle" class="d-label-sm">
        small · reusable · many props
      </text>
      <rect x="110" y="100" width="100" height="60" rx="6" class="d-box" />
      <text x="160" y="135" text-anchor="middle" class="d-label">Button</text>
      <line x1="95" y1="72" x2="112" y2="104" class="d-line" />
      <line x1="95" y1="100" x2="108" y2="120" class="d-line" />
      <line x1="95" y1="128" x2="108" y2="132" class="d-line" />
      <line x1="95" y1="156" x2="108" y2="146" class="d-line" />
      <line x1="95" y1="184" x2="112" y2="156" class="d-line" />
      <text x="90" y="76" text-anchor="end" class="d-label-sm">onClick</text>
      <text x="90" y="104" text-anchor="end" class="d-label-sm">variant</text>
      <text x="90" y="132" text-anchor="end" class="d-label-sm">size</text>
      <text x="90" y="160" text-anchor="end" class="d-label-sm">icon</text>
      <text x="90" y="188" text-anchor="end" class="d-label-sm">disabled…</text>
      <text x="155" y="200" text-anchor="middle" class="d-label-accent">
        big API surface → coupling
      </text>

      <line x1="315" y1="20" x2="315" y2="210" class="d-line" stroke-dasharray="3 5" />

      <text x="505" y="24" text-anchor="middle" class="d-label-bold">Micro-frontend</text>
      <text x="505" y="42" text-anchor="middle" class="d-label-sm">
        coarse · context-aware · tiny API
      </text>
      <rect x="470" y="90" width="140" height="80" rx="8" class="d-box-green" />
      <text x="540" y="125" text-anchor="middle" class="d-label">Catalog</text>
      <text x="540" y="145" text-anchor="middle" class="d-label-sm">owns its domain</text>
      <line x1="418" y1="110" x2="468" y2="115" class="d-line-accent" />
      <line x1="418" y1="150" x2="468" y2="145" class="d-line-accent" />
      <text x="414" y="106" text-anchor="end" class="d-label-sm">productId</text>
      <text x="414" y="160" text-anchor="end" class="d-label-sm">sessionToken</text>
      <text x="540" y="200" text-anchor="middle" class="d-label-accent">
        needs almost nothing → independent
      </text>
    </svg>
    <figcaption>
      The boundary test in one picture: if your "micro-frontend" needs a big props API, it is really
      a component.
    </figcaption>
  </figure>
</template>
