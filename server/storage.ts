import { type HealthCheckUser, type InsertHealthCheckUser, type UpdateHealthCheckUser, type ReportData, healthCheckUsers } from "@shared/schema";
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
    const [user] = await db.insert(healthCheckUsers).values({
      email: data.email,
      password,
      currentStep: "started",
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

  async updateUserDetails(id: string, data: UpdateHealthCheckUser): Promise<HealthCheckUser | undefined> {
    const [user] = await db.update(healthCheckUsers)
      .set({
        name: data.name,
        phone: data.phone,
        businessNumber: data.businessNumber,
        companyName: data.companyName,
        currentStep: "details_collected",
      })
      .where(eq(healthCheckUsers.id, id))
      .returning();
    return user;
  }

  async updateStep(id: string, step: string): Promise<HealthCheckUser | undefined> {
    const [user] = await db.update(healthCheckUsers)
      .set({ currentStep: step })
      .where(eq(healthCheckUsers.id, id))
      .returning();
    return user;
  }

  async connectCRA(id: string): Promise<HealthCheckUser | undefined> {
    const [user] = await db.update(healthCheckUsers)
      .set({ craConnected: true, currentStep: "cra_connected" })
      .where(eq(healthCheckUsers.id, id))
      .returning();
    return user;
  }

  async connectQB(id: string): Promise<HealthCheckUser | undefined> {
    const [user] = await db.update(healthCheckUsers)
      .set({ qbConnected: true, currentStep: "quickbooks_connected" })
      .where(eq(healthCheckUsers.id, id))
      .returning();
    return user;
  }

  async generateReport(id: string): Promise<HealthCheckUser | undefined> {
    const [user] = await db.update(healthCheckUsers)
      .set({ 
        reportData: generateMockReport(), 
        currentStep: "report_generated",
        completed: true,
      })
      .where(eq(healthCheckUsers.id, id))
      .returning();
    return user;
  }
}

export const storage = new DatabaseStorage();
