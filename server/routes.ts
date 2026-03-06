import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  app.post("/api/health-checks", async (_req, res) => {
    const hc = await storage.createHealthCheck();
    res.status(201).json(hc);
  });

  app.get("/api/health-checks/:id", async (req, res) => {
    const hc = await storage.getHealthCheck(req.params.id);
    if (!hc) {
      return res.status(404).json({ message: "Health check not found" });
    }
    res.json(hc);
  });

  app.post("/api/health-checks/:id/connect-cra", async (req, res) => {
    const hc = await storage.connectCRA(req.params.id);
    if (!hc) {
      return res.status(404).json({ message: "Health check not found" });
    }
    res.json(hc);
  });

  app.post("/api/health-checks/:id/connect-qb", async (req, res) => {
    const hc = await storage.connectQB(req.params.id);
    if (!hc) {
      return res.status(404).json({ message: "Health check not found" });
    }
    res.json(hc);
  });

  app.post("/api/health-checks/:id/generate-report", async (req, res) => {
    const hc = await storage.generateReport(req.params.id);
    if (!hc) {
      return res.status(404).json({ message: "Health check not found" });
    }
    res.json(hc);
  });

  app.patch("/api/health-checks/:id/step", async (req, res) => {
    const { step } = req.body;
    if (typeof step !== "number") {
      return res.status(400).json({ message: "Step must be a number" });
    }
    const hc = await storage.updateStep(req.params.id, step);
    if (!hc) {
      return res.status(404).json({ message: "Health check not found" });
    }
    res.json(hc);
  });

  return httpServer;
}
