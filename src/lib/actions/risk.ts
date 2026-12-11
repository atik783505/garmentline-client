"use server";
import { serverMutation } from "@/lib/core/server";
import { demoRisk } from "@/lib/demo-data";
import type { ActionResult } from "@/lib/types";
export async function explainRisk(orderId: string): Promise<ActionResult> {
  const res = await serverMutation<{ explanation?: string; data?: { explanation?: string } }>("/api/risk/explain", { orderId });
  if (res) return { success: true, message: res.explanation ?? res.data?.explanation ?? "Explanation received.", data: res };
  const r = demoRisk.find((x) => x.orderId === orderId);
  return { success: true, demo: true, message: r
    ? `Demo explanation: ${r.orderId} is ${r.level} risk — ${r.reason}. Suggested: add overtime on the bottleneck line, move 2 operators from an on-track line, and confirm finishing capacity today.`
    : "Demo explanation: no demo risk found for this order." };
}
