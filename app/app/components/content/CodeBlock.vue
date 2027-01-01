<template>
  <pre class="code-block"><slot /></pre>
</template>

<style scoped>
.code-block {
  font-family: ui-monospace, Menlo, Consolas, monospace;
  font-size: 0.85rem;
  background: var(--card-bg);
  border: 1px solid var(--rule);
  border-radius: 8px;
  padding: 0.9rem 1.1rem;
  overflow-x: auto;
}
</style>
