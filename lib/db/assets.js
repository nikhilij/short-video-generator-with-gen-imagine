import { db } from "../../config/db";
import { Assets } from "../../config/schema";
import { eq } from "drizzle-orm";

export async function createAsset(values) {
   const [row] = await db.insert(Assets).values(values).returning();
   return row;
}

export async function updateAsset(id, patch) {
   const [row] = await db.update(Assets).set(patch).where(eq(Assets.id, id)).returning();
   return row;
}

export async function getAsset(id) {
   const [row] = await db.select().from(Assets).where(eq(Assets.id, id));
   return row || null;
}
