import { db } from "./db";
import {
  launches,
  type Launch,
  type InsertLaunch,
  type UpdateLaunchRequest
} from "@shared/schema";
import { eq, desc } from "drizzle-orm";

export interface IStorage {
  getLaunches(): Promise<Launch[]>;
  getLaunch(id: number): Promise<Launch | undefined>;
  createLaunch(launch: InsertLaunch): Promise<Launch>;
  updateLaunch(id: number, updates: UpdateLaunchRequest): Promise<Launch>;
}

export class DatabaseStorage implements IStorage {
  async getLaunches(): Promise<Launch[]> {
    return await db.select().from(launches).orderBy(desc(launches.createdAt));
  }

  async getLaunch(id: number): Promise<Launch | undefined> {
    const [launch] = await db.select().from(launches).where(eq(launches.id, id));
    return launch;
  }

  async createLaunch(insertLaunch: InsertLaunch): Promise<Launch> {
    const [launch] = await db.insert(launches).values(insertLaunch).returning();
    return launch;
  }

  async updateLaunch(id: number, updates: UpdateLaunchRequest): Promise<Launch> {
    const [updated] = await db.update(launches)
      .set(updates)
      .where(eq(launches.id, id))
      .returning();
    return updated;
  }
}

export const storage = new DatabaseStorage();
