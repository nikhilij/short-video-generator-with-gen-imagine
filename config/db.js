import { neon } from "@neondatabase/serverless";
import { drizzle } from "drizzle-orm/neon-http";

// Prefer server-side DATABASE_URL. Fall back to NEXT_PUBLIC_DRIZZLE_DATABASE_URL if present.
const sql = process.env.DATABASE_URL || process.env.NEXT_PUBLIC_DRIZZLE_DATABASE_URL;
if (!sql) {
   throw new Error(
      "Environment variable DATABASE_URL is required. If you are using a NEXT_PUBLIC variable for local dev, set DATABASE_URL or add a fallback in .env.local"
   );
}

const sqlClient = neon(sql);
export const db = drizzle({ client: sqlClient });
