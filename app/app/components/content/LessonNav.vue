<script setup lang="ts">
// Previous / next links at the foot of a lesson. Paths come from frontmatter.
const {
  prev,
  next,
  prevLabel,
  nextLabel,
  menu = "/micro-frontends",
} = defineProps<{
  prev?: string;
  next?: string;
  prevLabel?: string;
  nextLabel?: string;
  menu?: string;
}>();
</script>

<template>
  <nav class="lesson-nav">
    <NuxtLink v-if="prev" :to="prev">← {{ prevLabel ?? "Previous" }}</NuxtLink>
    <NuxtLink :to="menu">Course menu</NuxtLink>
    <NuxtLink v-if="next" :to="next">{{ nextLabel ?? "Next" }} →</NuxtLink>
  </nav>
</template>
