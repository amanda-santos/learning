<script setup lang="ts">
// A callout box used inside lessons. `variant` maps to the styled note kinds.
// MDC usage: ::note{variant="tip"} ... :: (title as the first bold line).
const { variant = "default", title } = defineProps<{
  variant?: "default" | "tip" | "key" | "future";
  title?: string;
}>();

const classes = computed(() => ["note", variant !== "default" ? variant : ""]);
</script>

<template>
  <div :class="classes">
    <strong v-if="title">{{ title }}</strong>
    <slot />
  </div>
</template>
