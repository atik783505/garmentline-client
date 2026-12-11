import RiskList from "@/components/Dashboard/RiskList";
import { getRisk } from "@/lib/api/risk";
export default async function RiskPage() {
  const { data, demo } = await getRisk();
  return <RiskList risks={data} demo={demo} />;
}
