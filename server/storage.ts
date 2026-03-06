import { type HealthCheck, type InsertHealthCheck, type ReportData } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  createHealthCheck(): Promise<HealthCheck>;
  getHealthCheck(id: string): Promise<HealthCheck | undefined>;
  updateStep(id: string, step: number): Promise<HealthCheck | undefined>;
  connectCRA(id: string): Promise<HealthCheck | undefined>;
  connectQB(id: string): Promise<HealthCheck | undefined>;
  generateReport(id: string): Promise<HealthCheck | undefined>;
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

export class MemStorage implements IStorage {
  private healthChecks: Map<string, HealthCheck>;

  constructor() {
    this.healthChecks = new Map();
  }

  async createHealthCheck(): Promise<HealthCheck> {
    const id = randomUUID();
    const hc: HealthCheck = {
      id,
      craConnected: false,
      qbConnected: false,
      currentStep: 0,
      reportGenerated: false,
      reportData: null,
    };
    this.healthChecks.set(id, hc);
    return hc;
  }

  async getHealthCheck(id: string): Promise<HealthCheck | undefined> {
    return this.healthChecks.get(id);
  }

  async updateStep(id: string, step: number): Promise<HealthCheck | undefined> {
    const hc = this.healthChecks.get(id);
    if (!hc) return undefined;
    hc.currentStep = step;
    return hc;
  }

  async connectCRA(id: string): Promise<HealthCheck | undefined> {
    const hc = this.healthChecks.get(id);
    if (!hc) return undefined;
    hc.craConnected = true;
    hc.currentStep = 2;
    return hc;
  }

  async connectQB(id: string): Promise<HealthCheck | undefined> {
    const hc = this.healthChecks.get(id);
    if (!hc) return undefined;
    hc.qbConnected = true;
    hc.currentStep = 3;
    return hc;
  }

  async generateReport(id: string): Promise<HealthCheck | undefined> {
    const hc = this.healthChecks.get(id);
    if (!hc) return undefined;
    hc.reportGenerated = true;
    hc.reportData = generateMockReport();
    return hc;
  }
}

export const storage = new MemStorage();
