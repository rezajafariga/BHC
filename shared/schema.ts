import { pgTable, text, varchar, integer, boolean, jsonb, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";
import { sql } from "drizzle-orm";

export const healthCheckUsers = pgTable("health_check_users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  email: text("email").notNull(),
  password: text("password").notNull(),
  name: text("name"),
  phone: text("phone"),
  businessNumber: text("business_number"),
  companyName: text("company_name"),
  startTime: timestamp("start_time").notNull().defaultNow(),
  currentStep: text("current_step").notNull().default("started"),
  completed: boolean("completed").notNull().default(false),
  craConnected: boolean("cra_connected").notNull().default(false),
  qbConnected: boolean("qb_connected").notNull().default(false),
  reportData: jsonb("report_data"),
  stepTimestamps: jsonb("step_timestamps").$type<Record<string, string>>().default({}),
});

export const adminUsers = pgTable("admin_users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
  displayName: text("display_name"),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

export const insertAdminUserSchema = createInsertSchema(adminUsers).pick({
  username: true,
  password: true,
  displayName: true,
});

export type InsertAdminUser = z.infer<typeof insertAdminUserSchema>;
export type AdminUser = typeof adminUsers.$inferSelect;

export const insertHealthCheckUserSchema = createInsertSchema(healthCheckUsers).pick({
  email: true,
});

export const updateHealthCheckUserSchema = z.object({
  name: z.string().min(1),
  phone: z.string().min(1),
  businessNumber: z.string().min(1),
  companyName: z.string().min(1),
});

export type InsertHealthCheckUser = z.infer<typeof insertHealthCheckUserSchema>;
export type UpdateHealthCheckUser = z.infer<typeof updateHealthCheckUserSchema>;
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
