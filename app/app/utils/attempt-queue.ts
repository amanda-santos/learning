// Local-first Attempt queue (ADR 0003). A pending Attempt is written durably to
// IndexedDB *before* the UI treats it as accepted, then flushed to the server in
// the background. Each Attempt has a client-generated UUID so replays are
// idempotent. On reconnect / reload, pending Attempts are replayed in order.

export interface PendingAttempt {
  id: string; // client-generated UUID (idempotency key)
  learnerId: string; // the learner who answered (scopes the queue)
  questionId: string;
  chosen: string;
  isCorrect: boolean;
  answeredAt: string; // ISO, client answer time (replay ordering)
}

const DB_NAME = "learning";
const STORE = "pending-attempts";

function openDb(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const req = indexedDB.open(DB_NAME, 1);
    req.onupgradeneeded = () => {
      const db = req.result;
      if (!db.objectStoreNames.contains(STORE)) {
        db.createObjectStore(STORE, { keyPath: "id" });
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

// Resolve only when the transaction *commits* (complete), so a commit-time
// storage failure (quota, disk error) rejects to the caller instead of being
// silently lost after the request's success event.
function tx<T>(
  db: IDBDatabase,
  mode: IDBTransactionMode,
  run: (store: IDBObjectStore) => IDBRequest<T>,
): Promise<T> {
  return new Promise((resolve, reject) => {
    const t = db.transaction(STORE, mode);
    const req = run(t.objectStore(STORE));
    req.onerror = () => reject(req.error);
    t.oncomplete = () => resolve(req.result);
    t.onabort = () => reject(t.error);
  });
}

/** Durably store a pending Attempt. Resolves once it is committed. */
export async function enqueueAttempt(attempt: PendingAttempt): Promise<void> {
  const db = await openDb();
  try {
    await tx(db, "readwrite", (s) => s.put(attempt));
  } finally {
    db.close();
  }
}

/** Pending Attempts for one learner, ordered by answer time (replay order). */
export async function pendingAttempts(learnerId: string): Promise<PendingAttempt[]> {
  const db = await openDb();
  try {
    const all = await tx<PendingAttempt[]>(db, "readonly", (s) => s.getAll());
    return all
      .filter((a) => a.learnerId === learnerId)
      .sort((a, b) => a.answeredAt.localeCompare(b.answeredAt));
  } finally {
    db.close();
  }
}

/** Remove a pending Attempt once the server has accepted it. */
export async function dequeueAttempt(id: string): Promise<void> {
  const db = await openDb();
  try {
    await tx(db, "readwrite", (s) => s.delete(id));
  } finally {
    db.close();
  }
}

export interface SyncResult {
  questionId: string;
  rung: number;
  dueAt: string;
}

/**
 * Flush the given learner's pending Attempts to the server in order. Each POST
 * is idempotent, so replaying an already-committed Attempt is a no-op. Only
 * Attempts belonging to `learnerId` are sent, so a different learner's queued
 * Attempts are never posted under the current session (they stay for their own
 * owner). Stops on the first network failure; the rest stay queued.
 */
export async function flushAttempts(learnerId: string): Promise<SyncResult[]> {
  if (!import.meta.client) return [];
  const results: SyncResult[] = [];
  for (const attempt of await pendingAttempts(learnerId)) {
    try {
      const res = await $fetch<SyncResult>("/api/attempts", {
        method: "POST",
        body: attempt,
      });
      await dequeueAttempt(attempt.id);
      results.push(res);
    } catch {
      // Network or auth failure: keep this and later Attempts queued, stop here.
      break;
    }
  }
  return results;
}
