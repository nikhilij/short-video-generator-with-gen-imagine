import { pgTable, serial, varchar, boolean, text, integer, timestamp } from "drizzle-orm/pg-core";

export const Users = pgTable("users", {
   id: serial("id").primaryKey(),
   name: varchar("name").notNull(),
   email: varchar("email").notNull(),
   imageUrl: varchar("image_url"),
   subscription: boolean("subscription").default(false).notNull(),
});

export const Assets = pgTable("assets", {
   id: serial("id").primaryKey(),
   userId: integer("user_id").notNull().default(0),
   title: varchar("title", { length: 256 }).notNull(),
   description: text("description"),
   tone: varchar("tone", { length: 64 }),
   topic: varchar("topic", { length: 128 }),
   style: varchar("style", { length: 128 }),
   mood: varchar("mood", { length: 128 }),
   duration: varchar("duration", { length: 32 }),
   script: text("script"),
   imagePrompt: text("image_prompt"),
   imageUrl: varchar("image_url", { length: 512 }),
   audioUrl: varchar("audio_url", { length: 512 }),
   captionsUrl: varchar("captions_url", { length: 512 }),
   status: varchar("status", { length: 80 }).default("queued").notNull(),
   createdAt: timestamp("created_at").defaultNow(),
});
