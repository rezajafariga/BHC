import { pgTable, text, varchar, integer, boolean, jsonb, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";
import { sql } from "drizzle-orm";

export const healthCheckUsers = pgTable("health_check_users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  email: text("email").notNull(),
  companyName: text("company_name").notNull(),
  startTime: timestamp("start_time").notNull().defaultNow(),
  currentStep: text("current_step").notNull().default("started"),
  completed: boolean("completed").notNull().default(false),
  craConnected: boolean("cra_connected").notNull().default(false),
  qbConnected: boolean("qb_connected").notNull().default(false),
  reportData: jsonb("report_data"),
});

export const insertHealthCheckUserSchema = createInsertSchema(healthCheckUsers).pick({
  name: true,
  email: true,
  companyName: true,
});

export type InsertHealthCheckUser = z.infer<typeof insertHealthCheckUserSchema>;
export type HealthCheckUser = typeof healthCheckUsers.$inferSelect;

export const reportDataSchema = z.object({
  healthScore: z.number(),
  cashRecovery: z.object({
    totalRecoverable: z.number(),
    items: z.array(z.object({
      category: z.string(),
      amount: z.number(),
    })),
  }),
  cashLeaks: z.object({
    totalLeaking: z.number(),
    items: z.array(z.object({
      category: z.string(),
      amount: z.number(),
    })),
  }),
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
  futureOpportunities: z.array(z.object({
    title: z.string(),
    description: z.string(),
  })),
});

export type ReportData = z.infer<typeof reportDataSchema>;
