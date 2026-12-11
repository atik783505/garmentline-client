import ResourceList from "@/components/Dashboard/ResourceList";
import EntryForm from "@/components/Dashboard/EntryForm";
import { getBuyers } from "@/lib/api/buyers";
import { createBuyer } from "@/lib/actions/buyers";
export default async function BuyersPage() {
  const { data, demo } = await getBuyers();
  return <div className="space-y-6">
    <EntryForm title="Buyers — add" submitLabel="Save" action={createBuyer} fields={[{"name": "name", "label": "Buyer name"}, {"name": "country", "label": "Country"}, {"name": "terms", "label": "Payment terms", "placeholder": "LC 60 days"}]} />
    <ResourceList title="Buyers" rows={data} demo={demo} />
  </div>;
}
