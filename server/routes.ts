import type { Express } from "express";
import { type Server } from "http";
import { storage } from "./storage";
import { insertHealthCheckUserSchema, updateHealthCheckUserSchema } from "@shared/schema";
import session from "express-session";
import MemoryStore from "memorystore";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  const MemStore = MemoryStore(session);

  app.use(
    session({
      secret: process.env.SESSION_SECRET || "fallback-secret-key",
      resave: false,
      saveUninitialized: false,
      store: new MemStore({ checkPeriod: 86400000 }),
      cookie: {
        maxAge: 24 * 60 * 60 * 1000,
        httpOnly: true,
        sameSite: "lax",
      },
    })
  );

  app.post("/api/health-checks", async (req, res) => {
    const parsed = insertHealthCheckUserSchema.safeParse(req.body);
    if (!parsed.success) {
      return res.status(400).json({ message: "Invalid input", errors: parsed.error.flatten() });
    }
    const existing = await storage.getUserByEmail(parsed.data.email);
    if (existing) {
      return res.json(existing);
    }
    const user = await storage.createUser(parsed.data);
    res.status(201).json(user);
  });

  app.get("/api/health-checks/:id", async (req, res) => {
    const user = await storage.getUser(req.params.id);
    if (!user) {
      return res.status(404).json({ message: "Health check not found" });
    }
    res.json(user);
  });

  app.patch("/api/health-checks/:id/details", async (req, res) => {
    const parsed = updateHealthCheckUserSchema.safeParse(req.body);
    if (!parsed.success) {
      return res.status(400).json({ message: "Invalid input", errors: parsed.error.flatten() });
    }
    const user = await storage.updateUserDetails(req.params.id, parsed.data);
    if (!user) {
      return res.status(404).json({ message: "Health check not found" });
    }
    res.json(user);
  });

  app.post("/api/health-checks/:id/connect-cra", async (req, res) => {
    const user = await storage.connectCRA(req.params.id);
    if (!user) {
      return res.status(404).json({ message: "Health check not found" });
    }
    res.json(user);
  });

  app.post("/api/health-checks/:id/connect-qb", async (req, res) => {
    const user = await storage.connectQB(req.params.id);
    if (!user) {
      return res.status(404).json({ message: "Health check not found" });
    }
    res.json(user);
  });

  app.post("/api/health-checks/:id/generate-report", async (req, res) => {
    const user = await storage.generateReport(req.params.id);
    if (!user) {
      return res.status(404).json({ message: "Health check not found" });
    }
    res.json(user);
  });

  app.patch("/api/health-checks/:id/step", async (req, res) => {
    const { step } = req.body;
    if (typeof step !== "string") {
      return res.status(400).json({ message: "Step must be a string" });
    }
    const user = await storage.updateStep(req.params.id, step);
    if (!user) {
      return res.status(404).json({ message: "Health check not found" });
    }
    res.json(user);
  });

  function requireAdmin(req: any, res: any, next: any) {
    if (req.session && req.session.isAdmin) {
      return next();
    }
    return res.status(401).json({ message: "Unauthorized" });
  }

  app.post("/api/admin/login", (req, res) => {
    const { username, password } = req.body;
    const adminUser = process.env.ADMIN_USERNAME || "admin";
    const adminPass = process.env.ADMIN_PASSWORD || "admin";

    if (username === adminUser && password === adminPass) {
      (req.session as any).isAdmin = true;
      return res.json({ success: true });
    }
    return res.status(401).json({ message: "Invalid credentials" });
  });

  app.post("/api/admin/logout", (req, res) => {
    req.session.destroy(() => {
      res.json({ success: true });
    });
  });

  app.get("/api/admin/me", (req, res) => {
    if (req.session && (req.session as any).isAdmin) {
      return res.json({ authenticated: true });
    }
    return res.status(401).json({ authenticated: false });
  });

  app.get("/api/admin/users", requireAdmin, async (_req, res) => {
    const users = await storage.getAllUsers();
    res.json(users);
  });

  return httpServer;
}
