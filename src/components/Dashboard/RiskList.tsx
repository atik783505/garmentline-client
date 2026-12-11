"use client";
import { useState } from "react";
import toast from "react-hot-toast";
import type { RiskAlert } from "@/lib/types";
import { explainRisk } from "@/lib/actions/risk";
export default function RiskList({ risks, demo }: { risks: RiskAlert[]; demo: boolean }) {
  const [busy, setBusy] = useState<string | null>(null);
  const [notes, setNotes] = useState<Record<string,string>>({});
  async function explain(orderId: string) {
    setBusy(orderId);
    try { const res = await explainRisk(orderId); setNotes(n => ({...n, [orderId]: res.message})); }
    catch { toast.error("Could not get explanation."); } finally { setBusy(null); }
  }
  return <section className="card">
    <div className="flex items-center gap-3"><h2 className="text-xl font-extrabold">Shipment risk</h2>
    {demo && <span className="rounded-full px-3 py-1 text-xs font-bold" style={{background:"var(--accent-soft)",color:"var(--accent-dark)"}}>Demo data</span>}</div>
    <div className="mt-4 space-y-4">{risks.map(r => <div key={r.id} className="rounded-xl border p-4" style={{borderColor:"var(--border-color)"}}>
      <p className="font-bold">{r.orderId} — {r.style} ({r.buyer}) · {r.level} risk · shipment {r.shipmentDate} · {r.progress}% done</p>
      <p className="mt-1 text-sm" style={{color:"var(--text-muted)"}}>{r.reason}</p>
      <button disabled={busy===r.orderId} onClick={() => explain(r.orderId)} className="mt-3 rounded-full px-4 py-2 text-sm font-bold text-white disabled:opacity-60" style={{background:"var(--accent)"}}>{busy===r.orderId ? "Asking AI…" : "Explain with AI"}</button>
      {notes[r.orderId] && <p className="mt-3 rounded-xl p-3 text-sm" style={{background:"var(--surface-muted)"}}>{notes[r.orderId]}</p>}
    </div>)}</div>
  </section>;
}
