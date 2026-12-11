import { serverFetch } from "@/lib/core/server";
import { demoRows } from "@/lib/demo-data";
import type { ApiResult, Row } from "@/lib/types";
export async function getProduction(): Promise<ApiResult<Row[]>> {
  const data = await serverFetch<Row[] | { data: Row[] }>("/api/production");
  if (data) return { data: Array.isArray(data) ? data : data.data, demo: false };
  return { data: demoRows.production, demo: true };
}
