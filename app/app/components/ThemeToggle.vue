<script setup lang="ts">
// Light/dark toggle. Mirrors the legacy theme.js: respects the OS preference on
// first visit, remembers the choice in localStorage, and sets data-theme on
// <html> so the stylesheet variables switch.
const KEY = "learning-theme";
const theme = ref<"light" | "dark">("light");

function systemPref(): "light" | "dark" {
  return import.meta.client && window.matchMedia?.("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light";
}

function apply(next: "light" | "dark") {
  theme.value = next;
  if (import.meta.client) document.documentElement.setAttribute("data-theme", next);
}

onMounted(() => {
  const saved = localStorage.getItem(KEY) as "light" | "dark" | null;
  apply(saved ?? systemPref());

  window.matchMedia?.("(prefers-color-scheme: dark)").addEventListener("change", (e) => {
    if (!localStorage.getItem(KEY)) apply(e.matches ? "dark" : "light");
  });
});

function toggle() {
  const next = theme.value === "dark" ? "light" : "dark";
  localStorage.setItem(KEY, next);
  apply(next);
}
</script>

<template>
  <button
    type="button"
    class="theme-toggle"
    :aria-label="`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`"
    @click="toggle"
  >
    <span class="icon">{{ theme === "dark" ? "☀️" : "🌙" }}</span>
    <span class="label">{{ theme === "dark" ? "Light" : "Dark" }}</span>
  </button>
</template>
