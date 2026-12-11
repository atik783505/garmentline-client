import ResourceList from "@/components/Dashboard/ResourceList";
import EntryForm from "@/components/Dashboard/EntryForm";
import { getLines } from "@/lib/api/lines";
import { createLine } from "@/lib/actions/lines";
export default async function LinesPage() {
  const { data, demo } = await getLines();
  return <div className="space-y-6">
    <EntryForm title="Sewing lines — add" submitLabel="Save" action={createLine} fields={[{"name": "name", "label": "Line name", "placeholder": "Line 7"}, {"name": "workers", "label": "Workers", "type": "number"}, {"name": "target", "label": "Daily target (pcs)", "type": "number"}]} />
    <ResourceList title="Sewing lines" rows={data} demo={demo} />
  </div>;
}
