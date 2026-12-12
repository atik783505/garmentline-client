"use client";
import { useState } from "react";
import toast from "react-hot-toast";
import { FiCopy, FiZap } from "react-icons/fi";
import type { RiskAlert } from "@/lib/types";
import { explainRisk } from "@/lib/actions/risk";
import { DemoBadge, EmptyState, ProgressBar, StatusBadge } from "./DashboardUi";

const levelLabel = { high: "Critical", medium: "At risk", low: "On track" } as const;
const levelBg = { high: "var(--danger-soft)", medium: "var(--accent-soft)", low: "var(--success-soft)" } as const;

function daysLeft(shipmentDate: string): string {
  const m = shipmentDate.match(/(\d+)/);
  return m ? m[1] : "—";
}

export default function RiskList({ risks, demo }: { risks: RiskAlert[]; demo: boolean }) {
  const [busy, setBusy] = useState<string | null>(null);
  const [notes, setNotes] = useState<Record<string, string>>({});
  const sorted = [...risks].sort((a, b) => ({ high: 0, medium: 1, low: 2 }[a.level] - { high: 0, medium: 1, low: 2 }[b.level]));

  async function explain(orderId: string) {
    setBusy(orderId);
    try {
      const res = await explainRisk(orderId);
      setNotes((n) => ({ ...n, [orderId]: res.message }));
    } catch { toast.error("Could not get explanation."); }
    finally { setBusy(null); }
  }

  async function copyBuyerUpdate(r: RiskAlert) {
    const text = `Update on ${r.orderId} (${r.style}): ${r.progress}% complete, shipment ${r.shipmentDate.toLowerCase()}. Status: ${levelLabel[r.level]}. ${r.reason}. We will confirm the recovery plan today.`;
    try { await navigator.clipboard.writeText(text); toast.success("Buyer update copied / কপি হয়েছে"); }
    catch { toast.error("Copy failed — select the text manually."); }
  }

  return (
    <section className="space-y-4">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-2xl font-extrabold tracking-tight sm:text-[28px]">Shipment risk / শিপমেন্ট ঝুঁকি</h1>
          <p className="bn mt-1 font-semibold" style={{ color: "var(--brand)" }}>কোন অর্ডার শিপমেন্ট মিস করবে, কী করলে বাঁচবে?</p>
        </div>
        <DemoBadge demo={demo} />
      </div>

      {sorted.length === 0 ? <EmptyState text="No shipment risk / কোনো শিপমেন্ট ঝুঁকি নেই" /> : sorted.map((r) => (
        <article key={r.id} className="card" style={{ borderLeft: `6px solid ${r.level === "high" ? "var(--danger)" : r.level === "medium" ? "var(--accent)" : "var(--success)"}` }}>
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="text-xl font-extrabold">{r.orderId} — {r.style}</h2>
                <StatusBadge value={r.level} label={levelLabel[r.level]} />
              </div>
              <p className="mt-1 text-sm muted">{r.buyer} · shipment {r.shipmentDate}</p>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed">{r.reason}</p>
            </div>
            <div className="rounded-2xl px-5 py-3 text-center" style={{ background: levelBg[r.level] }}>
              <p className="text-4xl font-extrabold leading-none">{daysLeft(r.shipmentDate)}</p>
              <p className="kpi-label mt-1">days left</p>
            </div>
          </div>

          <div className="mt-4 max-w-2xl">
            <ProgressBar percent={r.progress} caption={`${r.progress}% complete · ${100 - r.progress}% remaining`} />
          </div>

          <div className="mt-4 flex flex-wrap gap-2">
            <button disabled={busy === r.orderId} onClick={() => explain(r.orderId)} className="btn-primary !min-h-10 !px-4 !py-2 text-sm">
              <FiZap aria-hidden /> {busy === r.orderId ? "Asking AI…" : "Explain with AI / AI ব্যাখ্যা"}
            </button>
            <button onClick={() => copyBuyerUpdate(r)} className="btn-outline !min-h-10 !px-4 !py-2 text-sm">
              <FiCopy aria-hidden /> Copy buyer update
            </button>
          </div>

          {notes[r.orderId] && (
            <div className="mt-4 rounded-xl p-4 text-sm leading-relaxed" style={{ background: "var(--brand-soft)" }}>
              <p className="mb-1 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wide" style={{ color: "var(--brand)" }}>
                <FiZap aria-hidden /> AI explanation · rule-based risk calculation
              </p>
              {notes[r.orderId]}
            </div>
          )}
        </article>
      ))}
    </section>
  );
}
