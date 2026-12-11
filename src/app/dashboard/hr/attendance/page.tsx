import ResourceList from "@/components/Dashboard/ResourceList";
import EntryForm from "@/components/Dashboard/EntryForm";
import { getAttendance } from "@/lib/api/attendance";
import { createAttendance } from "@/lib/actions/attendance";
export default async function AttendancePage() {
  const { data, demo } = await getAttendance();
  return <div className="space-y-6">
    <EntryForm title="Daily attendance — add" submitLabel="Save" action={createAttendance} fields={[{"name": "line", "label": "Line", "options": ["Line 1", "Line 2", "Line 3", "Line 4", "Line 5", "Line 6"]}, {"name": "present", "label": "Present", "type": "number"}, {"name": "absent", "label": "Absent", "type": "number"}, {"name": "late", "label": "Late", "type": "number"}]} />
    <ResourceList title="Daily attendance" rows={data} demo={demo} />
  </div>;
}
