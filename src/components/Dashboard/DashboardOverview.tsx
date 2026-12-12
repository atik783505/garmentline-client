import Link from "next/link";
import { FiArrowRight } from "react-icons/fi";
import type { DashboardData } from "@/lib/types";
import { DemoBadge, KpiCard, ProgressBar, SectionCard, StatusBadge, bandColor } from "./DashboardUi";

const roleQuestion: Record<string, string> = {
  owner: "Factory thik pothe ache to? Taka kothay noshto hocche?",
  manager: "Kon line-e ekhon lok ba style bodlate hobe?",
  supervisor: "Ei ghontay koto holo? 30 second-e entry din.",
  qc: "Kon defect beshi, rework koto baki?",
  hr: "Aj koto jon present, kon line-e lok kom?",
  merchandiser: "Kon order shipment miss korbe, ki korle bachbe?",
};
const quickAction: Record<string, [string, string]> = {
  owner: ["View reports", "/dashboard/owner/reports"],
  manager: ["Open line board", "/dashboard/manager/lines"],
  supervisor: ["Hourly entry / এন্ট্রি দিন", "/dashboard/supervisor/production"],
  qc: ["Defect entry / ত্রুটি এন্ট্রি", "/dashboard/qc/defects"],
  hr: ["Attendance entry", "/dashboard/hr/attendance"],
  merchandiser: ["Shipment risk / ঝুঁকি দেখুন", "/dashboard/merchandiser/risk"],
};

export default function DashboardOverview({ data, demo, role }: { data: DashboardData; demo: boolean; role: string }) {
  const maxHourly = Math.max(...data.hourly.map((h) => Math.max(h.target, h.actual)), 1);
  const maxDefect = Math.max(...data.defects.map((d) => d.count), 1);
  const sortedRisks = [...data.risks].sort((a, b) => ({ high: 0, medium: 1, low: 2 }[a.level] - { high: 0, medium: 1, low: 2 }[b.level]));
  // Design KPI order: Efficiency · Production · Orders at risk · DHU, then the rest.
  const order = ["efficiency", "production", "risk", "dhu", "present", "downtime"];
  const kpis = [...data.kpis].sort((a, b) => {
    const rank = (label: string) => { const i = order.findIndex((k) => label.toLowerCase().includes(k)); return i === -1 ? 99 : i; };
    return rank(a.label) - rank(b.label);
  });
  const [actionLabel, actionHref] = quickAction[role] ?? quickAction.owner;

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-2xl font-extrabold capitalize tracking-tight sm:text-[28px]">{role} dashboard</h1>
          <p className="mt-1 text-sm muted">{data.factory} · {data.date}</p>
          <p className="bn mt-1 font-semibold" style={{ color: "var(--brand)" }}>{roleQuestion[role] ?? ""}</p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <DemoBadge demo={demo} />
          <Link href={actionHref} className="btn-primary !min-h-10 !px-4 !py-2 text-sm">{actionLabel} <FiArrowRight aria-hidden /></Link>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3 sm:gap-4 xl:grid-cols-4">
        {kpis.slice(0, 4).map((k) => (
          <KpiCard key={k.label} label={k.label} value={k.value} sub={k.sub} accent={k.label.toLowerCase().includes("risk") && k.value !== "0"} />
        ))}
      </div>
      {kpis.length > 4 && (
        <div className="grid gap-3 sm:grid-cols-2 sm:gap-4">
          {kpis.slice(4).map((k) => (
            <div key={k.label} className="card flex items-center justify-between gap-4 !py-4">
              <div><p className="kpi-label">{k.label}</p><p className="mt-1 text-sm muted">{k.sub}</p></div>
              <p className="text-2xl font-extrabold">{k.value}</p>
            </div>
          ))}
        </div>
      )}

      {(role === "manager" || role === "supervisor") && (
        <SectionCard title="Line board / লাইন বোর্ড" sub="Style, workers, hourly pace and status per line">
          <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
            {data.lines.map((l) => (
              <div key={l.id} className="rounded-xl border p-4" style={{ borderColor: "var(--border-color)" }}>
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <p className="font-extrabold">{l.name}</p>
                    <p className="text-xs muted">{l.style}</p>
                  </div>
                  <StatusBadge value={l.status} />
                </div>
                <p className="mt-3 text-3xl font-extrabold" style={{ color: bandColor(l.efficiency) }}>{l.efficiency}%</p>
                <div className="mt-2"><ProgressBar percent={l.efficiency} caption={`${l.produced.toLocaleString()} / ${l.target.toLocaleString()} pcs · ${l.workers} workers · ${l.defects} defects`} /></div>
              </div>
            ))}
          </div>
        </SectionCard>
      )}

      <div className="grid gap-5 xl:grid-cols-12">
        <SectionCard title="Line efficiency / লাইন দক্ষতা" sub="Target 75% · amber = watch, red = act now" className="xl:col-span-5">
          <div className="space-y-4">
            {data.lines.map((l) => (
              <div key={l.id}>
                <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
                  <span className="font-semibold">{l.name} <span className="font-normal muted">· {l.style}</span></span>
                  <span className="flex items-center gap-2">
                    <span className="muted">{l.produced.toLocaleString()}/{l.target.toLocaleString()} pcs</span>
                    <strong style={{ color: bandColor(l.efficiency) }}>{l.efficiency}%</strong>
                    <StatusBadge value={l.status} />
                  </span>
                </div>
                <div className="relative mt-1.5">
                  <ProgressBar percent={l.efficiency} />
                  <span aria-hidden className="absolute -top-0.5 h-3.5 w-0.5 bg-black/50" style={{ left: "75%" }} title="Target 75%" />
                </div>
              </div>
            ))}
          </div>
          <p className="mt-3 text-xs muted">Black mark = 75% target</p>
        </SectionCard>

        <SectionCard title="Hourly target vs actual" sub="Pcs per hour, all lines · ঘণ্টার লক্ষ্য বনাম প্রকৃত" className="xl:col-span-4">
          <div className="flex h-52 items-end gap-1.5 sm:gap-2">
            {data.hourly.map((h) => {
              const pct = h.target ? Math.round((h.actual / h.target) * 100) : 0;
              return (
                <div key={h.hour} className="flex min-w-0 flex-1 flex-col items-center gap-1.5">
                  <span className="text-[10px] font-bold" style={{ color: bandColor(pct) }}>{pct}%</span>
                  <div className="flex w-full items-end justify-center gap-0.5" style={{ height: 150 }}>
                    <div title={`Target ${h.target.toLocaleString()} pcs`} className="w-[42%] rounded-t" style={{ height: `${(h.target / maxHourly) * 150}px`, background: "var(--surface-muted)", border: "1px dashed var(--border-color)" }} />
                    <div title={`Actual ${h.actual.toLocaleString()} pcs`} className="w-[42%] rounded-t" style={{ height: `${(h.actual / maxHourly) * 150}px`, background: bandColor(pct) }} />
                  </div>
                  <span className="text-[11px] muted">{h.hour}</span>
                </div>
              );
            })}
          </div>
          <p className="mt-3 flex flex-wrap gap-4 text-xs muted">
            <span><span className="mr-1 inline-block h-2.5 w-2.5 rounded-sm align-middle" style={{ background: "var(--brand)" }} /> Actual</span>
            <span><span className="mr-1 inline-block h-2.5 w-2.5 rounded-sm border border-dashed align-middle" style={{ background: "var(--surface-muted)", borderColor: "var(--border-color)" }} /> Target</span>
          </p>
        </SectionCard>

        <SectionCard title="Shipment risk / শিপমেন্ট ঝুঁকি" sub="Critical first — action today" className="xl:col-span-3">
          {sortedRisks.length === 0 ? (
            <p className="text-sm muted">No shipment risk. / কোনো ঝুঁকি নেই।</p>
          ) : (
            <div className="space-y-3">
              {sortedRisks.map((r) => (
                <div key={r.id} className="rounded-xl p-3.5" style={{ background: r.level === "high" ? "var(--danger-soft)" : r.level === "medium" ? "var(--accent-soft)" : "var(--success-soft)" }}>
                  <div className="flex items-start justify-between gap-2">
                    <p className="font-extrabold leading-tight">{r.orderId}<span className="block text-xs font-semibold muted">{r.style} · {r.buyer}</span></p>
                    <StatusBadge value={r.level} label={r.level === "high" ? "Critical" : r.level === "medium" ? "At risk" : "On track"} />
                  </div>
                  <p className="mt-2 text-xs leading-relaxed muted">{r.reason}</p>
                  <div className="mt-2.5"><ProgressBar percent={r.progress} caption={`${r.progress}% done · shipment ${r.shipmentDate}`} /></div>
                </div>
              ))}
            </div>
          )}
        </SectionCard>
      </div>

      <div className="grid gap-5 lg:grid-cols-2">
        <SectionCard title="Today's line progress" sub="Produced vs daily target per line">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[520px] text-left text-sm">
              <thead>
                <tr className="text-xs uppercase tracking-wide muted">
                  {["Line", "Style", "Qty", "Progress", "Status"].map((h) => (
                    <th key={h} className="border-b px-2 py-2 font-bold" style={{ borderColor: "var(--border-color)" }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {data.lines.map((l) => {
                  const pct = l.target ? Math.round((l.produced / l.target) * 100) : 0;
                  return (
                    <tr key={l.id}>
                      <td className="border-b px-2 py-2.5 font-bold" style={{ borderColor: "var(--border-color)" }}>{l.name}</td>
                      <td className="border-b px-2 py-2.5 muted" style={{ borderColor: "var(--border-color)" }}>{l.style}</td>
                      <td className="border-b px-2 py-2.5" style={{ borderColor: "var(--border-color)" }}>{l.produced.toLocaleString()}/{l.target.toLocaleString()}</td>
                      <td className="min-w-[130px] border-b px-2 py-2.5" style={{ borderColor: "var(--border-color)" }}><ProgressBar percent={pct} caption={`${pct}%`} /></td>
                      <td className="border-b px-2 py-2.5" style={{ borderColor: "var(--border-color)" }}><StatusBadge value={l.status} /></td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </SectionCard>

        <SectionCard title="Defect Pareto / ত্রুটির ধরন" sub="Fix the top defect first — QC priority">
          <div className="space-y-3.5">
            {[...data.defects].sort((a, b) => b.count - a.count).map((d, i) => (
              <div key={d.type}>
                <div className="flex items-center justify-between gap-2 text-sm">
                  <span className={i === 0 ? "font-extrabold" : "font-medium"}>
                    {d.type} {i === 0 && <span className="ml-1 rounded-full px-2 py-0.5 text-[10px] font-bold uppercase" style={{ background: "var(--danger-soft)", color: "var(--danger)" }}>Top defect</span>}
                  </span>
                  <span className="muted">{d.count} ({d.percent}%)</span>
                </div>
                <div className="mt-1 h-3 overflow-hidden rounded-full" style={{ background: "var(--surface-muted)" }}>
                  <div className="h-full rounded-full" style={{ width: `${(d.count / maxDefect) * 100}%`, background: i === 0 ? "var(--danger)" : "var(--accent)" }} />
                </div>
              </div>
            ))}
          </div>
        </SectionCard>
      </div>
    </div>
  );
}
