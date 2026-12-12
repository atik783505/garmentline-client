"use client";
import Link from "next/link";
import { FiAlertTriangle, FiArrowRight, FiCheckCircle } from "react-icons/fi";
import { useLang } from "./LanguageProvider";

/** CSS dashboard preview using the seeded demo story (labelled Demo). */
function DashboardPreview() {
  const lines: [string, number][] = [["Line 1", 82], ["Line 2", 74], ["Line 3", 61], ["Line 4", 48], ["Line 5", 86], ["Line 6", 59]];
  const color = (v: number) => (v >= 75 ? "var(--brand)" : v >= 60 ? "var(--accent)" : "var(--danger)");
  return (
    <div className="overflow-hidden rounded-2xl border text-left shadow-xl" style={{ borderColor: "var(--border-color)", background: "var(--surface)" }} aria-label="GarmentLine owner dashboard preview (demo data)">
      <div className="flex items-center gap-2 border-b px-4 py-2.5" style={{ borderColor: "var(--border-color)", background: "var(--surface-muted)" }}>
        <span className="h-2.5 w-2.5 rounded-full" style={{ background: "#f87171" }} />
        <span className="h-2.5 w-2.5 rounded-full" style={{ background: "#fbbf24" }} />
        <span className="h-2.5 w-2.5 rounded-full" style={{ background: "#34d399" }} />
        <span className="ml-2 truncate text-xs font-semibold muted">garmentline · Owner dashboard</span>
        <span className="ml-auto rounded-full px-2 py-0.5 text-[10px] font-bold" style={{ background: "var(--accent-soft)", color: "var(--accent-dark)" }}>Demo data</span>
      </div>
      <div className="flex">
        <div className="hidden w-28 shrink-0 flex-col gap-1 p-3 text-[11px] font-semibold text-white sm:flex" style={{ background: "var(--brand-dark)" }}>
          <span className="mb-2 text-xs font-extrabold">Garment<span style={{ color: "#2dd4bf" }}>Line</span></span>
          {["Overview", "Orders", "Lines", "Reports"].map((n, i) => (
            <span key={n} className="rounded-lg px-2 py-1.5" style={i === 0 ? { background: "var(--brand)" } : { color: "#b9d4ce" }}>{n}</span>
          ))}
          <span className="mt-auto rounded-lg px-2 py-1.5" style={{ background: "rgba(220,38,38,.25)", color: "#fecaca" }}>Shipment risk · 2</span>
        </div>
        <div className="min-w-0 flex-1 p-4">
          <div className="grid grid-cols-2 gap-2.5 xl:grid-cols-4">
            {[["Efficiency", "68.4%", "Target 75%"], ["Production today", "18,420 pcs", "87.7% of target"], ["Orders at risk", "2", "1 shipment in 4 days"], ["Defect DHU", "3.8%", "Target below 3%"]].map(([l, v, s]) => (
              <div key={l} className="rounded-xl border p-3" style={{ borderColor: "var(--border-color)" }}>
                <p className="kpi-label !text-[10px]">{l}</p>
                <p className="mt-0.5 text-lg font-extrabold leading-tight" style={{ color: "var(--brand)" }}>{v}</p>
                <p className="text-[11px] muted">{s}</p>
              </div>
            ))}
          </div>
          <p className="mt-4 text-xs font-bold">Line efficiency <span className="font-medium muted">/ লাইন দক্ষতা</span></p>
          <div className="mt-2 space-y-1.5">
            {lines.map(([name, v]) => (
              <div key={name} className="flex items-center gap-2 text-[11px]">
                <span className="w-12 shrink-0 font-semibold">{name}</span>
                <div className="h-2.5 flex-1 rounded-full" style={{ background: "var(--surface-muted)" }}>
                  <div className="h-2.5 rounded-full" style={{ width: `${v}%`, background: color(v) }} />
                </div>
                <span className="w-9 text-right font-bold" style={{ color: color(v) }}>{v}%</span>
              </div>
            ))}
          </div>
          <div className="mt-4 flex items-start gap-2 rounded-xl p-3 text-xs" style={{ background: "var(--danger-soft)" }}>
            <FiAlertTriangle className="mt-0.5 shrink-0" style={{ color: "var(--danger)" }} />
            <p><strong>CRITICAL · PO-1029 Denim jacket</strong> — Line 4 at 48%, 62% done, shipment in 4 days. <span className="muted">Suggested: overtime + move 2 operators.</span></p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function HeroSection() {
  const { lang, t } = useLang();
  return (
    <section className="relative overflow-hidden">
      <div aria-hidden className="pointer-events-none absolute inset-0" style={{ background: "radial-gradient(720px 360px at 85% -10%, var(--brand-soft), transparent 65%), radial-gradient(560px 300px at -10% 20%, var(--accent-soft), transparent 60%)" }} />
      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 pb-16 pt-12 sm:px-6 lg:grid-cols-2 lg:pb-20 lg:pt-16">
        <div>
          <p className="inline-block rounded-full px-3 py-1.5 text-xs font-bold" style={{ background: "var(--brand-soft)", color: "var(--brand)" }}>{t("heroBadge")}</p>
          <h1 className={`mt-5 text-4xl font-extrabold leading-[1.12] tracking-tight sm:text-5xl ${lang === "bn" ? "bn" : ""}`}>{t("heroTitle")}</h1>
          <p className={`mt-5 max-w-xl text-lg leading-relaxed muted ${lang === "bn" ? "bn" : ""}`}>{t("heroSub")}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/auth/signin" className="btn-primary">{t("start")} <FiArrowRight aria-hidden /></Link>
            <Link href="/auth/signin" className="btn-outline">{t("viewDemo")}</Link>
          </div>
          <p className="mt-6 flex items-center gap-2 text-sm font-medium muted">
            <FiCheckCircle aria-hidden style={{ color: "var(--success)" }} /> {t("heroTrust")}
          </p>
          <div className="mt-8 grid max-w-lg grid-cols-3 gap-3">
            {[["87.7%", lang === "bn" ? "আজকের লক্ষ্যের উৎপাদন (ডেমো)" : "of today's target (demo)"], ["48%", lang === "bn" ? "Line 4 দক্ষতা — ঝুঁকি চিহ্নিত" : "Line 4 efficiency — flagged"], ["4 days", lang === "bn" ? "সবচেয়ে ঝুঁকির অর্ডারের শিপমেন্ট" : "to riskiest shipment"]].map(([v, s]) => (
              <div key={s}>
                <p className="text-2xl font-extrabold" style={{ color: "var(--brand)" }}>{v}</p>
                <p className="mt-0.5 text-xs leading-snug muted">{s}</p>
              </div>
            ))}
          </div>
        </div>
        <DashboardPreview />
      </div>
    </section>
  );
}
