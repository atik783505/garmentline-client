import { serverFetch } from "@/lib/core/server";
import { demoRows } from "@/lib/demo-data";
import type { ApiResult, Row } from "@/lib/types";
export async function getStyles(): Promise<ApiResult<Row[]>> {
  const data = await serverFetch<Row[] | { data: Row[] }>("/api/styles");
  if (data) return { data: Array.isArray(data) ? data : data.data, demo: false };
  return { data: demoRows.styles, demo: true };
}
