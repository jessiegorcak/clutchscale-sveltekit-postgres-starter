import pg from "pg";
export function getPool() {
  if (!process.env.DATABASE_URL) return null;
  return new pg.Pool({ connectionString: process.env.DATABASE_URL });
}
