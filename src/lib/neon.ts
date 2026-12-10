import { neon } from "@neondatabase/serverless";

export async function checkNeonConnection(): Promise<void> {
  const connectionString = process.env.DATABASE_URL;

  if (!connectionString) {
    throw new Error("DATABASE_URL is not configured");
  }

  const sql = neon(connectionString);
  await sql`SELECT 1`;
}
