import { serverFetch } from "@/lib/core/server";
import { demoDashboard } from "@/lib/demo-data";
import type { ApiResult, DashboardData } from "@/lib/types";
export async function getDashboard(): Promise<ApiResult<DashboardData>> {
  const data = await serverFetch<DashboardData | { data: DashboardData }>("/api/dashboard");
  if (data) return { data: "data" in data ? data.data : data, demo: false };
  return { data: demoDashboard, demo: true };
}
