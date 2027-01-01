<script setup lang="ts">
// Interactive self-check quiz. Reads its questions from the lesson frontmatter
// (passed in as `items`), each carrying a stable Question ID. Options are
// shuffled so position carries no clue; feedback is immediate. Answers persist
// to localStorage keyed by Question ID — the same key the DB sync layer will
// use later, so progress migrates cleanly.

interface QuizQuestion {
  id: string;
  q: string;
  a: string[];
  correct: number;
}

const { items = [] } = defineProps<{ items?: QuizQuestion[] }>();

const { loggedIn, user } = useUserSession();

const STORE_PREFIX = "learning-quiz:";

interface SavedAnswer {
  chosen: string;
  correct: boolean;
  at: number;
}

function storageKey(id: string) {
  return STORE_PREFIX + id;
}

function loadSaved(id: string): SavedAnswer | null {
  if (!import.meta.client) return null;
  try {
    const raw = localStorage.getItem(storageKey(id));
    return raw ? (JSON.parse(raw) as SavedAnswer) : null;
  } catch {
    return null;
  }
}

function saveAnswer(id: string, value: SavedAnswer) {
  if (!import.meta.client) return;
  try {
    localStorage.setItem(storageKey(id), JSON.stringify(value));
  } catch {
    // ignore quota / unavailable storage
  }
}

// Stable per-question shuffle of the option order, computed once on mount so it
// does not reshuffle on every reactive update.
function shuffle<T>(arr: T[]): T[] {
  const out = arr.slice();
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [out[i], out[j]] = [out[j]!, out[i]!];
  }
  return out;
}

interface QuestionState {
  id: string;
  prompt: string;
  options: string[];
  correctText: string;
  chosen: string | null;
}

const questions = ref<QuestionState[]>([]);
// Question ids whose answer is being durably enqueued (blocks a second click).
const pending = ref(new Set<string>());
// Bumped on Reset, so an in-flight acceptSignedIn continuation can tell its
// work is stale and skip restoring a cleared selection.
const resetGen = ref(0);

onMounted(() => {
  questions.value = items.map((item) => {
    const saved = loadSaved(item.id);
    return {
      id: item.id,
      prompt: item.q,
      options: shuffle(item.a),
      correctText: item.a[item.correct]!,
      chosen: saved?.chosen ?? null,
    };
  });

  // Replay any Attempts that were queued but not yet synced (e.g. answered
  // offline, then reloaded) in the background, and hydrate latest answers from
  // Postgres + queued offline Attempts so progress shows across devices.
  const learnerId = user.value?.learnerId;
  if (loggedIn.value && learnerId) {
    void flushAttempts(learnerId);
    void hydrateSignedIn(learnerId);
  }

  // Flush again when connectivity returns, so an answer that failed to sync
  // offline is retried without needing another answer or a reload.
  if (import.meta.client) window.addEventListener("online", onOnline);
});

watch(
  () => [loggedIn.value, user.value?.learnerId] as const,
  ([isLoggedIn, learnerId]) => {
    if (import.meta.client && isLoggedIn && learnerId) {
      void hydrateSignedIn(learnerId);
    }
  },
);

async function hydrateSignedIn(learnerId: string) {
  const gen = resetGen.value;
  const latest = new Map<string, { chosen: string; at: number }>();

  try {
    const { latestAnswers } = await $fetch<{
      latestAnswers: Record<string, { chosen: string; isCorrect: boolean; answeredAt: string }>;
    }>("/api/progress");
    for (const [qid, ans] of Object.entries(latestAnswers)) {
      latest.set(qid, { chosen: ans.chosen, at: Date.parse(ans.answeredAt) || 0 });
    }
  } catch {
    // Offline or transient error: keep local state and still check queued Attempts.
  }

  try {
    const queued = await pendingAttempts(learnerId);
    for (const attempt of queued) {
      const at = Date.parse(attempt.answeredAt) || 0;
      const prev = latest.get(attempt.questionId);
      if (!prev || at >= prev.at) {
        latest.set(attempt.questionId, { chosen: attempt.chosen, at });
      }
    }
  } catch {
    // ignore IndexedDB errors
  }

  // Skip if Reset ran while awaiting or if the active learner changed.
  if (gen !== resetGen.value || user.value?.learnerId !== learnerId) return;

  for (const state of questions.value) {
    if (pending.value.has(state.id)) continue;
    const remote = latest.get(state.id);
    if (!remote) continue;
    const local = loadSaved(state.id);
    // Keep a newer local selection if present; otherwise hydrate from Postgres/queue.
    if (local && local.at > remote.at) continue;
    state.chosen = remote.chosen;
  }
}

onBeforeUnmount(() => {
  if (import.meta.client) window.removeEventListener("online", onOnline);
});

function onOnline() {
  const learnerId = user.value?.learnerId;
  if (loggedIn.value && learnerId) void flushAttempts(learnerId);
}

function choose(qi: number, option: string) {
  const state = questions.value[qi];
  if (!state || state.chosen !== null) return;
  // Block a second click on this question while its enqueue is in flight.
  if (pending.value.has(state.id)) return;
  const isCorrect = option === state.correctText;
  const answeredAt = new Date().toISOString();
  const learnerId = user.value?.learnerId;

  // Signed-in: the Attempt must be durably queued before the answer counts as
  // accepted (durability-before-acceptance, ADR 0003). Enqueue first; only on
  // success do we lock the selection and save it locally, then sync.
  if (loggedIn.value && learnerId) {
    void acceptSignedIn(state, option, {
      id: crypto.randomUUID(),
      learnerId,
      questionId: state.id,
      chosen: option,
      isCorrect,
      answeredAt,
    });
    return;
  }

  // Signed-out: accept immediately with local persistence for instant feedback.
  state.chosen = option;
  saveAnswer(state.id, { chosen: option, correct: isCorrect, at: Date.now() });
}

async function acceptSignedIn(state: QuestionState, option: string, attempt: PendingAttempt) {
  const gen = resetGen.value; // capture; Reset bumps this
  pending.value = new Set(pending.value).add(state.id);
  try {
    await enqueueAttempt(attempt); // durable before accepted
  } catch {
    // Enqueue failed: leave the question unanswered so the learner can retry.
    return;
  } finally {
    const next = new Set(pending.value);
    next.delete(state.id);
    pending.value = next;
  }
  // The Attempt is committed, so always sync it. But if Reset ran while we
  // awaited, skip restoring the (now-cleared) selection and local save.
  void flushAttempts(attempt.learnerId);
  if (gen !== resetGen.value) return;
  state.chosen = option;
  saveAnswer(state.id, { chosen: option, correct: attempt.isCorrect, at: Date.now() });
}

function optionClass(state: QuestionState, option: string) {
  if (state.chosen === null) return "quiz-opt";
  if (option === state.correctText) return "quiz-opt right";
  if (option === state.chosen) return "quiz-opt wrong";
  return "quiz-opt";
}

const answered = computed(() => questions.value.filter((q) => q.chosen !== null).length);
const correctCount = computed(
  () => questions.value.filter((q) => q.chosen === q.correctText).length,
);

function reset() {
  resetGen.value++; // invalidate any in-flight acceptSignedIn continuations
  for (const q of questions.value) {
    if (import.meta.client) localStorage.removeItem(storageKey(q.id));
    q.chosen = null;
    q.options = shuffle(q.options);
  }
}
</script>

<template>
  <div class="quiz">
    <h3>Check yourself</h3>
    <p class="quiz-hint">
      Answer from memory before you look back at the lesson. Your progress is saved.
    </p>

    <div class="quiz-score">
      <span>Answered {{ answered }} / {{ questions.length }} · {{ correctCount }} correct</span>
      <button v-if="answered > 0" type="button" class="quiz-reset" @click="reset">Reset</button>
    </div>

    <div v-for="(state, qi) in questions" :key="state.id" class="quiz-q">
      <p class="quiz-prompt"><strong>Q{{ qi + 1 }}.</strong> {{ state.prompt }}</p>
      <div class="quiz-opts">
        <button
          v-for="option in state.options"
          :key="option"
          type="button"
          :class="optionClass(state, option)"
          :disabled="state.chosen !== null"
          @click="choose(qi, option)"
        >
          {{ option }}
        </button>
      </div>
      <p
        v-if="state.chosen !== null"
        :class="['quiz-fb', state.chosen === state.correctText ? 'ok' : 'no']"
      >
        <template v-if="state.chosen === state.correctText">Correct.</template>
        <template v-else>Not quite. The answer is: "{{ state.correctText }}".</template>
      </p>
    </div>
  </div>
</template>
