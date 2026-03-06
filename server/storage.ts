import { type HealthCheckUser, type InsertHealthCheckUser, type ReportData, healthCheckUsers } from "@shared/schema";
import { eq } from "drizzle-orm";
import { db } from "./db";

export interface IStorage {
  createUser(data: InsertHealthCheckUser): Promise<HealthCheckUser>;
  getUser(id: string): Promise<HealthCheckUser | undefined>;
  getAllUsers(): Promise<HealthCheckUser[]>;
  updateStep(id: string, step: string): Promise<HealthCheckUser | undefined>;
  connectCRA(id: string): Promise<HealthCheckUser | undefined>;
  connectQB(id: string): Promise<HealthCheckUser | undefined>;
  generateReport(id: string): Promise<HealthCheckUser | undefined>;
}

function generateMockReport(): ReportData {
  return {
    healthScore: 75,
    cashFlowRisk: {
      level: "high",
      overdueAmount: 12450,
      description: "You have $12,450 in invoices overdue by more than 60 days. This is impacting your working capital.",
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
    growthOpportunities: [
      {
        title: "Reduce Cost of Goods Sold",
        description: "Your COGS has increased by 14% year-over-year while revenue grew 8%. Renegotiating vendor contracts could improve margins.",
      },
      {
        title: "Service Subscription Model",
        description: "Only 12% of your revenue is recurring. Creating a retainer/subscription model for top clients could stabilize cash flow.",
      },
    ],
  };
}

export class DatabaseStorage implements IStorage {
  async createUser(data: InsertHealthCheckUser): Promise<HealthCheckUser> {
    const [user] = await db.insert(healthCheckUsers).values({
      name: data.name,
      email: data.email,
      companyName: data.companyName,
      currentStep: "started",
    }).returning();
    return user;
  }

  async getUser(id: string): Promise<HealthCheckUser | undefined> {
    const [user] = await db.select().from(healthCheckUsers).where(eq(healthCheckUsers.id, id));
    return user;
  }

  async getAllUsers(): Promise<HealthCheckUser[]> {
    return db.select().from(healthCheckUsers);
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
