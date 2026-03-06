import { pgTable, text, varchar, integer, boolean, jsonb } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";
import { sql } from "drizzle-orm";

export const healthChecks = pgTable("health_checks", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  craConnected: boolean("cra_connected").notNull().default(false),
  qbConnected: boolean("qb_connected").notNull().default(false),
  currentStep: integer("current_step").notNull().default(0),
  reportGenerated: boolean("report_generated").notNull().default(false),
  reportData: jsonb("report_data"),
});

export const insertHealthCheckSchema = createInsertSchema(healthChecks).omit({
  id: true,
});

export type InsertHealthCheck = z.infer<typeof insertHealthCheckSchema>;
export type HealthCheck = typeof healthChecks.$inferSelect;

export const reportDataSchema = z.object({
  healthScore: z.number(),
  cashFlowRisk: z.object({
    level: z.enum(["low", "medium", "high"]),
    overdueAmount: z.number(),
    description: z.string(),
  }),
  taxSavings: z.object({
    estimatedAmount: z.number(),
    description: z.string(),
  }),
  profitability: z.array(z.object({
    name: z.string(),
    revenue: z.number(),
    expenses: z.number(),
  })),
  growthOpportunities: z.array(z.object({
    title: z.string(),
    description: z.string(),
  })),
});

export type ReportData = z.infer<typeof reportDataSchema>;
