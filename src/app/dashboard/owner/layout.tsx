import type { ReactNode } from "react";
import { redirect } from "next/navigation";
import { getSessionData } from "@/lib/core/session";
export default async function OwnerLayout({ children }: { children: ReactNode }) {
  const user = await getSessionData();
  if (!user) redirect("/auth/signin");
  // Role guard: own role only; owner/manager may view other role areas.
  const allowed: string[] = ["owner", "owner", "manager"];
  if (!allowed.includes(user.role)) redirect("/unauthorized");
  return <>{children}</>;
}
