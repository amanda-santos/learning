import { drizzle } from "drizzle-orm/neon-serverless";
import { neonConfig, Pool } from "@neondatabase/serverless";
import ws from "ws";
import * as schema from "../database/schema";

// In a Node runtime (local, Vercel Node functions) the Neon serverless driver
// needs a WebSocket constructor. In edge/browser runtimes the global one is
// used, so only set it when absent.
if (!globalThis.WebSocket) {
  neonConfig.webSocketConstructor = ws;
}

// Neon serverless WebSocket driver: supports interactive transactions (the
// append-Attempt + recompute-Review-Card transaction in ADR 0003), which the
// HTTP driver cannot run.
let pool: Pool | undefined;

export function useDb() {
  const { databaseUrl } = useRuntimeConfig();
  if (!databaseUrl) {
    throw createError({ statusCode: 500, statusMessage: "DATABASE_URL is not set" });
  }
  pool ??= new Pool({ connectionString: databaseUrl });
  return drizzle(pool, { schema });
}

export { schema };
