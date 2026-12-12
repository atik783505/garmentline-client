import ResourceList from "@/components/Dashboard/ResourceList";
import { ProductionEntryForm } from "@/components/Dashboard/EntryForm";
import { getProduction } from "@/lib/api/production";
import { createProduction } from "@/lib/actions/production";

export default async function ProductionPage() {
  const { data, demo } = await getProduction();
  return (
    <div className="space-y-6">
      <ProductionEntryForm action={createProduction} />
      <ResourceList title="Today's hourly production / আজকের ঘণ্টার উৎপাদন" rows={data} demo={demo} />
    </div>
  );
}
