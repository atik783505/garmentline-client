import ResourceList from "@/components/Dashboard/ResourceList";
import EntryForm from "@/components/Dashboard/EntryForm";
import { getDefects } from "@/lib/api/defects";
import { createDefect } from "@/lib/actions/defects";
export default async function DefectsPage() {
  const { data, demo } = await getDefects();
  return <div className="space-y-6">
    <EntryForm title="Defect entry (inline QC) — add" submitLabel="Save" action={createDefect} fields={[{"name": "line", "label": "Line", "options": ["Line 1", "Line 2", "Line 3", "Line 4", "Line 5", "Line 6"]}, {"name": "type", "label": "Defect type", "options": ["Broken stitch", "Skip stitch", "Oil spot", "Uneven seam", "Measurement", "Hole", "Other"]}, {"name": "count", "label": "Defect count", "type": "number"}, {"name": "checked", "label": "Pieces checked", "type": "number"}]} />
    <ResourceList title="Defect entry (inline QC)" rows={data} demo={demo} />
  </div>;
}
