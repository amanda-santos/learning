<template>
  <figure class="diagram">
    <svg
      viewBox="0 0 640 220"
      role="img"
      aria-label="Three subdomain types shown as boxes: a core subdomain (Catalog, invest the most), a supporting subdomain (Voting system), and a generic subdomain (Sign-in and payments, often off-the-shelf)."
    >
      <text x="320" y="24" text-anchor="middle" class="d-label-bold">
        One domain, three kinds of subdomain
      </text>

      <rect x="30" y="50" width="180" height="130" rx="8" class="d-box-green" />
      <text x="120" y="78" text-anchor="middle" class="d-label-bold">CORE</text>
      <text x="120" y="104" text-anchor="middle" class="d-label">Catalog</text>
      <text x="120" y="134" text-anchor="middle" class="d-label-sm">the reason it exists</text>
      <text x="120" y="152" text-anchor="middle" class="d-label-sm">invest the most:</text>
      <text x="120" y="168" text-anchor="middle" class="d-label-sm">senior devs, quality</text>

      <rect x="230" y="50" width="180" height="130" rx="8" class="d-box-yellow" />
      <text x="320" y="78" text-anchor="middle" class="d-label-bold">SUPPORTING</text>
      <text x="320" y="104" text-anchor="middle" class="d-label">Voting system</text>
      <text x="320" y="134" text-anchor="middle" class="d-label-sm">related to core,</text>
      <text x="320" y="152" text-anchor="middle" class="d-label-sm">but not a</text>
      <text x="320" y="168" text-anchor="middle" class="d-label-sm">differentiator</text>

      <rect x="430" y="50" width="180" height="130" rx="8" class="d-box-muted" />
      <text x="520" y="78" text-anchor="middle" class="d-label-bold">GENERIC</text>
      <text x="520" y="104" text-anchor="middle" class="d-label">Sign-in · Payments</text>
      <text x="520" y="134" text-anchor="middle" class="d-label-sm">needed, not special</text>
      <text x="520" y="152" text-anchor="middle" class="d-label-sm">often off-the-shelf</text>
      <text x="520" y="168" text-anchor="middle" class="d-label-sm">(buy, don't build)</text>
    </svg>
    <figcaption>
      Categorize each subdomain so you can invest differently: build the core, buy the generic.
    </figcaption>
  </figure>
</template>
