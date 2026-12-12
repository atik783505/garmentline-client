"use client";
import { useState, type FormEvent } from "react";
import toast from "react-hot-toast";
import { FiMinus, FiPlus } from "react-icons/fi";
import type { ActionResult } from "@/lib/types";
import { ProgressBar } from "./DashboardUi";

export interface Field { name: string; label: string; type?: string; options?: string[]; placeholder?: string }

async function submit(
  action: (p: Record<string, string>) => Promise<ActionResult>,
  payload: Record<string, string>,
  setBusy: (b: boolean) => void,
  onDone?: () => void,
) {
  setBusy(true);
  try {
    const res = await action(payload);
    if (res.success) { toast.success(res.message); onDone?.(); } else toast.error(res.message);
  } catch { toast.error("Could not save. Please try again. / সেভ করা যায়নি।"); }
  finally { setBusy(false); }
}

export default function EntryForm({ title, fields, submitLabel, action }: {
  title: string; fields: Field[]; submitLabel: string;
  action: (p: Record<string, string>) => Promise<ActionResult>;
}) {
  const [busy, setBusy] = useState(false);
  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const fd = new FormData(form);
    const payload: Record<string, string> = {};
    fields.forEach((f) => { payload[f.name] = String(fd.get(f.name) ?? ""); });
    await submit(action, payload, setBusy, () => form.reset());
  }
  return (
    <form onSubmit={onSubmit} className="card">
      <h2 className="text-lg font-extrabold sm:text-xl">{title}</h2>
      <div className="mt-4 grid gap-3.5 sm:grid-cols-2">
        {fields.map((f) => (
          <label key={f.name} className="text-sm font-semibold">
            {f.label}
            {f.options ? (
              <select name={f.name} required className="input mt-1.5">{f.options.map((o) => <option key={o}>{o}</option>)}</select>
            ) : (
              <input name={f.name} type={f.type ?? "text"} required min={f.type === "number" ? 0 : undefined}
                inputMode={f.type === "number" ? "numeric" : undefined} placeholder={f.placeholder} className="input mt-1.5" />
            )}
          </label>
        ))}
      </div>
      <button disabled={busy} className="btn-primary mt-5 w-full sm:w-auto">
        {busy ? "Saving… / সেভ হচ্ছে…" : `${submitLabel} / সেভ করুন`}
      </button>
    </form>
  );
}

/** Big quantity stepper — factory-floor friendly (design §4.5). */
export function QuantityStepper({ value, onChange, label }: { value: number; onChange: (v: number) => void; label: string }) {
  const set = (v: number) => onChange(Math.max(0, Math.min(99999, Math.floor(v) || 0)));
  return (
    <div>
      <div className="flex items-stretch justify-center gap-2 sm:gap-3">
        <button type="button" aria-label="Decrease quantity" onClick={() => set(value - 1)}
          className="flex w-14 shrink-0 items-center justify-center rounded-2xl border text-2xl font-bold sm:w-16" style={{ borderColor: "var(--border-color)", background: "var(--surface-muted)" }}>
          <FiMinus aria-hidden />
        </button>
        <label className="min-w-0 flex-1 text-center">
          <span className="sr-only">{label}</span>
          <span className="flex items-baseline justify-center gap-2 rounded-2xl border px-3 py-2" style={{ borderColor: "var(--brand)", background: "var(--brand-soft)" }}>
            <input
              type="number" inputMode="numeric" min={0} value={value} aria-label={label}
              onChange={(e) => set(Number(e.target.value))}
              className="w-28 bg-transparent text-center text-5xl font-extrabold outline-none sm:text-6xl"
              style={{ color: "var(--brand-dark)" }}
            />
            <span className="font-bold muted">pcs</span>
          </span>
        </label>
        <button type="button" aria-label="Increase quantity" onClick={() => set(value + 1)}
          className="flex w-14 shrink-0 items-center justify-center rounded-2xl text-2xl font-bold text-white sm:w-16" style={{ background: "var(--brand)" }}>
          <FiPlus aria-hidden />
        </button>
      </div>
      <div className="mt-3 flex justify-center gap-2">
        {[10, 20, 50].map((n) => (
          <button key={n} type="button" onClick={() => set(value + n)}
            className="min-h-11 rounded-full border px-5 text-sm font-extrabold" style={{ borderColor: "var(--brand)", color: "var(--brand)", background: "var(--surface)" }}>
            +{n}
          </button>
        ))}
        <button type="button" onClick={() => set(0)} className="min-h-11 rounded-full px-4 text-sm font-bold muted">Clear</button>
      </div>
    </div>
  );
}

/** Supervisor hourly production entry — mobile-first (design §4.5, mockup 2). */
export function ProductionEntryForm({ action }: { action: (p: Record<string, string>) => Promise<ActionResult> }) {
  const [busy, setBusy] = useState(false);
  const [line, setLine] = useState("Line 4");
  const [hour, setHour] = useState("10-11am");
  const [target, setTarget] = useState(180);
  const [actual, setActual] = useState(142);
  const [workers, setWorkers] = useState(28);
  const [defects, setDefects] = useState(3);
  const [downtime, setDowntime] = useState("None");
  const pct = target > 0 ? Math.round((actual / target) * 100) : 0;

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    await submit(action, {
      line, hour, target: String(target), actual: String(actual),
      workersPresent: String(workers), defects: String(defects), downtimeReason: downtime,
    }, setBusy, () => setActual(0));
  }

  return (
    <form onSubmit={onSubmit} className="card mx-auto w-full max-w-[560px] !p-0 overflow-hidden">
      <div className="px-5 py-4 text-white" style={{ background: "var(--brand-dark)" }}>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-lg font-extrabold">Hourly production entry</h2>
          <span className="rounded-full px-3 py-1 text-xs font-bold" style={{ background: "var(--brand)" }}>{line} · Supervisor</span>
        </div>
        <p className="bn mt-1 text-sm" style={{ color: "#b9d4ce" }}>ঘণ্টার উৎপাদন এন্ট্রি — ৩০ সেকেন্ডে সেভ করুন</p>
      </div>
      <div className="space-y-4 px-5 py-5">
        <div className="grid grid-cols-2 gap-3">
          <label className="text-sm font-semibold">Line / লাইন
            <select value={line} onChange={(e) => setLine(e.target.value)} className="input mt-1.5">
              {["Line 1", "Line 2", "Line 3", "Line 4", "Line 5", "Line 6"].map((o) => <option key={o}>{o}</option>)}
            </select>
          </label>
          <label className="text-sm font-semibold">Hour / ঘণ্টা
            <select value={hour} onChange={(e) => setHour(e.target.value)} className="input mt-1.5">
              {["8-9am", "9-10am", "10-11am", "11am-12pm", "12-1pm", "2-3pm", "3-4pm", "4-5pm", "5-6pm"].map((o) => <option key={o}>{o}</option>)}
            </select>
          </label>
        </div>
        <div className="rounded-xl px-4 py-3 text-sm" style={{ background: "var(--surface-muted)" }}>
          <span className="font-bold">Context:</span> {line} · {hour} · Target{" "}
          <input type="number" inputMode="numeric" min={1} value={target} aria-label="Hourly target pcs"
            onChange={(e) => setTarget(Math.max(1, Number(e.target.value) || 1))}
            className="mx-1 w-20 rounded-lg border px-2 py-1 text-center font-extrabold" style={{ borderColor: "var(--border-color)", background: "var(--surface)" }} /> pcs
        </div>
        <QuantityStepper value={actual} onChange={setActual} label="Actual produced pcs / প্রকৃত উৎপাদন" />
        <ProgressBar percent={pct} caption={`${actual} / ${target} pcs · ${pct}% of target${actual < target ? ` · ${target - actual} pcs remaining` : " · target achieved"}`} />
        <div className="grid grid-cols-3 gap-3">
          <label className="text-sm font-semibold">Workers present
            <input type="number" inputMode="numeric" min={0} value={workers} onChange={(e) => setWorkers(Math.max(0, Number(e.target.value) || 0))} className="input mt-1.5 text-center font-bold" />
          </label>
          <label className="text-sm font-semibold">Defect / ত্রুটি
            <input type="number" inputMode="numeric" min={0} value={defects} onChange={(e) => setDefects(Math.max(0, Number(e.target.value) || 0))} className="input mt-1.5 text-center font-bold" />
          </label>
          <label className="text-sm font-semibold">Downtime
            <select value={downtime} onChange={(e) => setDowntime(e.target.value)} className="input mt-1.5">
              {["None", "Machine fault", "No cutting", "Waiting for trims", "Power failure", "Changeover", "Other"].map((o) => <option key={o}>{o}</option>)}
            </select>
          </label>
        </div>
      </div>
      <div className="sticky bottom-[56px] border-t px-5 py-3 md:bottom-0" style={{ borderColor: "var(--border-color)", background: "var(--surface)" }}>
        <button disabled={busy} className="btn-primary min-h-[52px] w-full text-base">
          {busy ? "Saving… / সেভ হচ্ছে…" : "Save entry / সেভ করুন"}
        </button>
      </div>
    </form>
  );
}

/** QC defect entry with defect chips + live DHU (design §4.6). */
export function DefectEntryForm({ action }: { action: (p: Record<string, string>) => Promise<ActionResult> }) {
  const types = ["Skip stitch", "Broken stitch", "Open seam", "Oil spot", "Measurement", "Hole", "Other"];
  const [busy, setBusy] = useState(false);
  const [line, setLine] = useState("Line 6");
  const [type, setType] = useState(types[0]);
  const [count, setCount] = useState(0);
  const [checked, setChecked] = useState(200);
  const dhu = checked > 0 ? ((count / checked) * 100).toFixed(1) : "0.0";

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    await submit(action, { line, type, count: String(count), checked: String(checked) }, setBusy, () => setCount(0));
  }

  return (
    <form onSubmit={onSubmit} className="card mx-auto w-full max-w-[560px] !p-0 overflow-hidden">
      <div className="px-5 py-4 text-white" style={{ background: "var(--brand-dark)" }}>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-lg font-extrabold">Defect entry (inline QC)</h2>
          <span className="rounded-full px-3 py-1 text-xs font-bold" style={{ background: "var(--brand)" }}>{line} · QC</span>
        </div>
        <p className="bn mt-1 text-sm" style={{ color: "#b9d4ce" }}>ত্রুটি এন্ট্রি — DHU সঙ্গে সঙ্গে হিসাব হবে</p>
      </div>
      <div className="space-y-4 px-5 py-5">
        <label className="block text-sm font-semibold">Line / লাইন
          <select value={line} onChange={(e) => setLine(e.target.value)} className="input mt-1.5">
            {["Line 1", "Line 2", "Line 3", "Line 4", "Line 5", "Line 6"].map((o) => <option key={o}>{o}</option>)}
          </select>
        </label>
        <div>
          <p className="text-sm font-semibold">Defect type / ত্রুটির ধরন</p>
          <div className="mt-2 grid grid-cols-2 gap-2 sm:grid-cols-3">
            {types.map((t) => (
              <button key={t} type="button" onClick={() => setType(t)} aria-pressed={type === t}
                className="min-h-11 rounded-xl border px-2 py-2 text-sm font-bold"
                style={type === t
                  ? { background: "var(--danger)", borderColor: "var(--danger)", color: "#fff" }
                  : { borderColor: "var(--border-color)", background: "var(--surface)" }}>
                {t}
              </button>
            ))}
          </div>
        </div>
        <QuantityStepper value={count} onChange={setCount} label="Defect count / ত্রুটির সংখ্যা" />
        <div className="grid grid-cols-2 items-end gap-3">
          <label className="text-sm font-semibold">Pieces checked
            <input type="number" inputMode="numeric" min={1} value={checked} onChange={(e) => setChecked(Math.max(1, Number(e.target.value) || 1))} className="input mt-1.5 text-center font-bold" />
          </label>
          <div className="rounded-xl px-4 py-3 text-center" style={{ background: Number(dhu) > 3 ? "var(--danger-soft)" : "var(--success-soft)" }}>
            <p className="kpi-label">Live DHU</p>
            <p className="text-2xl font-extrabold" style={{ color: Number(dhu) > 3 ? "var(--danger)" : "var(--success)" }}>{dhu}%</p>
          </div>
        </div>
      </div>
      <div className="sticky bottom-[56px] border-t px-5 py-3 md:bottom-0" style={{ borderColor: "var(--border-color)", background: "var(--surface)" }}>
        <button disabled={busy} className="btn-primary min-h-[52px] w-full text-base">
          {busy ? "Saving… / সেভ হচ্ছে…" : "Save defect / সেভ করুন"}
        </button>
      </div>
    </form>
  );
}
