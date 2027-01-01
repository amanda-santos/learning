<script setup lang="ts">
// An image figure inside a lesson. `src` is a path under /public (e.g.
// /images/gcp-ace/foo.png); `alt` is required; `caption` is optional.
// MDC usage: ::lesson-image{src="/images/gcp-ace/foo.png" alt="..." caption="..."}
const { src, alt, caption } = defineProps<{
  src: string;
  alt: string;
  caption?: string;
}>();
</script>

<template>
  <figure>
    <img :src="src" :alt="alt" />
    <figcaption v-if="caption">{{ caption }}</figcaption>
  </figure>
</template>
