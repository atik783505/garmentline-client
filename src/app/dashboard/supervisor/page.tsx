import DashboardOverview from "@/components/Dashboard/DashboardOverview";
import { getDashboard } from "@/lib/api/dashboard";
export default async function SupervisorPage() {
  const { data, demo } = await getDashboard();
  return <DashboardOverview data={data} demo={demo} role="supervisor" />;
}
