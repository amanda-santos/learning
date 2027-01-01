<script setup lang="ts">
// Sticky top nav: "All courses" → home, then the current course name → its index.
const { course, courseTitle } = defineProps<{
  course?: string;
  courseTitle?: string;
}>();
</script>

<template>
  <header class="site-nav">
    <div class="site-nav-inner">
      <NuxtLink class="site-nav-link" to="/">All courses</NuxtLink>
      <template v-if="course">
        <span class="site-nav-sep">›</span>
        <NuxtLink class="site-nav-link" :to="`/${course}`">{{ courseTitle }}</NuxtLink>
      </template>
    </div>
  </header>
</template>
