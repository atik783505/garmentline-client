import DashboardOverview from "@/components/Dashboard/DashboardOverview";
import { getDashboard } from "@/lib/api/dashboard";
export default async function ManagerPage() {
  const { data, demo } = await getDashboard();
  return <DashboardOverview data={data} demo={demo} role="manager" />;
}
