"use server";
import { revalidatePath } from "next/cache";
import { serverMutation } from "@/lib/core/server";
import type { ActionResult } from "@/lib/types";
export async function createProduction(payload: Record<string, string>): Promise<ActionResult> {
  const res = await serverMutation("/api/production", payload);
  revalidatePath("/dashboard", "layout");
  return res
    ? { success: true, message: "Saved.", data: res }
    : { success: true, demo: true, message: "Demo data mode: backend unreachable, entry kept in UI only (not persisted)." };
}
