import type { ReactNode } from "react";
import { redirect } from "next/navigation";
import { getSessionData } from "@/lib/core/session";
import DashboardSidebar, { DashboardTopBar } from "@/components/Dashboard/DashboardSidebar";

export const dynamic = "force-dynamic";

export default async function DashboardLayout({ children }: { children: ReactNode }) {
  const user = await getSessionData();
  if (!user) redirect("/auth/signin");
  return (
    <div className="flex min-h-screen flex-col md:flex-row">
      <DashboardSidebar user={user} />
      <div className="min-w-0 flex-1">
        <DashboardTopBar user={user} />
        <main className="mx-auto w-full max-w-[1440px] px-4 pb-24 pt-5 sm:px-6 md:pb-10 md:pt-6">{children}</main>
      </div>
    </div>
  );
}
