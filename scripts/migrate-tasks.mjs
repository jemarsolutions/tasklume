/**
 * Runs sql/001_tasks.sql against Neon.
 * Loads .env and .env.local from the project root (same as Next.js / Better Auth CLI).
 */
import { readFileSync } from "fs";
import { fileURLToPath } from "url";
import { dirname, join } from "path";
import { neon } from "@neondatabase/serverless";
import { loadEnvFiles } from "./load-env.mjs";

loadEnvFiles();

const __dirname = dirname(fileURLToPath(import.meta.url));
const sqlPath = join(__dirname, "..", "sql", "001_tasks.sql");

const databaseUrl = process.env.DATABASE_URL;
if (!databaseUrl) {
  console.error(
    "DATABASE_URL is not set. Add it to .env or .env.local in the project root."
  );
  process.exit(1);
}

const sql = neon(databaseUrl);
const migration = readFileSync(sqlPath, "utf8");

const statements = migration
  .split(";")
  .map((s) => s.trim())
  .filter(Boolean);

for (const statement of statements) {
  await sql.query(statement);
  console.log("OK:", statement.slice(0, 60).replace(/\s+/g, " ") + "...");
}

console.log("Tasks migration complete.");
