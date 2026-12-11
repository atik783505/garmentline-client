import type { ReactNode } from "react";
import { redirect } from "next/navigation";
import { getSessionData } from "@/lib/core/session";
import DashboardSidebar from "@/components/Dashboard/DashboardSidebar";
export const dynamic = "force-dynamic";
export default async function DashboardLayout({ children }: { children: ReactNode }) {
  const user = await getSessionData();
  if (!user) redirect("/auth/signin");
  return <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-8 md:flex-row">
    <DashboardSidebar user={user} /><main className="min-w-0 flex-1">{children}</main>
  </div>;
}
