"use client";
import Link from "next/link";
import { useLang } from "./LanguageProvider";
const plans = [
  { name:"Starter", price:"৳3,000", lines:"Up to 5 lines", feats:["Hourly production entry","Efficiency dashboard","Attendance","Bangla / English"] },
  { name:"Growth", price:"৳7,000", lines:"Up to 15 lines", feats:["Everything in Starter","QC defects + Pareto","Downtime tracking","Shipment risk alerts"], hot:true },
  { name:"Factory", price:"৳15,000", lines:"Unlimited lines", feats:["Everything in Growth","AI risk explanation","Reports & exports","Priority support"] },
];
export default function Pricing() {
  const { t } = useLang();
  return <section id="pricing" className="mx-auto max-w-6xl px-4 py-14">
    <h2 className="text-center text-3xl font-extrabold">{t("pricing")}</h2>
    <div className="mt-8 grid gap-4 md:grid-cols-3">{plans.map(p=>(
      <div key={p.name} className="card" style={p.hot?{borderColor:"var(--accent)",borderWidth:2}:{}}>
        <h3 className="font-bold">{p.name}</h3>
        <p className="mt-2 text-4xl font-extrabold" style={{color:"var(--brand)"}}>{p.price}<span className="text-sm font-medium">{t("perMonth")}</span></p>
        <p className="mt-1 text-sm" style={{color:"var(--text-muted)"}}>{p.lines}</p>
        <ul className="mt-4 space-y-2 text-sm">{p.feats.map(f=><li key={f}>✓ {f}</li>)}</ul>
        <Link href="/auth/signin" className="mt-6 block rounded-full py-2 text-center font-bold text-white" style={{background:p.hot?"var(--accent)":"var(--brand)"}}>{t("start")}</Link>
      </div>))}
    </div>
    <div className="card mx-auto mt-10 max-w-3xl">
      <h3 className="font-bold">{t("demoLogins")}</h3>
      <ul className="mt-3 grid gap-1 text-sm md:grid-cols-2">
        {["owner","manager","supervisor","qc","hr","merchandiser"].map(r=><li key={r}><code>{r}@demo.garmentline</code> — {r}</li>)}
      </ul>
      <p className="mt-3 text-xs" style={{color:"var(--text-muted)"}}>Demo logins work when the backend is unreachable; the UI then shows clearly-labelled Demo data. With a live backend, real accounts from POST /api/auth/login are used.</p>
    </div>
  </section>;
}
