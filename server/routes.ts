import type { Express } from "express";
import { type Server } from "http";
import { storage } from "./storage";
import { insertHealthCheckUserSchema, updateHealthCheckUserSchema, insertAdminUserSchema } from "@shared/schema";
import crypto from "crypto";

const adminTokens = new Map<string, string>();

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {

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
    const auth = req.headers.authorization;
    if (auth && auth.startsWith("Bearer ")) {
      const token = auth.slice(7);
      if (adminTokens.has(token)) {
        req.adminUsername = adminTokens.get(token);
        return next();
      }
    }
    return res.status(401).json({ message: "Unauthorized" });
  }

  await storage.seedDefaultAdmin();

  app.post("/api/admin/login", async (req, res) => {
    const { username, password } = req.body;
    console.log(`[admin-login] attempt: username="${username}" password="${password}"`);
    const admin = await storage.getAdminByUsername(username);
    console.log(`[admin-login] found admin: ${admin ? `yes (pw="${admin.password}")` : "no"}`);
    if (admin && admin.password === password) {
      const token = crypto.randomBytes(32).toString("hex");
      adminTokens.set(token, admin.username);
      console.log(`[admin-login] success, token issued`);
      return res.json({ success: true, token, username: admin.username, displayName: admin.displayName });
    }
    console.log(`[admin-login] FAILED`);
    return res.status(401).json({ message: "Invalid credentials" });
  });

  app.post("/api/admin/logout", (req, res) => {
    const auth = req.headers.authorization;
    if (auth && auth.startsWith("Bearer ")) {
      adminTokens.delete(auth.slice(7));
    }
    res.json({ success: true });
  });

  app.get("/api/admin/me", (req, res) => {
    const auth = req.headers.authorization;
    if (auth && auth.startsWith("Bearer ")) {
      const token = auth.slice(7);
      const username = adminTokens.get(token);
      if (username) {
        return res.json({ authenticated: true, username });
      }
    }
    return res.status(401).json({ authenticated: false });
  });

  app.get("/api/admin/users", requireAdmin, async (_req, res) => {
    const users = await storage.getAllUsers();
    res.json(users);
  });

  app.get("/api/admin/admins", requireAdmin, async (_req, res) => {
    const admins = await storage.getAllAdmins();
    res.json(admins.map(a => ({ id: a.id, username: a.username, displayName: a.displayName, createdAt: a.createdAt })));
  });

  app.post("/api/admin/admins", requireAdmin, async (req, res) => {
    const parsed = insertAdminUserSchema.safeParse(req.body);
    if (!parsed.success) {
      return res.status(400).json({ message: "Invalid input", errors: parsed.error.flatten() });
    }
    const existing = await storage.getAdminByUsername(parsed.data.username);
    if (existing) {
      return res.status(409).json({ message: "Username already exists" });
    }
    const admin = await storage.createAdmin(parsed.data);
    res.status(201).json({ id: admin.id, username: admin.username, displayName: admin.displayName, createdAt: admin.createdAt });
  });

  app.delete("/api/admin/admins/:id", requireAdmin, async (req, res) => {
    const admins = await storage.getAllAdmins();
    if (admins.length <= 1) {
      return res.status(400).json({ message: "Cannot delete the last admin" });
    }
    const deleted = await storage.deleteAdmin(req.params.id);
    if (!deleted) {
      return res.status(404).json({ message: "Admin not found" });
    }
    res.json({ success: true });
  });

  return httpServer;
}
