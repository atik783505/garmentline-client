import { serverFetch } from "@/lib/core/server";
import { demoRisk } from "@/lib/demo-data";
import type { ApiResult, RiskAlert } from "@/lib/types";
export async function getRisk(): Promise<ApiResult<RiskAlert[]>> {
  const data = await serverFetch<RiskAlert[] | { data: RiskAlert[] }>("/api/risk");
  if (data) return { data: Array.isArray(data) ? data : data.data, demo: false };
  return { data: demoRisk, demo: true };
}
