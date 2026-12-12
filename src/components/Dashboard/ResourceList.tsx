"use client";
import { useMemo, useState } from "react";
import { FiDownload, FiPrinter, FiSearch } from "react-icons/fi";
import type { Row } from "@/lib/types";
import { DemoBadge, EmptyState, ProgressBar, StatusBadge } from "./DashboardUi";

function Cell({ col, value }: { col: string; value: string | number | undefined }) {
  const text = String(value ?? "");
  if (/status/i.test(col) && text) return <StatusBadge value={text} />;
  if (/progress|efficiency/i.test(col) && /%$/.test(text.trim())) {
    const pct = parseFloat(text);
    if (!Number.isNaN(pct)) return <div className="min-w-[110px]"><ProgressBar percent={pct} caption={text} /></div>;
  }
  return <>{text}</>;
}

export default function ResourceList({ title, rows, demo, reports = false }: {
  title: string; rows: Row[]; demo: boolean; reports?: boolean;
}) {
  const [query, setQuery] = useState("");
  const [period, setPeriod] = useState("All");
  const cols = rows.length ? Object.keys(rows[0]) : [];
  const periods = useMemo(
    () => ["All", ...Array.from(new Set(rows.map((r) => String(r.Period ?? "")).filter(Boolean)))],
    [rows],
  );
  const filtered = rows.filter((r) => {
    const matchesQuery = !query || Object.values(r).join(" ").toLowerCase().includes(query.toLowerCase());
    const matchesPeriod = period === "All" || String(r.Period ?? "") === period;
    return matchesQuery && matchesPeriod;
  });

  function exportCsv() {
    const esc = (v: string | number | undefined) => `"${String(v ?? "").replace(/"/g, '""')}"`;
    const csv = [cols.join(","), ...filtered.map((r) => cols.map((c) => esc(r[c])).join(","))].join("\n");
    const url = URL.createObjectURL(new Blob([csv], { type: "text/csv;charset=utf-8" }));
    const a = document.createElement("a");
    a.href = url;
    a.download = `${title.toLowerCase().replace(/[^a-z0-9]+/g, "-")}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  }

  return (
    <section className="card">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-3">
          <h2 className="text-lg font-extrabold sm:text-xl">{title}</h2>
          <DemoBadge demo={demo} />
        </div>
        <div className="no-print flex flex-wrap items-center gap-2">
          {reports && periods.length > 1 && (
            <div className="flex rounded-full border p-0.5" style={{ borderColor: "var(--border-color)" }} role="group" aria-label="Report period">
              {periods.map((p) => (
                <button key={p} type="button" onClick={() => setPeriod(p)} aria-pressed={period === p}
                  className="rounded-full px-3 py-1.5 text-xs font-bold"
                  style={period === p ? { background: "var(--brand)", color: "#fff" } : { color: "var(--text-muted)" }}>
                  {p}
                </button>
              ))}
            </div>
          )}
          <label className="relative">
            <span className="sr-only">Search {title}</span>
            <FiSearch aria-hidden className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 muted" />
            <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search…"
              className="input !min-h-10 !w-44 !rounded-full !pl-9 !text-sm" />
          </label>
          {reports && (
            <>
              <button type="button" onClick={exportCsv} className="btn-outline !min-h-10 !px-4 !py-2 text-sm"><FiDownload aria-hidden /> CSV</button>
              <button type="button" onClick={() => window.print()} className="btn-outline !min-h-10 !px-4 !py-2 text-sm"><FiPrinter aria-hidden /> Print</button>
            </>
          )}
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="mt-4"><EmptyState text={query ? "No matching records / মিল পাওয়া যায়নি" : undefined} /></div>
      ) : (
        <>
          {/* Desktop table */}
          <div className="mt-4 hidden overflow-x-auto md:block">
            <table className="w-full min-w-[560px] text-left text-sm">
              <thead>
                <tr className="text-xs uppercase tracking-wide muted" style={{ background: "var(--surface-muted)" }}>
                  {cols.map((c) => <th key={c} className="px-3 py-2.5 font-bold first:rounded-l-xl last:rounded-r-xl">{c}</th>)}
                </tr>
              </thead>
              <tbody>
                {filtered.map((r, i) => (
                  <tr key={i} className="hover:bg-black/[0.02]">
                    {cols.map((c, j) => (
                      <td key={c} className={`border-b px-3 py-2.5 ${j === 0 ? "font-bold" : ""}`} style={{ borderColor: "var(--border-color)" }}>
                        <Cell col={c} value={r[c]} />
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {/* Mobile cards */}
          <div className="mt-4 space-y-3 md:hidden">
            {filtered.map((r, i) => (
              <div key={i} className="rounded-xl border p-3.5" style={{ borderColor: "var(--border-color)" }}>
                {cols.map((c, j) => (
                  <div key={c} className={`flex items-center justify-between gap-3 py-1 text-sm ${j === 0 ? "text-base font-extrabold" : ""}`}>
                    <span className="kpi-label shrink-0">{c}</span>
                    <span className="min-w-0 text-right"><Cell col={c} value={r[c]} /></span>
                  </div>
                ))}
              </div>
            ))}
          </div>
          <p className="mt-3 text-xs muted">{filtered.length} record{filtered.length === 1 ? "" : "s"}{demo ? " · Demo data" : ""}</p>
        </>
      )}
    </section>
  );
}
