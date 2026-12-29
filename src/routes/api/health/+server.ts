import { json } from "@sveltejs/kit";
export function GET() {
  return json({ ok: true, status: "healthy", stack: "sveltekit-postgres-railway", database: process.env.DATABASE_URL ? "ready" : "unconfigured", timestamp: new Date().toISOString() });
}
