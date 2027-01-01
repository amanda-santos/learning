<script setup lang="ts">
// One card inside <Cards>. `n` is the small badge (a number or a short glyph),
// `title` is the heading; the slot holds the body prose.
// MDC usage: ::card{n="1" title="Monolith"} body... ::
const { n, title } = defineProps<{
  n?: string | number;
  title: string;
}>();
</script>

<template>
  <div class="card">
    <span v-if="n !== undefined" class="n">{{ n }}</span>
    <h4>{{ title }}</h4>
    <slot />
  </div>
</template>
