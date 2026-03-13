import { type HealthCheckUser, type InsertHealthCheckUser, type UpdateHealthCheckUser, type ReportData, healthCheckUsers, type AdminUser, type InsertAdminUser, adminUsers } from "@shared/schema";
import { eq } from "drizzle-orm";
import { db } from "./db";
import crypto from "crypto";

function generatePassword(): string {
  const chars = "abcdefghjkmnpqrstuvwxyz23456789";
  let pass = "";
  for (let i = 0; i < 8; i++) {
    pass += chars[crypto.randomInt(chars.length)];
  }
  return pass;
}

export interface IStorage {
  createUser(data: InsertHealthCheckUser): Promise<HealthCheckUser>;
  getUser(id: string): Promise<HealthCheckUser | undefined>;
  getUserByEmail(email: string): Promise<HealthCheckUser | undefined>;
  getAllUsers(): Promise<HealthCheckUser[]>;
  updateUserDetails(id: string, data: UpdateHealthCheckUser): Promise<HealthCheckUser | undefined>;
  updateStep(id: string, step: string): Promise<HealthCheckUser | undefined>;
  connectCRA(id: string): Promise<HealthCheckUser | undefined>;
  connectQB(id: string): Promise<HealthCheckUser | undefined>;
  generateReport(id: string): Promise<HealthCheckUser | undefined>;
  getAdminByUsername(username: string): Promise<AdminUser | undefined>;
  getAllAdmins(): Promise<AdminUser[]>;
  createAdmin(data: InsertAdminUser): Promise<AdminUser>;
  deleteAdmin(id: string): Promise<boolean>;
  seedDefaultAdmin(): Promise<void>;
}

function generateMockReport(): ReportData {
  return {
    healthScore: 68,
    cashRecovery: {
      totalRecoverable: 18650,
      items: [
        { category: "Missed SR&ED tax credit (2023)", amount: 8200 },
        { category: "Overpaid GST remittance (Q2–Q3 2024)", amount: 3450 },
        { category: "Unclaimed CCA on equipment purchases", amount: 4800 },
        { category: "Missed home office deduction", amount: 2200 },
      ],
    },
    cashLeaks: {
      totalLeaking: 9840,
      items: [
        { category: "Unused software subscriptions (3 found)", amount: 4200 },
        { category: "Duplicate insurance coverage", amount: 2400 },
        { category: "Overpaying on merchant processing fees", amount: 1800 },
        { category: "Manual processes that could be automated", amount: 1440 },
      ],
    },
    cashFlowRisk: {
      level: "high",
      overdueAmount: 12450,
      description: "You have $12,450 in invoices overdue by more than 60 days. This is directly reducing your available working capital.",
    },
    taxSavings: {
      estimatedAmount: 4200,
      description: "Based on your CRA filing history, you may be eligible for accelerated capital cost allowance on recent equipment purchases.",
    },
    profitability: [
      { name: "Jan", revenue: 42000, expenses: 24000 },
      { name: "Feb", revenue: 38000, expenses: 21000 },
      { name: "Mar", revenue: 45000, expenses: 28000 },
      { name: "Apr", revenue: 41000, expenses: 25000 },
      { name: "May", revenue: 39000, expenses: 27000 },
      { name: "Jun", revenue: 47000, expenses: 26000 },
      { name: "Jul", revenue: 51000, expenses: 29000 },
    ],
    futureOpportunities: [
      {
        title: "Tax planning restructure",
        description: "Incorporating or adjusting your fiscal year-end could reduce your effective tax rate by an estimated 4–6%.",
      },
      {
        title: "Smarter expense structure",
        description: "Moving some personal vehicle and phone expenses through the business with proper documentation could save $3,200/year.",
      },
      {
        title: "Operational efficiency",
        description: "Automating invoicing and job costing could free up 8+ hours per week and reduce billing errors.",
      },
    ],
  };
}

export class DatabaseStorage implements IStorage {
  async createUser(data: InsertHealthCheckUser): Promise<HealthCheckUser> {
    const password = generatePassword();
    const now = new Date().toISOString();
    const [user] = await db.insert(healthCheckUsers).values({
      email: data.email,
      password,
      currentStep: "started",
      stepTimestamps: { started: now },
    }).returning();
    return user;
  }

  async getUser(id: string): Promise<HealthCheckUser | undefined> {
    const [user] = await db.select().from(healthCheckUsers).where(eq(healthCheckUsers.id, id));
    return user;
  }

  async getUserByEmail(email: string): Promise<HealthCheckUser | undefined> {
    const [user] = await db.select().from(healthCheckUsers).where(eq(healthCheckUsers.email, email));
    return user;
  }

  async getAllUsers(): Promise<HealthCheckUser[]> {
    return db.select().from(healthCheckUsers);
  }

  private async stampStep(id: string, step: string, extraFields: Record<string, any> = {}): Promise<HealthCheckUser | undefined> {
    const existing = await this.getUser(id);
    if (!existing) return undefined;
    const now = new Date().toISOString();
    const timestamps = { ...(existing.stepTimestamps as Record<string, string> || {}), [step]: now };
    const [user] = await db.update(healthCheckUsers)
      .set({ currentStep: step, stepTimestamps: timestamps, ...extraFields })
      .where(eq(healthCheckUsers.id, id))
      .returning();
    return user;
  }

  async updateUserDetails(id: string, data: UpdateHealthCheckUser): Promise<HealthCheckUser | undefined> {
    return this.stampStep(id, "details_collected", {
      name: data.name,
      phone: data.phone,
      businessNumber: data.businessNumber,
      companyName: data.companyName,
    });
  }

  async updateStep(id: string, step: string): Promise<HealthCheckUser | undefined> {
    return this.stampStep(id, step);
  }

  async connectCRA(id: string): Promise<HealthCheckUser | undefined> {
    return this.stampStep(id, "cra_connected", { craConnected: true });
  }

  async connectQB(id: string): Promise<HealthCheckUser | undefined> {
    return this.stampStep(id, "quickbooks_connected", { qbConnected: true });
  }

  async generateReport(id: string): Promise<HealthCheckUser | undefined> {
    return this.stampStep(id, "report_generated", {
      reportData: generateMockReport(),
      completed: true,
    });
  }
  async getAdminByUsername(username: string): Promise<AdminUser | undefined> {
    const [admin] = await db.select().from(adminUsers).where(eq(adminUsers.username, username));
    return admin;
  }

  async getAllAdmins(): Promise<AdminUser[]> {
    return db.select().from(adminUsers);
  }

  async createAdmin(data: InsertAdminUser): Promise<AdminUser> {
    const [admin] = await db.insert(adminUsers).values(data).returning();
    return admin;
  }

  async deleteAdmin(id: string): Promise<boolean> {
    const result = await db.delete(adminUsers).where(eq(adminUsers.id, id)).returning();
    return result.length > 0;
  }

  async seedDefaultAdmin(): Promise<void> {
    const username = process.env.ADMIN_USERNAME || "admin";
    const password = process.env.ADMIN_PASSWORD || "admin";
    const existing = await this.getAdminByUsername(username);
    if (!existing) {
      await this.createAdmin({ username, password, displayName: "Admin" });
    } else if (existing.password !== password) {
      await db.update(adminUsers)
        .set({ password })
        .where(eq(adminUsers.username, username));
    }
  }
}

export const storage = new DatabaseStorage();
