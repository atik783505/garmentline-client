"use client";
import Link from "next/link";
import { useLang } from "./LanguageProvider";
export default function HeroSection() {
  const { t } = useLang();
  return <section className="mx-auto max-w-6xl px-4 py-16 text-center">
    <p className="mb-3 inline-block rounded-full px-3 py-1 text-xs font-bold" style={{ background: "var(--accent-soft)", color: "var(--accent-dark)" }}>For Bangladesh garment factories · গার্মেন্টস কারখানার জন্য</p>
    <h1 className="mx-auto max-w-3xl text-4xl font-extrabold leading-tight md:text-5xl">{t("heroTitle")}</h1>
    <p className="mx-auto mt-5 max-w-2xl text-lg" style={{ color: "var(--text-muted)" }}>{t("heroSub")}</p>
    <div className="mt-8 flex justify-center gap-3">
      <Link href="/auth/signin" className="rounded-full px-6 py-3 font-bold text-white" style={{ background: "var(--brand)" }}>{t("start")}</Link>
      <Link href="/#pricing" className="rounded-full border px-6 py-3 font-bold" style={{ borderColor: "var(--border-color)" }}>{t("pricing")}</Link>
    </div>
    <div className="mx-auto mt-12 grid max-w-4xl gap-4 text-left md:grid-cols-3">
      {[["87.7%","of today's target produced (demo)"],["48%","Line 4 efficiency — flagged at risk"],["4 days","to shipment on the riskiest order"]].map(([v,s])=>(
        <div key={s} className="card"><p className="text-3xl font-extrabold" style={{color:"var(--brand)"}}>{v}</p><p className="mt-1 text-sm" style={{color:"var(--text-muted)"}}>{s}</p></div>))}
    </div>
  </section>;
}
