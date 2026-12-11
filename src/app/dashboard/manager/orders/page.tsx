import ResourceList from "@/components/Dashboard/ResourceList";
import EntryForm from "@/components/Dashboard/EntryForm";
import { getOrders } from "@/lib/api/orders";
import { createOrder } from "@/lib/actions/orders";
export default async function OrdersPage() {
  const { data, demo } = await getOrders();
  return <div className="space-y-6">
    <EntryForm title="Orders — add" submitLabel="Save" action={createOrder} fields={[{"name": "buyer", "label": "Buyer"}, {"name": "style", "label": "Style"}, {"name": "qty", "label": "Quantity (pcs)", "type": "number"}, {"name": "shipmentDate", "label": "Shipment date", "type": "date"}]} />
    <ResourceList title="Orders" rows={data} demo={demo} />
  </div>;
}
