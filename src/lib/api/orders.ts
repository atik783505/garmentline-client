import { serverFetch } from "@/lib/core/server";
import { demoRows } from "@/lib/demo-data";
import type { ApiResult, Row } from "@/lib/types";
export async function getOrders(): Promise<ApiResult<Row[]>> {
  const data = await serverFetch<Row[] | { data: Row[] }>("/api/orders");
  if (data) return { data: Array.isArray(data) ? data : data.data, demo: false };
  return { data: demoRows.orders, demo: true };
}
