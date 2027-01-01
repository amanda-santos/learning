<template>
  <figure class="diagram">
    <svg
      viewBox="0 0 700 300"
      role="img"
      aria-label="Seven principles arranged around a center labelled micro-frontends: modeled around business domains, culture of automation, hidden implementation details, decentralization, independent deployment, isolated failures, and highly observable."
    >
      <rect x="280" y="128" width="140" height="46" rx="10" class="d-box-accent" />
      <text x="350" y="148" text-anchor="middle" class="d-label-bold">Micro-</text>
      <text x="350" y="166" text-anchor="middle" class="d-label-bold">frontends</text>

      <rect x="20" y="20" width="190" height="36" rx="6" class="d-box-green" />
      <text x="36" y="43" class="d-label-sm">1 · Modeled around domains</text>
      <rect x="20" y="70" width="190" height="36" rx="6" class="d-box" />
      <text x="36" y="93" class="d-label-sm">2 · Culture of automation</text>
      <rect x="20" y="120" width="190" height="36" rx="6" class="d-box" />
      <text x="36" y="143" class="d-label-sm">3 · Hidden implementation</text>
      <rect x="20" y="170" width="190" height="36" rx="6" class="d-box" />
      <text x="36" y="193" class="d-label-sm">4 · Decentralization</text>

      <rect x="490" y="45" width="190" height="36" rx="6" class="d-box" />
      <text x="506" y="68" class="d-label-sm">5 · Independent deployment</text>
      <rect x="490" y="120" width="190" height="36" rx="6" class="d-box-yellow" />
      <text x="506" y="143" class="d-label-sm">6 · Isolated failures</text>
      <rect x="490" y="195" width="190" height="36" rx="6" class="d-box-purple" />
      <text x="506" y="218" class="d-label-sm">7 · Highly observable</text>

      <line x1="280" y1="145" x2="212" y2="40" class="d-line" />
      <line x1="280" y1="148" x2="212" y2="88" class="d-line" />
      <line x1="280" y1="151" x2="212" y2="138" class="d-line" />
      <line x1="280" y1="155" x2="212" y2="188" class="d-line" />
      <line x1="420" y1="148" x2="488" y2="63" class="d-line" />
      <line x1="420" y1="151" x2="488" y2="138" class="d-line" />
      <line x1="420" y1="155" x2="488" y2="213" class="d-line" />
    </svg>
    <figcaption>
      Figure 1-4 (redrawn). The same seven principles that make microservices work, pointed at the
      UI.
    </figcaption>
  </figure>
</template>
