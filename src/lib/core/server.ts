import { getToken } from "./session";
export const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL ?? "http://localhost:5000";
/** Returns parsed JSON, or null when backend is unreachable / errors (caller falls back to demo data). */
export async function serverFetch<T>(path: string, requireAuth = true): Promise<T | null> {
  try {
    const token = requireAuth ? await getToken() : null;
    const res = await fetch(`${BASE_URL}${path}`, {
      headers: token ? { Authorization: `Bearer ${token}` } : {},
      cache: "no-store", signal: AbortSignal.timeout(3500),
    });
    if (!res.ok) return null;
    return (await res.json()) as T;
  } catch { return null; }
}
export async function serverMutation<T>(path: string, data: unknown, method = "POST"): Promise<T | null> {
  try {
    const token = await getToken();
    const res = await fetch(`${BASE_URL}${path}`, {
      method, headers: { "Content-Type": "application/json", ...(token ? { Authorization: `Bearer ${token}` } : {}) },
      body: JSON.stringify(data), signal: AbortSignal.timeout(5000),
    });
    if (!res.ok) return null;
    return (await res.json()) as T;
  } catch { return null; }
}
