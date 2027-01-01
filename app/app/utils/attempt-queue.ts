// Local-first Attempt queue (ADR 0003). A pending Attempt is written durably to
// IndexedDB *before* the UI treats it as accepted, then flushed to the server in
// the background. Each Attempt has a client-generated UUID so replays are
// idempotent. On reconnect / reload, pending Attempts are replayed in order.

export interface PendingAttempt {
  id: string; // client-generated UUID (idempotency key)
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

function tx<T>(
  db: IDBDatabase,
  mode: IDBTransactionMode,
  run: (store: IDBObjectStore) => IDBRequest<T>,
): Promise<T> {
  return new Promise((resolve, reject) => {
    const t = db.transaction(STORE, mode);
    const req = run(t.objectStore(STORE));
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

/** Durably store a pending Attempt. Resolves once it is persisted. */
export async function enqueueAttempt(attempt: PendingAttempt): Promise<void> {
  const db = await openDb();
  await tx(db, "readwrite", (s) => s.put(attempt));
  db.close();
}

/** All pending Attempts, ordered by answer time (replay order). */
export async function pendingAttempts(): Promise<PendingAttempt[]> {
  const db = await openDb();
  const all = await tx<PendingAttempt[]>(db, "readonly", (s) => s.getAll());
  db.close();
  return all.sort((a, b) => a.answeredAt.localeCompare(b.answeredAt));
}

/** Remove a pending Attempt once the server has accepted it. */
export async function dequeueAttempt(id: string): Promise<void> {
  const db = await openDb();
  await tx(db, "readwrite", (s) => s.delete(id));
  db.close();
}

export interface SyncResult {
  questionId: string;
  rung: number;
  dueAt: string;
}

/**
 * Flush pending Attempts to the server in order. Each POST is idempotent, so a
 * replay of an already-committed Attempt is a no-op server-side. Returns the
 * authoritative Review Cards the server reported. Stops on the first network
 * failure (the rest stay queued for the next flush).
 */
export async function flushAttempts(): Promise<SyncResult[]> {
  if (!import.meta.client) return [];
  const results: SyncResult[] = [];
  for (const attempt of await pendingAttempts()) {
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
