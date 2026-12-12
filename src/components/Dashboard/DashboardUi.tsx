import type { ReactNode } from "react";
import { FiAlertTriangle, FiCheckCircle, FiClock } from "react-icons/fi";

/** Shared dashboard primitives — design doc §5. Status is never colour-only. */

export type StatusKind = "on-track" | "at-risk" | "critical" | "neutral";

export function statusKind(value: string): StatusKind {
  const v = value.toLowerCase();
  if (v.includes("critical") || v === "high") return "critical";
  if (v.includes("risk") || v.includes("watch") || v === "medium") return "at-risk";
  if (v.includes("track") || v === "low" || v.includes("done") || v.includes("present")) return "on-track";
  return "neutral";
}

const statusStyle: Record<StatusKind, { bg: string; fg: string }> = {
  "on-track": { bg: "var(--success-soft)", fg: "var(--success)" },
  "at-risk": { bg: "var(--accent-soft)", fg: "var(--accent-dark)" },
  critical: { bg: "var(--danger-soft)", fg: "var(--danger)" },
  neutral: { bg: "var(--surface-muted)", fg: "var(--text-muted)" },
};

export function StatusBadge({ value, label }: { value: string; label?: string }) {
  const kind = statusKind(value);
  const s = statusStyle[kind];
  const Icon = kind === "on-track" ? FiCheckCircle : kind === "neutral" ? FiClock : FiAlertTriangle;
  return (
    <span className="inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-bold uppercase tracking-wide" style={{ background: s.bg, color: s.fg }}>
      <Icon aria-hidden size={12} /> {label ?? value}
    </span>
  );
}

export function bandColor(percent: number): string {
  return percent >= 75 ? "var(--brand)" : percent >= 60 ? "var(--accent)" : "var(--danger)";
}

export function ProgressBar({ percent, caption }: { percent: number; caption?: string }) {
  const clamped = Math.max(0, Math.min(100, percent));
  return (
    <div>
      <div className="h-2.5 overflow-hidden rounded-full" style={{ background: "var(--surface-muted)" }} role="progressbar" aria-valuenow={clamped} aria-valuemin={0} aria-valuemax={100}>
        <div className="h-full rounded-full transition-all duration-300" style={{ width: `${clamped}%`, background: bandColor(clamped) }} />
      </div>
      {caption && <p className="mt-1 text-xs muted">{caption}</p>}
    </div>
  );
}

export function KpiCard({ label, value, sub, accent }: { label: string; value: string; sub: string; accent?: boolean }) {
  return (
    <div className="card" style={accent ? { borderColor: "var(--danger)", background: "var(--danger-soft)" } : undefined}>
      <p className="kpi-label">{label}</p>
      <p className="mt-1.5 text-3xl font-extrabold leading-none tracking-tight xl:text-4xl" style={{ color: accent ? "var(--danger)" : "var(--text-primary)" }}>{value}</p>
      <p className="mt-2 text-sm muted">{sub}</p>
    </div>
  );
}

export function DemoBadge({ demo }: { demo: boolean }) {
  if (!demo) return null;
  return (
    <span className="rounded-full px-3 py-1 text-xs font-bold" style={{ background: "var(--accent-soft)", color: "var(--accent-dark)" }}>
      Demo data — backend unreachable
    </span>
  );
}

export function SectionCard({ title, sub, children, className = "" }: { title: string; sub?: string; children: ReactNode; className?: string }) {
  return (
    <section className={`card ${className}`}>
      <h2 className="text-base font-extrabold">{title}</h2>
      {sub && <p className="mt-0.5 text-sm muted">{sub}</p>}
      <div className="mt-4">{children}</div>
    </section>
  );
}

export function EmptyState({ text = "Ei somoye data nai / No data for this period" }: { text?: string }) {
  return (
    <div className="rounded-xl border border-dashed px-4 py-10 text-center" style={{ borderColor: "var(--border-color)" }}>
      <p className="font-semibold muted">{text}</p>
    </div>
  );
}
