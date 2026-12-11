"use client";
import { useLang } from "./LanguageProvider";
const features = [
  ["Hourly line production","Supervisors enter hourly output per line; target vs actual is visible instantly, not at day-end in a register book."],
  ["Efficiency & DHU","Line efficiency and defect-per-hundred-units calculated automatically, with a defect Pareto so QC fixes the top cause first."],
  ["Shipment risk alerts","Orders are scored against remaining quantity, line pace and shipment date — high-risk orders surface days early, with an AI explanation."],
  ["Attendance & downtime","HR records attendance; downtime reasons (machine fault, waiting for trims, power) show where minutes are lost."],
  ["Role dashboards","Owner, manager, supervisor, QC, HR and merchandiser each see only their work — in Bangla or English."],
  ["Buyer / order / style tracking","Orders, styles and buyers in one place, linked to the lines sewing them."],
];
export default function ProblemFeatures() {
  const { t } = useLang();
  return <section className="mx-auto max-w-6xl px-4 py-10">
    <h2 className="text-3xl font-extrabold">{t("problem")}</h2>
    <p className="mt-3 max-w-3xl" style={{color:"var(--text-muted)"}}>Most factories learn a shipment will miss only 1–2 days before the vessel — from paper registers, phone calls and Excel files that nobody trusts. By then overtime and air freight are the only options, and both eat the margin.</p>
    <h2 className="mt-12 text-3xl font-extrabold">{t("features")}</h2>
    <div className="mt-6 grid gap-4 md:grid-cols-3">{features.map(([h,b])=>(
      <div key={h} className="card"><h3 className="font-bold">{h}</h3><p className="mt-2 text-sm" style={{color:"var(--text-muted)"}}>{b}</p></div>))}
    </div>
  </section>;
}
