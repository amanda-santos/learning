import { pendingAttempts } from "~/utils/attempt-queue";

const STORE_PREFIX = "learning-quiz:";

export type LessonStatusState = "done" | "partial" | "todo";

export interface LessonQuizStatus {
  state: LessonStatusState;
  answered: number;
  total: number;
}

function readLocalAnsweredIds(): Set<string> {
  const ids = new Set<string>();
  if (!import.meta.client) return ids;
  try {
    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i);
      if (key && key.startsWith(STORE_PREFIX)) {
        ids.add(key.slice(STORE_PREFIX.length));
      }
    }
  } catch {
    // ignore unavailable storage
  }
  return ids;
}

/**
 * Loads the set of answered Question IDs for course menu completion indicators.
 * Signed-in: uses Postgres (via /api/progress) plus any locally queued offline
 * Attempts. Signed-out: falls back to localStorage keys saved by Quiz.vue.
 */
export function useLessonProgress() {
  const { loggedIn, user } = useUserSession();
  const answeredIds = ref(new Set<string>());
  const loaded = ref(false);
  let loadSeq = 0;

  async function refresh() {
    if (!import.meta.client) return;
    const seq = ++loadSeq;
    const learnerId = loggedIn.value ? user.value?.learnerId : undefined;

    if (!learnerId) {
      if (seq !== loadSeq) return;
      answeredIds.value = readLocalAnsweredIds();
      loaded.value = true;
      return;
    }

    const next = new Set<string>();

    try {
      const { answeredIds: remote } = await $fetch<{
        answeredIds: string[];
        latestAnswers?: Record<string, { chosen: string; isCorrect: boolean; answeredAt: string }>;
      }>("/api/progress");
      for (const id of remote) next.add(id);
    } catch {
      // Offline or transient error: fall back to local answers so already
      // answered lessons still show progress in this browser.
      for (const id of readLocalAnsweredIds()) next.add(id);
    }

    try {
      const queued = await pendingAttempts(learnerId);
      for (const attempt of queued) next.add(attempt.questionId);
    } catch {
      // ignore IndexedDB errors
    }

    if (seq !== loadSeq) return;
    answeredIds.value = next;
    loaded.value = true;
  }

  onMounted(() => {
    void refresh();
  });

  watch(
    () => [loggedIn.value, user.value?.learnerId],
    () => {
      if (import.meta.client) void refresh();
    },
  );

  function getStatus(quiz?: { id: string }[]): LessonQuizStatus {
    const total = quiz?.length ?? 0;
    if (total === 0) return { state: "todo", answered: 0, total: 0 };
    let answered = 0;
    for (const q of quiz!) {
      if (answeredIds.value.has(q.id)) answered++;
    }
    if (answered >= total) return { state: "done", answered, total };
    if (answered > 0) return { state: "partial", answered, total };
    return { state: "todo", answered, total };
  }

  return {
    answeredIds,
    loaded,
    getStatus,
    refresh,
  };
}
