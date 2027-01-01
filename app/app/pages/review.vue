<script setup lang="ts">
// The Review: cross-course practice of Due questions. Questions the learner got
// wrong (or that have come due again) are resurfaced here, interleaved across
// courses, so they can re-train them. Answering reschedules the question via the
// same sync flow as a lesson quiz.

useHead({ title: "Review · Learning" });

const { loggedIn, user } = useUserSession();

interface DueCard {
  questionId: string;
  rung: number;
  dueAt: string;
}
interface ReviewItem {
  id: string;
  prompt: string;
  options: string[];
  correctText: string;
  course: string;
  courseTitle: string;
  chosen: string | null;
}

// All questions across every lesson, flattened into a lookup by Question ID, so
// a Due card (which only carries the id) can resolve its prompt + options.
const { data: lessons } = await useAsyncData("review-lessons", () =>
  queryCollection("lessons").all(),
);

const questionIndex = computed(() => {
  const index = new Map<
    string,
    { prompt: string; options: string[]; correctText: string; course: string; courseTitle: string }
  >();
  for (const lesson of lessons.value ?? []) {
    for (const q of lesson.quiz ?? []) {
      index.set(q.id, {
        prompt: q.q,
        options: q.a,
        correctText: q.a[q.correct]!,
        course: lesson.course,
        courseTitle: lesson.courseTitle,
      });
    }
  }
  return index;
});

const items = ref<ReviewItem[]>([]);
const loading = ref(true);
const loadError = ref(false);
// Question ids whose answer is being durably enqueued (blocks a second click).
const pending = ref(new Set<string>());
// Monotonic token: only the most recently started load may apply its results,
// so an overlapping reconnect refresh can't restore an answered card.
let loadSeq = 0;

function shuffle<T>(arr: T[]): T[] {
  const out = arr.slice();
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [out[i], out[j]] = [out[j]!, out[i]!];
  }
  return out;
}

async function loadDue() {
  const learnerId = user.value?.learnerId;
  if (!learnerId) {
    loading.value = false;
    return;
  }
  loading.value = true;
  loadError.value = false;
  const seq = ++loadSeq; // this load's token
  // Questions the learner has already answered in the current view — keep them
  // out of a late-finishing load's results so it can't restore an answered card.
  const answeredIds = new Set(items.value.filter((i) => i.chosen !== null).map((i) => i.id));
  try {
    // Replay any queued answers before fetching, so a card whose answer is
    // still pending isn't re-asked and double-counted. flushAttempts stops
    // silently on a failed POST, so also exclude any question that still has a
    // queued entry afterward.
    await flushAttempts(learnerId);
    const stillQueued = new Set((await pendingAttempts(learnerId)).map((a) => a.questionId));

    const { due } = await $fetch<{ due: DueCard[] }>("/api/review/due");

    // A newer load started while we awaited — discard this stale result.
    if (seq !== loadSeq) return;

    const resolved: ReviewItem[] = [];
    for (const card of due) {
      if (stillQueued.has(card.questionId)) continue; // answer pending; don't re-ask
      if (answeredIds.has(card.questionId)) continue; // answered since this load began
      if (pending.value.has(card.questionId)) continue; // enqueue in flight
      const q = questionIndex.value.get(card.questionId);
      if (!q) continue; // question no longer exists in content
      resolved.push({
        id: card.questionId,
        prompt: q.prompt,
        options: shuffle(q.options),
        correctText: q.correctText,
        course: q.course,
        courseTitle: q.courseTitle,
        chosen: null,
      });
    }
    // Interleave across courses so practice mixes topics rather than blocking.
    items.value = interleaveByCourse(resolved);
  } catch {
    if (seq === loadSeq) loadError.value = true;
  } finally {
    if (seq === loadSeq) loading.value = false;
  }
}

// Round-robin the items across their courses, so consecutive questions tend to
// come from different courses.
function interleaveByCourse(list: ReviewItem[]): ReviewItem[] {
  const byCourse = new Map<string, ReviewItem[]>();
  for (const item of list) {
    const bucket = byCourse.get(item.course) ?? [];
    bucket.push(item);
    byCourse.set(item.course, bucket);
  }
  const buckets = [...byCourse.values()];
  const out: ReviewItem[] = [];
  let added = true;
  while (added) {
    added = false;
    for (const bucket of buckets) {
      const next = bucket.shift();
      if (next) {
        out.push(next);
        added = true;
      }
    }
  }
  return out;
}

onMounted(() => {
  if (loggedIn.value) {
    void loadDue();
    if (import.meta.client) window.addEventListener("online", onOnline);
  } else {
    loading.value = false;
  }
});

onBeforeUnmount(() => {
  if (import.meta.client) window.removeEventListener("online", onOnline);
});

// On reconnect, replay queued answers and refresh the due list, matching the
// reload/reconnect replay behavior in Quiz.vue.
function onOnline() {
  if (loggedIn.value) void loadDue();
}

async function answer(item: ReviewItem, option: string) {
  if (item.chosen !== null) return;
  // Block a second click while this question's enqueue is in flight.
  if (pending.value.has(item.id)) return;
  const learnerId = user.value?.learnerId;
  if (!learnerId) return;

  const attempt = {
    id: crypto.randomUUID(),
    learnerId,
    questionId: item.id,
    chosen: option,
    isCorrect: option === item.correctText,
    answeredAt: new Date().toISOString(),
  };
  pending.value = new Set(pending.value).add(item.id);
  try {
    await enqueueAttempt(attempt); // durable before accepted
  } catch {
    return;
  } finally {
    const next = new Set(pending.value);
    next.delete(item.id);
    pending.value = next;
  }
  item.chosen = option;
  void flushAttempts(learnerId);
}

function optionClass(item: ReviewItem, option: string) {
  if (item.chosen === null) return "quiz-opt";
  if (option === item.correctText) return "quiz-opt right";
  if (option === item.chosen) return "quiz-opt wrong";
  return "quiz-opt";
}

const remaining = computed(() => items.value.filter((i) => i.chosen === null).length);
</script>

<template>
  <div>
    <SiteNav />
    <ThemeToggle />

    <p class="kicker">Spaced repetition</p>
    <h1>Review</h1>

    <template v-if="!loggedIn">
      <p>Sign in to track what you get wrong and have it resurfaced here for practice over time.</p>
      <p><a class="site-nav-btn" href="/auth/github">Sign in with GitHub</a></p>
    </template>

    <template v-else-if="loading">
      <p>Loading your due questions…</p>
    </template>

    <template v-else-if="loadError">
      <div class="note">
        <strong>Couldn't load your review.</strong>
        Something went wrong fetching your due questions.
      </div>
      <p><button type="button" class="site-nav-btn" @click="loadDue">Try again</button></p>
    </template>

    <template v-else-if="items.length === 0">
      <div class="note tip">
        <strong>Nothing due right now.</strong>
        Answer quiz questions in the lessons; the ones you miss come back here on a spaced schedule
        (1, 3, 7, 16, then 35 days as you keep getting them right).
      </div>
    </template>

    <template v-else>
      <p>
        {{ remaining }} of {{ items.length }} left. These are questions that have come due,
        interleaved across your courses.
      </p>
      <div class="quiz">
        <div v-for="(item, i) in items" :key="item.id" class="quiz-q">
          <p class="quiz-prompt">
            <strong>Q{{ i + 1 }}.</strong> {{ item.prompt }}
            <span class="review-course">{{ item.courseTitle }}</span>
          </p>
          <div class="quiz-opts">
            <button
              v-for="option in item.options"
              :key="option"
              type="button"
              :class="optionClass(item, option)"
              :disabled="item.chosen !== null || pending.has(item.id)"
              @click="answer(item, option)"
            >
              {{ option }}
            </button>
          </div>
          <p
            v-if="item.chosen !== null"
            :class="['quiz-fb', item.chosen === item.correctText ? 'ok' : 'no']"
          >
            <template v-if="item.chosen === item.correctText">Correct.</template>
            <template v-else>Not quite. The answer is: "{{ item.correctText }}".</template>
          </p>
        </div>
      </div>
    </template>
  </div>
</template>

<style scoped>
.review-course {
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
  font-size: 0.72rem;
  color: var(--muted);
  border: 1px solid var(--rule);
  border-radius: 999px;
  padding: 0.05rem 0.5rem;
  margin-left: 0.4rem;
  white-space: nowrap;
}
</style>
