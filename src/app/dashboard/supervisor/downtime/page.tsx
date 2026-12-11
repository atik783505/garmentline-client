import ResourceList from "@/components/Dashboard/ResourceList";
import EntryForm from "@/components/Dashboard/EntryForm";
import { getDowntime } from "@/lib/api/downtime";
import { createDowntime } from "@/lib/actions/downtime";
export default async function DowntimePage() {
  const { data, demo } = await getDowntime();
  return <div className="space-y-6">
    <EntryForm title="Downtime entry — add" submitLabel="Save" action={createDowntime} fields={[{"name": "line", "label": "Line", "options": ["Line 1", "Line 2", "Line 3", "Line 4", "Line 5", "Line 6"]}, {"name": "reason", "label": "Reason", "options": ["Machine fault", "Waiting for trims", "Waiting for fabric", "Power failure", "Operator absent", "Other"]}, {"name": "minutes", "label": "Minutes lost", "type": "number"}]} />
    <ResourceList title="Downtime entry" rows={data} demo={demo} />
  </div>;
}
