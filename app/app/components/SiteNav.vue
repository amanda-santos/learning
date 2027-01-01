<script setup lang="ts">
// Sticky top nav: "All courses" → home, then the current course name → its index.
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
      <NuxtLink class="site-nav-link" to="/">All courses</NuxtLink>
      <template v-if="course">
        <span class="site-nav-sep">›</span>
        <NuxtLink class="site-nav-link" :to="`/${course}`">{{ courseTitle }}</NuxtLink>
      </template>

      <span class="site-nav-auth">
        <template v-if="loggedIn">
          <span class="site-nav-user">{{ user?.handle }}</span>
          <button type="button" class="site-nav-auth-btn" @click="logout">Sign out</button>
        </template>
        <a v-else class="site-nav-auth-btn" href="/auth/github">Sign in with GitHub</a>
      </span>
    </div>
  </header>
</template>

<style scoped>
.site-nav-auth {
  margin-left: auto;
  display: inline-flex;
  align-items: center;
  gap: 0.6rem;
}
.site-nav-user {
  color: var(--muted);
}
.site-nav-auth-btn {
  font: inherit;
  font-size: 0.82rem;
  cursor: pointer;
  padding: 0.25rem 0.7rem;
  border: 1px solid var(--rule);
  border-radius: 999px;
  background: var(--card-bg);
  color: var(--ink);
  text-decoration: none;
}
.site-nav-auth-btn:hover {
  border-color: var(--accent);
  color: var(--accent);
}
</style>
