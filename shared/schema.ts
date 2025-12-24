import { pgTable, text, serial, timestamp, integer } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const launches = pgTable("launches", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  ticker: text("ticker").notNull(),
  description: text("description").notNull(),
  imageUrl: text("image_url").notNull(),
  website: text("website").notNull(),
  github: text("github").notNull(),
  twitter: text("twitter").notNull(),
  status: text("status").notNull().default("new"), // new, graduating, migrated
  createdAt: timestamp("created_at").defaultNow(),
});

export const insertLaunchSchema = createInsertSchema(launches).omit({ 
  id: true, 
  createdAt: true,
  status: true 
});

export type Launch = typeof launches.$inferSelect;
export type InsertLaunch = z.infer<typeof insertLaunchSchema>;

// API Contract Types
export type LaunchResponse = Launch;
export type CreateLaunchRequest = InsertLaunch;
export type UpdateLaunchRequest = Partial<InsertLaunch> & { status?: string };
