import { neon, type NeonQueryFunction } from "@neondatabase/serverless";

let client: NeonQueryFunction<false, false> | null = null;

function getClient(): NeonQueryFunction<false, false> {
  if (!client) {
    const url = process.env.DATABASE_URL;
    if (!url) {
      throw new Error("DATABASE_URL is not set");
    }
    client = neon(url);
  }
  return client;
}

/** Lazy Neon SQL client — connects on first query, not at import time. */
export const sql = ((strings: TemplateStringsArray, ...values: unknown[]) => {
  return getClient()(strings, ...values);
}) as NeonQueryFunction<false, false>;
