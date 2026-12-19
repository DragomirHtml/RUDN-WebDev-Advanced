import { readFileSync } from "node:fs";
import { pool } from "../db/pool.ts";

const schema = readFileSync("db/schema.sql", "utf8");
const seed = readFileSync("db/seed.sql", "utf8");

export async function resetDb() {
  const result = await pool.query("SELECT current_database() AS name");
  if (result.rows[0].name !== "kanban_test") {
    throw new Error("Сброс разрешён только для kanban_test");
  }

  await pool.query(schema);
  await pool.query(seed);
}
