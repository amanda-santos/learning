<script setup lang="ts">
useHead({ title: "Learning · Amanda's courses" });
</script>

<template>
  <div>
    <SiteNav />

    <p class="kicker">Interactive study</p>
    <h1>Learning</h1>
    <p>
      A personal, interactive study workspace. Each course is a set of short lessons with diagrams
      and self-check quizzes that <strong>save your progress</strong> as you go. Pick a course to
      begin.
    </p>

    <div class="course-grid">
      <NuxtLink class="course-card" to="/micro-frontends">
        <h3>Building Micro-Frontends</h3>
        <p>
          Luca Mezzalira, 2nd ed. (O'Reilly, 2025) — architecture, splits, composition, routing,
          communication.
        </p>
        <span class="meta">Start course →</span>
      </NuxtLink>
      <NuxtLink class="course-card" to="/gcp-ace">
        <h3>Google Associate Cloud Engineer</h3>
        <p>Certification prep — compute, networking, storage, IAM, and the gcloud CLI.</p>
        <span class="meta">Start course →</span>
      </NuxtLink>
    </div>
  </div>
</template>
