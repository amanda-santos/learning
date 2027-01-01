<script setup lang="ts">
const route = useRoute();
const course = route.params.course as string;

const { data: page } = await useAsyncData(`glossary-${course}`, () =>
  queryCollection("reference").path(`/reference/${course}-glossary`).first(),
);

if (!page.value) {
  throw createError({ statusCode: 404, statusMessage: "Glossary not found", fatal: true });
}

useHead(() => ({ title: `${page.value?.courseTitle} · Glossary` }));
</script>

<template>
  <div v-if="page">
    <SiteNav :course="course" :course-title="page.courseTitle" />

    <p class="crumbs">
      <NuxtLink :to="`/${course}`">← Course menu</NuxtLink>
    </p>
    <p class="kicker">{{ page.kicker }}</p>
    <h1>{{ page.title }}</h1>

    <dl class="glossary">
      <ContentRenderer :value="page" />
    </dl>
  </div>
</template>
