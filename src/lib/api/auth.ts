import { getSessionData } from "@/lib/core/session";
import type { User } from "@/lib/types";
export async function getCurrentUser(): Promise<User | null> { return getSessionData(); }
