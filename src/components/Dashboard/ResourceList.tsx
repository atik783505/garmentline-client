import type { Row } from "@/lib/types";
export default function ResourceList({ title, rows, demo }: { title: string; rows: Row[]; demo: boolean }) {
  const cols = rows.length ? Object.keys(rows[0]) : [];
  return <section className="card overflow-x-auto">
    <div className="flex items-center gap-3"><h2 className="text-xl font-extrabold">{title}</h2>
    {demo && <span className="rounded-full px-3 py-1 text-xs font-bold" style={{background:"var(--accent-soft)",color:"var(--accent-dark)"}}>Demo data</span>}</div>
    {rows.length === 0 ? <p className="mt-3 text-sm">No records yet.</p> : <table className="mt-4 w-full text-left text-sm">
      <thead><tr>{cols.map(c=><th key={c} className="border-b px-2 py-2" style={{borderColor:"var(--border-color)"}}>{c}</th>)}</tr></thead>
      <tbody>{rows.map((r,i)=><tr key={i}>{cols.map(c=><td key={c} className="border-b px-2 py-2" style={{borderColor:"var(--border-color)"}}>{String(r[c] ?? "")}</td>)}</tr>)}</tbody>
    </table>}
  </section>;
}
