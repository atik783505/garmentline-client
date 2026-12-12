"use client";
import Link from "next/link";
import { FiCheck } from "react-icons/fi";
import { useLang } from "./LanguageProvider";

const plans = [
  { name: "Starter", price: "৳3,000", lines: "Up to 5 lines", linesBn: "৫ লাইন পর্যন্ত", feats: ["Hourly production entry", "Efficiency dashboard", "Attendance", "Bangla / English"] },
  { name: "Growth", price: "৳7,000", lines: "Up to 15 lines", linesBn: "১৫ লাইন পর্যন্ত", feats: ["Everything in Starter", "QC defects + DHU Pareto", "Downtime tracking", "Shipment risk alerts"], hot: true },
  { name: "Enterprise", price: "৳15,000+", lines: "Unlimited lines", linesBn: "সীমাহীন লাইন", feats: ["Everything in Growth", "AI risk explanation", "Reports & CSV export", "Priority support"] },
];

const faqs: [string, string, string, string][] = [
  ["How does the free pilot work?", "One month free on 2 lines. Supervisor entry, efficiency and risk alerts — if it does not help, stop, no lock-in.", "ফ্রি পাইলট কীভাবে কাজ করে?", "২ লাইনে এক মাস ফ্রি। এন্ট্রি, দক্ষতা আর ঝুঁকি অ্যালার্ট — কাজে না লাগলে বন্ধ করুন, কোনো বাধ্যবাধকতা নেই।"],
  ["Do supervisors need training?", "Entry is big buttons and Bangla labels on their own phone. Most supervisors learn it in one shift.", "সুপারভাইজারদের প্রশিক্ষণ লাগবে?", "নিজের ফোনে বড় বাটন আর বাংলা লেবেল। বেশিরভাগ সুপারভাইজার এক শিফটেই শিখে যান।"],
  ["Is our factory data safe?", "Each factory sees only its own data, role by role. Demo data in this portfolio build is clearly labelled and fictional.", "কারখানার ডেটা নিরাপদ তো?", "প্রতিটি কারখানা শুধু নিজের ডেটা দেখে, রোল অনুযায়ী। এই পোর্টফোলিও বিল্ডের ডেমো ডেটা স্পষ্ট চিহ্নিত ও কাল্পনিক।"],
];

export default function Pricing() {
  const { lang, t } = useLang();
  const bn = lang === "bn";
  return (
    <section id="pricing" className="mx-auto max-w-7xl scroll-mt-24 px-4 py-14 sm:px-6">
      <h2 className={`text-center text-3xl font-extrabold tracking-tight ${bn ? "bn" : ""}`}>{t("pricing")}</h2>
      <p className="mt-2 text-center text-sm font-semibold muted">{t("perLineNote")}</p>
      <div className="mx-auto mt-9 grid max-w-5xl items-stretch gap-5 md:grid-cols-3">
        {plans.map((p) => (
          <div
            key={p.name}
            className={`card relative flex flex-col ${p.hot ? "md:-my-3 md:py-8" : ""}`}
            style={p.hot ? { borderColor: "var(--brand)", borderWidth: 2, boxShadow: "0 16px 40px rgb(15 118 110 / .16)" } : undefined}
          >
            {p.hot && (
              <span className="absolute -top-3 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full px-3 py-1 text-xs font-bold text-white" style={{ background: "var(--brand)" }}>
                {t("mostPopular")}
              </span>
            )}
            <h3 className="font-bold">{p.name}</h3>
            <p className="mt-2 text-4xl font-extrabold" style={{ color: "var(--brand)" }}>
              {p.price}<span className="text-sm font-semibold muted">{t("perMonth")}</span>
            </p>
            <p className={`mt-1 text-sm muted ${bn ? "bn" : ""}`}>{bn ? p.linesBn : p.lines}</p>
            <ul className="mt-5 flex-1 space-y-2.5 text-sm">
              {p.feats.map((f) => (
                <li key={f} className="flex items-start gap-2">
                  <FiCheck aria-hidden className="mt-0.5 shrink-0" style={{ color: "var(--success)" }} /> {f}
                </li>
              ))}
            </ul>
            <Link href="/auth/signin" className={p.hot ? "btn-primary mt-7 w-full" : "btn-outline mt-7 w-full"}>{t("start")}</Link>
          </div>
        ))}
      </div>
      <p className={`mx-auto mt-8 max-w-2xl text-center font-semibold ${bn ? "bn" : ""}`} style={{ color: "var(--brand)" }}>{t("valueLine")}</p>

      <div className="mx-auto mt-12 max-w-3xl">
        <h3 className={`text-xl font-extrabold ${bn ? "bn" : ""}`}>{t("faq")}</h3>
        <div className="mt-4 space-y-3">
          {faqs.map(([q, a, qb, ab]) => (
            <details key={q} className="card !py-4">
              <summary className={`cursor-pointer font-bold ${bn ? "bn" : ""}`}>{bn ? qb : q}</summary>
              <p className={`mt-2 text-sm leading-relaxed muted ${bn ? "bn" : ""}`}>{bn ? ab : a}</p>
            </details>
          ))}
        </div>
        <div className="card mt-8">
          <h3 className={`font-bold ${bn ? "bn" : ""}`}>{t("demoLogins")}</h3>
          <ul className="mt-3 flex flex-wrap gap-2 text-sm">
            {["owner", "manager", "supervisor", "qc", "hr", "merchandiser"].map((r) => (
              <li key={r} className="rounded-full px-3 py-1.5 font-medium" style={{ background: "var(--brand-soft)" }}>
                <code className="text-xs">{r}@demo.garmentline</code>
              </li>
            ))}
          </ul>
          <p className="mt-3 text-xs leading-relaxed muted">
            {bn
              ? "ডেমো লগইন ব্যাকএন্ড না থাকলেও চলে; তখন স্পষ্ট চিহ্নিত Demo data দেখায়। লাইভ ব্যাকএন্ড থাকলে আসল অ্যাকাউন্ট ব্যবহার হয়।"
              : "Demo logins work when the backend is unreachable; the UI then shows clearly-labelled Demo data. With a live backend, real accounts are used."}
          </p>
        </div>
      </div>
    </section>
  );
}
