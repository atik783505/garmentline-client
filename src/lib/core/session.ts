import { cookies } from "next/headers";
import type { User } from "@/lib/types";
export async function getToken(): Promise<string | null> {
  return (await cookies()).get("garmentline_token")?.value ?? null;
}
export async function getSessionData(): Promise<User | null> {
  const raw = (await cookies()).get("garmentline_user")?.value;
  if (!raw) return null;
  try { return JSON.parse(decodeURIComponent(raw)) as User; } catch { return null; }
}
