import type { HealthCheckUser } from "@shared/schema";

const SESSION_KEY = "healthcheck_session_id";
const ADMIN_TOKEN_KEY = "admin_token";

export function getSessionId(): string | null {
  return localStorage.getItem(SESSION_KEY);
}

export function setSessionId(id: string): void {
  localStorage.setItem(SESSION_KEY, id);
}

export function clearSession(): void {
  localStorage.removeItem(SESSION_KEY);
}

function getAdminToken(): string | null {
  return localStorage.getItem(ADMIN_TOKEN_KEY);
}

function setAdminToken(token: string): void {
  localStorage.setItem(ADMIN_TOKEN_KEY, token);
}

function clearAdminToken(): void {
  localStorage.removeItem(ADMIN_TOKEN_KEY);
}

function adminHeaders(): Record<string, string> {
  const token = getAdminToken();
  return token ? { Authorization: `Bearer ${token}` } : {};
}

export async function createSession(data: { email: string }): Promise<HealthCheckUser> {
  const res = await fetch("/api/health-checks", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error("Failed to create session");
  const user = await res.json();
  setSessionId(user.id);
  return user;
}

export async function updateUserDetails(id: string, data: { name: string; phone: string; businessNumber: string; companyName: string }): Promise<HealthCheckUser> {
  const res = await fetch(`/api/health-checks/${id}/details`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error("Failed to update details");
  return res.json();
}

export async function getSession(id: string): Promise<HealthCheckUser> {
  const res = await fetch(`/api/health-checks/${id}`);
  if (!res.ok) throw new Error("Failed to get session");
  return res.json();
}

export async function connectCRA(id: string): Promise<HealthCheckUser> {
  const res = await fetch(`/api/health-checks/${id}/connect-cra`, { method: "POST" });
  if (!res.ok) throw new Error("Failed to connect CRA");
  return res.json();
}

export async function connectQB(id: string): Promise<HealthCheckUser> {
  const res = await fetch(`/api/health-checks/${id}/connect-qb`, { method: "POST" });
  if (!res.ok) throw new Error("Failed to connect QuickBooks");
  return res.json();
}

export async function generateReport(id: string): Promise<HealthCheckUser> {
  const res = await fetch(`/api/health-checks/${id}/generate-report`, { method: "POST" });
  if (!res.ok) throw new Error("Failed to generate report");
  return res.json();
}

export async function adminLogin(username: string, password: string): Promise<boolean> {
  const res = await fetch("/api/admin/login", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ username, password }),
  });
  if (!res.ok) return false;
  const data = await res.json();
  if (data.token) {
    setAdminToken(data.token);
  }
  return true;
}

export async function adminLogout(): Promise<void> {
  await fetch("/api/admin/logout", {
    method: "POST",
    headers: adminHeaders(),
  });
  clearAdminToken();
}

export async function checkAdminAuth(): Promise<boolean> {
  const token = getAdminToken();
  if (!token) return false;
  const res = await fetch("/api/admin/me", {
    headers: adminHeaders(),
  });
  if (!res.ok) {
    clearAdminToken();
    return false;
  }
  return true;
}

export async function getAdminUsers(): Promise<HealthCheckUser[]> {
  const res = await fetch("/api/admin/users", {
    headers: adminHeaders(),
  });
  if (!res.ok) throw new Error("Not authorized");
  return res.json();
}

export type AdminUserInfo = { id: string; username: string; displayName: string | null; createdAt: string };

export async function getAdminList(): Promise<AdminUserInfo[]> {
  const res = await fetch("/api/admin/admins", {
    headers: adminHeaders(),
  });
  if (!res.ok) throw new Error("Not authorized");
  return res.json();
}

export async function createAdminUser(data: { username: string; password: string; displayName?: string }): Promise<AdminUserInfo> {
  const res = await fetch("/api/admin/admins", {
    method: "POST",
    headers: { "Content-Type": "application/json", ...adminHeaders() },
    body: JSON.stringify(data),
  });
  if (res.status === 409) throw new Error("Username already exists");
  if (!res.ok) throw new Error("Failed to create admin");
  return res.json();
}

export async function deleteAdminUser(id: string): Promise<void> {
  const res = await fetch(`/api/admin/admins/${id}`, {
    method: "DELETE",
    headers: adminHeaders(),
  });
  if (res.status === 400) throw new Error("Cannot delete the last admin");
  if (!res.ok) throw new Error("Failed to delete admin");
}
