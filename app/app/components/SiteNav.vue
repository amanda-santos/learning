<script setup lang="ts">
// Sticky top nav: "All courses" → home, then the current course name → its
// index, then the session + theme controls aligned to the right.
const { course, courseTitle } = defineProps<{
  course?: string;
  courseTitle?: string;
}>();

const { loggedIn, user, clear } = useUserSession();

async function logout() {
  await $fetch("/auth/logout", { method: "POST" });
  await clear();
  await navigateTo("/");
}
</script>

<template>
  <header class="site-nav">
    <div class="site-nav-inner">
      <nav class="site-nav-crumbs">
        <NuxtLink class="site-nav-link" to="/">All courses</NuxtLink>
        <template v-if="course">
          <span class="site-nav-sep">›</span>
          <NuxtLink class="site-nav-link" :to="`/${course}`">{{ courseTitle }}</NuxtLink>
        </template>
      </nav>

      <div class="site-nav-actions">
        <template v-if="loggedIn">
          <NuxtLink class="site-nav-link" to="/review">Review</NuxtLink>
          <span class="site-nav-user">{{ user?.handle }}</span>
          <button type="button" class="site-nav-btn" @click="logout">Sign out</button>
        </template>
        <a v-else class="site-nav-btn" href="/auth/github">Sign in</a>
        <ThemeToggle />
      </div>
    </div>
  </header>
</template>
