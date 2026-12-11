import type { DashboardData } from "@/lib/types";
const riskColor = { high: "#dc2626", medium: "#d97706", low: "#059669" } as const;
export default function DashboardOverview({ data, demo, role }: { data: DashboardData; demo: boolean; role: string }) {
  const maxHourly = Math.max(...data.hourly.map(h => Math.max(h.target, h.actual)), 1);
  const maxDefect = Math.max(...data.defects.map(d => d.count), 1);
  return <div className="space-y-6">
    <div className="flex flex-wrap items-center gap-3">
      <h1 className="text-2xl font-extrabold capitalize">{role} dashboard</h1>
      <span className="text-sm" style={{color:"var(--text-muted)"}}>{data.factory} · {data.date}</span>
      {demo && <span className="rounded-full px-3 py-1 text-xs font-bold" style={{background:"var(--accent-soft)",color:"var(--accent-dark)"}}>Demo data — backend unreachable</span>}
    </div>
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {data.kpis.map(k => <div key={k.label} className="card"><p className="text-sm" style={{color:"var(--text-muted)"}}>{k.label}</p><p className="mt-1 text-3xl font-extrabold" style={{color:"var(--brand)"}}>{k.value}</p><p className="mt-1 text-sm">{k.sub}</p></div>)}
    </div>
    {data.risks.length > 0 && <section className="card"><h2 className="font-bold">⚠ Shipment risk alerts / শিপমেন্ট ঝুঁকি</h2>
      <div className="mt-3 space-y-3">{data.risks.map(r => <div key={r.id} className="rounded-xl border p-3" style={{borderColor:"var(--border-color)"}}>
        <p className="font-bold"><span style={{color:riskColor[r.level]}}>● {r.level.toUpperCase()}</span> {r.orderId} — {r.style} ({r.buyer}) · shipment {r.shipmentDate} · {r.progress}% done</p>
        <p className="text-sm" style={{color:"var(--text-muted)"}}>{r.reason}</p>
        <div className="mt-2 h-2 rounded-full" style={{background:"var(--surface-muted)"}}><div className="h-2 rounded-full" style={{width:`${r.progress}%`,background:riskColor[r.level]}}/></div>
      </div>)}</div></section>}
    <section className="card"><h2 className="font-bold">Line efficiency / লাইন দক্ষতা</h2>
      <div className="mt-4 space-y-3">{data.lines.map(l => <div key={l.id}>
        <div className="flex flex-wrap justify-between text-sm"><span className="font-semibold">{l.name} · {l.style}</span><span>{l.produced.toLocaleString()}/{l.target.toLocaleString()} pcs · {l.efficiency}% · {l.status}</span></div>
        <div className="mt-1 h-3 rounded-full" style={{background:"var(--surface-muted)"}}><div className="h-3 rounded-full" style={{width:`${Math.min(l.efficiency,100)}%`,background:l.efficiency>=75?"var(--brand)":l.efficiency>=60?"var(--accent)":"#dc2626"}}/></div>
      </div>)}</div></section>
    <div className="grid gap-6 lg:grid-cols-2">
      <section className="card"><h2 className="font-bold">Hourly production (actual vs target)</h2>
        <div className="mt-4 flex h-44 items-end gap-2">{data.hourly.map(h => <div key={h.hour} className="flex flex-1 flex-col items-center gap-1">
          <div className="flex w-full items-end justify-center gap-0.5" style={{height:140}}>
            <div title={`Target ${h.target}`} style={{height:`${(h.target/maxHourly)*140}px`,background:"var(--surface-muted)",width:"40%"}} className="rounded-t"/>
            <div title={`Actual ${h.actual}`} style={{height:`${(h.actual/maxHourly)*140}px`,background:"var(--brand)",width:"40%"}} className="rounded-t"/>
          </div><span className="text-[11px]">{h.hour}</span></div>)}</div>
        <p className="mt-2 text-xs" style={{color:"var(--text-muted)"}}>Dark = actual, light = target (pcs/hour, all lines)</p></section>
      <section className="card"><h2 className="font-bold">Defect Pareto / ত্রুটির ধরন</h2>
        <div className="mt-4 space-y-3">{data.defects.map(d => <div key={d.type}>
          <div className="flex justify-between text-sm"><span>{d.type}</span><span>{d.count} ({d.percent}%)</span></div>
          <div className="mt-1 h-3 rounded-full" style={{background:"var(--surface-muted)"}}><div className="h-3 rounded-full" style={{width:`${(d.count/maxDefect)*100}%`,background:"#dc2626"}}/></div>
        </div>)}</div></section>
    </div>
  </div>;
}
