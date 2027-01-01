<script setup lang="ts">
// One glossary entry: a bold term, a body (slot), and an optional source tag
// naming the lesson the term comes from.
// MDC usage: ::glossary-term{term="Micro-frontend" tag="Defining"} body... ::
const { term, tag } = defineProps<{
  term: string;
  tag?: string;
}>();
</script>

<template>
  <div class="glossary-term">
    <dt>{{ term }}</dt>
    <dd>
      <slot />
      <span v-if="tag" class="tag">{{ tag }}</span>
    </dd>
  </div>
</template>

<style scoped>
.glossary-term {
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
  margin: 0 0 1.1rem;
}
.glossary-term dt {
  font-weight: 700;
  margin-bottom: 0.2rem;
}
.glossary-term dd {
  margin: 0;
  color: var(--ink);
  font-size: 0.95rem;
}
.glossary-term .tag {
  display: inline-block;
  margin-left: 0.4rem;
  font-size: 0.72rem;
  color: var(--muted);
}
</style>
