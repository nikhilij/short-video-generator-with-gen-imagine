import { defineConfig } from "drizzle-kit";
// Load local .env files (e.g. .env.local) when running CLI scripts
// so that drizzle-kit will see DATABASE_URL when you run `npm run db:push`.
import dotenv from "dotenv";
dotenv.config({ path: ".env.local" });

export default defineConfig({
   dialect: "postgresql",
   schema: "./config/schema.js",
   dbCredentials: {
      // Prefer server-only DATABASE_URL. Fall back to legacy NEXT_PUBLIC_DRIZZLE_DATABASE_URL
      url: process.env.DATABASE_URL || process.env.NEXT_PUBLIC_DRIZZLE_DATABASE_URL,
   },
   out: "./drizzle",
});
