<script setup lang="ts">
useHead({ title: "Building Micro-Frontends · Course" });

const { data: lessons } = await useAsyncData("mfe-lessons", () => {
  return queryCollection("lessons")
    .where("course", "=", "micro-frontends")
    .order("order", "ASC")
    .all();
});

// Group lessons by chapter for the section headings.
const grouped = computed(() => {
  const groups: { chapter: string; items: typeof lessons.value }[] = [];
  for (const lesson of lessons.value ?? []) {
    let group = groups.find((g) => g.chapter === lesson.chapter);
    if (!group) {
      group = { chapter: lesson.chapter, items: [] };
      groups.push(group);
    }
    group.items!.push(lesson);
  }
  return groups;
});
</script>

<template>
  <div>
    <SiteNav course="micro-frontends" course-title="Building Micro-Frontends" />

    <p class="crumbs">
      <NuxtLink to="/">← All courses</NuxtLink>
    </p>
    <p class="kicker">Course</p>
    <h1>Building Micro-Frontends</h1>
    <p>
      Based on <em>Building Micro-Frontends</em> by Luca Mezzalira, 2nd ed. (O'Reilly, 2025). Each
      lesson is short, tied to the book, and ends with a progress-saving quiz.
    </p>

    <ul class="lesson-list">
      <template v-for="group in grouped" :key="group.chapter">
        <li class="section-head">{{ group.chapter }}</li>
        <li v-for="lesson in group.items" :key="lesson.path">
          <NuxtLink :to="lesson.path">
            <span class="num">—</span>
            <span class="title">{{ lesson.title }}</span>
          </NuxtLink>
        </li>
      </template>
      <li class="section-head">Reference</li>
      <li>
        <NuxtLink to="/micro-frontends/glossary">
          <span class="num">—</span>
          <span class="title">Glossary</span>
        </NuxtLink>
      </li>
    </ul>
  </div>
</template>
