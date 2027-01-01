<script setup lang="ts">
const route = useRoute();

const { data: page } = await useAsyncData(`page-${route.path}`, () => {
  return queryCollection("lessons").path(route.path).first();
});

if (!page.value) {
  throw createError({ statusCode: 404, statusMessage: "Page not found", fatal: true });
}

useHead(() => ({ title: page.value?.title }));
</script>

<template>
  <div v-if="page">
    <SiteNav :course="page.course" :course-title="page.courseTitle" />
    <ThemeToggle />

    <p class="kicker">{{ page.kicker }}</p>
    <h1>{{ page.title }}</h1>

    <ContentRenderer :value="page" />

    <Quiz v-if="page.quiz?.length" :items="page.quiz" />

    <LessonNav :prev="page.prev" :next="page.next" :menu="`/${page.course}`" />
  </div>
</template>
