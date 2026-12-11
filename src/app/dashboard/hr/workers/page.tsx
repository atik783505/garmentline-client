import ResourceList from "@/components/Dashboard/ResourceList";
import EntryForm from "@/components/Dashboard/EntryForm";
import { getWorkers } from "@/lib/api/workers";
import { createWorker } from "@/lib/actions/workers";
export default async function WorkersPage() {
  const { data, demo } = await getWorkers();
  return <div className="space-y-6">
    <EntryForm title="Workers — add" submitLabel="Save" action={createWorker} fields={[{"name": "name", "label": "Worker name"}, {"name": "line", "label": "Line", "options": ["Line 1", "Line 2", "Line 3", "Line 4", "Line 5", "Line 6"]}, {"name": "operation", "label": "Operation"}, {"name": "grade", "label": "Grade", "options": ["A", "B", "C"]}]} />
    <ResourceList title="Workers" rows={data} demo={demo} />
  </div>;
}
