"use client";
import { useState, type FormEvent } from "react";
import toast from "react-hot-toast";
import type { ActionResult } from "@/lib/types";
export interface Field { name: string; label: string; type?: string; options?: string[]; placeholder?: string }
export default function EntryForm({ title, fields, submitLabel, action }: { title: string; fields: Field[]; submitLabel: string; action: (p: Record<string,string>) => Promise<ActionResult> }) {
  const [busy, setBusy] = useState(false);
  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault(); setBusy(true);
    const fd = new FormData(e.currentTarget);
    const payload: Record<string,string> = {}; fields.forEach(f => payload[f.name] = String(fd.get(f.name) ?? ""));
    try { const res = await action(payload); res.success ? toast.success(res.message) : toast.error(res.message); if (res.success) e.currentTarget.reset(); }
    catch { toast.error("Could not save. Please try again."); } finally { setBusy(false); }
  }
  return <form onSubmit={onSubmit} className="card">
    <h2 className="text-xl font-extrabold">{title}</h2>
    <div className="mt-4 grid gap-3 sm:grid-cols-2">{fields.map(f => <label key={f.name} className="text-sm font-semibold">{f.label}
      {f.options ? <select name={f.name} required className="input mt-1">{f.options.map(o=><option key={o}>{o}</option>)}</select>
      : <input name={f.name} type={f.type ?? "text"} required placeholder={f.placeholder} className="input mt-1" />}
    </label>)}</div>
    <button disabled={busy} className="mt-5 rounded-full px-6 py-2.5 font-bold text-white disabled:opacity-60" style={{background:"var(--brand)"}}>{busy ? "Saving…" : submitLabel}</button>
  </form>;
}
