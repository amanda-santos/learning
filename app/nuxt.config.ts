// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  modules: ["@nuxt/content", "nuxt-auth-utils"],
  devtools: { enabled: true },
  compatibilityDate: "2024-04-03",
  css: ["~/assets/css/lesson.css", "~/assets/css/diagram.css"],
  runtimeConfig: {
    // Server-only. Maps the DATABASE_URL env var into runtime config.
    databaseUrl: process.env.DATABASE_URL ?? "",
    // nuxt-auth-utils reads NUXT_OAUTH_GITHUB_CLIENT_ID / _SECRET and
    // NUXT_SESSION_PASSWORD from the environment automatically.
  },
});
