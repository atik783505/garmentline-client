import ResourceList from "@/components/Dashboard/ResourceList";
import { getReports } from "@/lib/api/reports";

export default async function ReportsPage() {
  const { data, demo } = await getReports();
  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-2xl font-extrabold tracking-tight sm:text-[28px]">Reports / রিপোর্ট</h1>
        <p className="mt-1 text-sm muted">Production, efficiency, DHU and shipment risk — filter by period, export CSV or print.</p>
      </div>
      <ResourceList title="Factory reports" rows={data} demo={demo} reports />
    </div>
  );
}
