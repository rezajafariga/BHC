import type { HealthCheck } from "@shared/schema";

const SESSION_KEY = "healthcheck_session_id";

export function getSessionId(): string | null {
  return localStorage.getItem(SESSION_KEY);
}

export function setSessionId(id: string): void {
  localStorage.setItem(SESSION_KEY, id);
}

export async function createSession(): Promise<HealthCheck> {
  const res = await fetch("/api/health-checks", { method: "POST" });
  if (!res.ok) throw new Error("Failed to create session");
  const hc = await res.json();
  setSessionId(hc.id);
  return hc;
}

export async function getSession(id: string): Promise<HealthCheck> {
  const res = await fetch(`/api/health-checks/${id}`);
  if (!res.ok) throw new Error("Failed to get session");
  return res.json();
}

export async function connectCRA(id: string): Promise<HealthCheck> {
  const res = await fetch(`/api/health-checks/${id}/connect-cra`, { method: "POST" });
  if (!res.ok) throw new Error("Failed to connect CRA");
  return res.json();
}

export async function connectQB(id: string): Promise<HealthCheck> {
  const res = await fetch(`/api/health-checks/${id}/connect-qb`, { method: "POST" });
  if (!res.ok) throw new Error("Failed to connect QuickBooks");
  return res.json();
}

export async function generateReport(id: string): Promise<HealthCheck> {
  const res = await fetch(`/api/health-checks/${id}/generate-report`, { method: "POST" });
  if (!res.ok) throw new Error("Failed to generate report");
  return res.json();
}
