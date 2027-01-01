// GitHub OAuth callback. nuxt-auth-utils handles the redirect dance; on success
// we find-or-create the Learner row for this GitHub account and store a minimal
// session. Callback URL: /auth/github (matches the registered OAuth apps).
export default defineOAuthGitHubEventHandler({
  config: {
    emailRequired: false,
  },
  async onSuccess(event, { user }) {
    const db = useDb();

    // Find-or-create the Learner by GitHub id. Upsert on the unique github_id so
    // a repeat login reuses the same Learner row.
    const [learner] = await db
      .insert(schema.learners)
      .values({ githubId: user.id, handle: user.login })
      .onConflictDoUpdate({
        target: schema.learners.githubId,
        set: { handle: user.login },
      })
      .returning();

    if (!learner) {
      throw createError({ statusCode: 500, statusMessage: "Failed to resolve learner" });
    }

    await setUserSession(event, {
      user: {
        learnerId: learner.id,
        githubId: learner.githubId,
        handle: learner.handle,
      },
    });

    // Redirect home. A plain Response with a Location header avoids the h3
    // event-type friction between nuxt-auth-utils and the global helpers.
    return new Response(null, { status: 302, headers: { location: "/" } });
  },
  onError(event, error) {
    console.error("GitHub OAuth error:", error);
    return new Response(null, { status: 302, headers: { location: "/?auth=error" } });
  },
});
