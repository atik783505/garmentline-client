import ResourceList from "@/components/Dashboard/ResourceList";
import { DefectEntryForm } from "@/components/Dashboard/EntryForm";
import { getDefects } from "@/lib/api/defects";
import { createDefect } from "@/lib/actions/defects";

export default async function DefectsPage() {
  const { data, demo } = await getDefects();
  return (
    <div className="space-y-6">
      <DefectEntryForm action={createDefect} />
      <ResourceList title="Defect summary / ত্রুটির সারসংক্ষেপ" rows={data} demo={demo} />
    </div>
  );
}
