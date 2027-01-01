// Shape of the authenticated session for nuxt-auth-utils.
declare module "#auth-utils" {
  interface User {
    learnerId: string;
    githubId: number;
    handle: string;
  }
}

export {};
