<script setup lang="ts">
useHead({ title: "Google Associate Cloud Engineer · Course" });

const { data: lessons } = await useAsyncData("gcp-lessons", () => {
  return queryCollection("lessons").where("course", "=", "gcp-ace").order("order", "ASC").all();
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
    <SiteNav course="gcp-ace" course-title="Google Associate Cloud Engineer" />

    <p class="crumbs">
      <NuxtLink to="/">← All courses</NuxtLink>
    </p>
    <p class="kicker">Course</p>
    <h1>Google Associate Cloud Engineer</h1>
    <p>
      Certification prep — compute, networking, storage, IAM, and the gcloud CLI. Each lesson is
      short and ends with a progress-saving quiz.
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
        <NuxtLink to="/gcp-ace/glossary">
          <span class="num">—</span>
          <span class="title">Glossary</span>
        </NuxtLink>
      </li>
    </ul>
  </div>
</template>
