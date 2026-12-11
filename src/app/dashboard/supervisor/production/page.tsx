import ResourceList from "@/components/Dashboard/ResourceList";
import EntryForm from "@/components/Dashboard/EntryForm";
import { getProduction } from "@/lib/api/production";
import { createProduction } from "@/lib/actions/production";
export default async function ProductionPage() {
  const { data, demo } = await getProduction();
  return <div className="space-y-6">
    <EntryForm title="Hourly production entry — add" submitLabel="Save" action={createProduction} fields={[{"name": "line", "label": "Line", "options": ["Line 1", "Line 2", "Line 3", "Line 4", "Line 5", "Line 6"]}, {"name": "hour", "label": "Hour", "options": ["8-9am", "9-10am", "10-11am", "11am-12pm", "12-1pm", "2-3pm", "3-4pm", "4-5pm", "5-6pm"]}, {"name": "target", "label": "Hourly target (pcs)", "type": "number"}, {"name": "actual", "label": "Actual produced (pcs)", "type": "number"}]} />
    <ResourceList title="Hourly production entry" rows={data} demo={demo} />
  </div>;
}
