import { redirect } from "next/navigation";
import { getSessionData } from "@/lib/core/session";
export default async function DashboardPage() {
  const user = await getSessionData();
  redirect(user ? `/dashboard/${user.role}` : "/auth/signin");
}
