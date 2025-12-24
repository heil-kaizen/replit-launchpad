import type { Express } from "express";
import type { Server } from "http";
import { storage } from "./storage";
import { api } from "@shared/routes";
import { z } from "zod";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  app.get(api.launches.list.path, async (req, res) => {
    const launches = await storage.getLaunches();
    res.json(launches);
  });

  app.get(api.launches.get.path, async (req, res) => {
    const launch = await storage.getLaunch(Number(req.params.id));
    if (!launch) {
      return res.status(404).json({ message: 'Launch not found' });
    }
    res.json(launch);
  });

  app.post(api.launches.create.path, async (req, res) => {
    try {
      const input = api.launches.create.input.parse(req.body);
      const launch = await storage.createLaunch(input);
      res.status(201).json(launch);
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({
          message: err.errors[0].message,
          field: err.errors[0].path.join('.'),
        });
      }
      throw err;
    }
  });

  return httpServer;
}

// Seed function
async function seedDatabase() {
  const existing = await storage.getLaunches();
  if (existing.length === 0) {
    await storage.createLaunch({
      name: "Neural Net",
      ticker: "NET",
      description: "Decentralized AI inference network on Solana.",
      imageUrl: "https://images.unsplash.com/photo-1620712943543-bcc4688e7485",
      website: "https://neural.net",
      github: "https://github.com/neural/net",
      twitter: "https://x.com/neuralnet"
    });
    await storage.createLaunch({
      name: "GitPad Protocol",
      ticker: "GIT",
      description: "The utility-first launchpad for developers.",
      imageUrl: "https://images.unsplash.com/photo-1518432031352-d3645f6f62f3",
      website: "https://gitpad.com",
      github: "https://github.com/gitpad/core",
      twitter: "https://x.com/gitpad"
    });
  }
}

// Run seed asynchronously
seedDatabase().catch(console.error);
