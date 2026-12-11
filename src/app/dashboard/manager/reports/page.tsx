import ResourceList from "@/components/Dashboard/ResourceList";
import { getReports } from "@/lib/api/reports";
export default async function ReportsPage() {
  const { data, demo } = await getReports();
  return <ResourceList title="Reports" rows={data} demo={demo} />;
}
