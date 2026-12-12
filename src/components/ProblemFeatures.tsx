"use client";
import type { IconType } from "react-icons";
import {
  FiAlertTriangle, FiBarChart2, FiBookOpen, FiClock, FiLayers, FiSearch,
  FiSmartphone, FiTarget, FiUsers, FiZap,
} from "react-icons/fi";
import { useLang } from "./LanguageProvider";

const problems: { icon: IconType; en: [string, string]; bn: [string, string] }[] = [
  { icon: FiBookOpen, en: ["Register book is late", "Hourly output is written in a khata and totalled at day-end — the weak line is found after the day is lost."], bn: ["খাতায় দেরি হয়", "ঘণ্টার উৎপাদন খাতায় লিখে দিন শেষে যোগ হয় — দুর্বল লাইন ধরা পড়ে দিন নষ্ট হওয়ার পর।"] },
  { icon: FiSearch, en: ["Defects found at the end", "QC finds the top defect at final inspection, when rework is expensive and shipment is near."], bn: ["ত্রুটি শেষে ধরা পড়ে", "সবচেয়ে বেশি ত্রুটি ধরা পড়ে ফাইনাল ইন্সপেকশনে, যখন রিওয়ার্ক ব্যয়বহুল আর শিপমেন্ট কাছে।"] },
  { icon: FiAlertTriangle, en: ["Air freight eats profit", "A missed vessel means overtime or air freight — one shipment can wipe out the order's margin."], bn: ["এয়ার ফ্রেইটে লাভ শেষ", "জাহাজ মিস মানেই ওভারটাইম বা এয়ার ফ্রেইট — এক শিপমেন্টেই অর্ডারের লাভ শেষ হয়ে যায়।"] },
];

const features: { icon: IconType; en: [string, string]; bn: [string, string] }[] = [
  { icon: FiClock, en: ["Hourly production", "Supervisors enter hourly output per line from their phone — target vs actual visible instantly, not at day-end."], bn: ["ঘণ্টার প্রোডাকশন", "সুপারভাইজার ফোন থেকে লাইন অনুযায়ী ঘণ্টার উৎপাদন দেন — লক্ষ্য বনাম প্রকৃত সঙ্গে সঙ্গে দেখা যায়।"] },
  { icon: FiTarget, en: ["Line efficiency (SMV)", "Efficiency per line against target, with weak lines in amber/red so managers act the same hour."], bn: ["লাইন দক্ষতা (SMV)", "লক্ষ্যের বিপরীতে প্রতি লাইনের দক্ষতা, দুর্বল লাইন হলুদ/লালে — ম্যানেজার একই ঘণ্টায় ব্যবস্থা নেন।"] },
  { icon: FiZap, en: ["Shipment risk AI", "Orders scored on remaining qty, line pace and ship date. Critical orders surface days early, with a plain-language AI explanation."], bn: ["শিপমেন্ট ঝুঁকি AI", "বাকি পরিমাণ, লাইনের গতি ও শিপমেন্ট তারিখ দিয়ে অর্ডার স্কোর হয়। ঝুঁকির অর্ডার আগেই ধরা পড়ে, সহজ ভাষায় AI ব্যাখ্যাসহ।"] },
  { icon: FiBarChart2, en: ["Defect & DHU", "Inline QC entry with live DHU and a defect Pareto, so the top cause gets fixed first."], bn: ["ত্রুটি ও DHU", "ইনলাইন QC এন্ট্রি, লাইভ DHU আর ত্রুটির Pareto — সবচেয়ে বড় কারণ আগে ঠিক হয়।"] },
  { icon: FiUsers, en: ["Attendance & downtime", "HR attendance per line; downtime reasons (machine, trims, power) show where minutes are lost."], bn: ["উপস্থিতি ও ডাউনটাইম", "লাইন অনুযায়ী HR উপস্থিতি; বন্ধের কারণে (মেশিন, ট্রিমস, বিদ্যুৎ) কোথায় মিনিট নষ্ট হয় দেখা যায়।"] },
  { icon: FiLayers, en: ["Role dashboards", "Owner, manager, supervisor, QC, HR and merchandiser each see only their work — Bangla or English."], bn: ["রোল ড্যাশবোর্ড", "মালিক, ম্যানেজার, সুপারভাইজার, QC, HR ও মার্চেন্ডাইজার — প্রত্যেকে শুধু নিজের কাজ দেখেন, বাংলা বা English-এ।"] },
];

const steps: { icon: IconType; en: [string, string]; bn: [string, string] }[] = [
  { icon: FiSmartphone, en: ["Supervisor enters on phone", "Big buttons, +10/+20/+50 chips, Bangla labels — 30 seconds per hour, no typing marathon."], bn: ["সুপারভাইজার ফোনে এন্ট্রি দেন", "বড় বাটন, +১০/+২০/+৫০ চিপ, বাংলা লেবেল — প্রতি ঘণ্টায় ৩০ সেকেন্ড।"] },
  { icon: FiBarChart2, en: ["System calculates", "Efficiency, DHU and shipment risk update instantly for every line and order."], bn: ["সিস্টেম হিসাব করে", "প্রতি লাইন ও অর্ডারের দক্ষতা, DHU আর শিপমেন্ট ঝুঁকি সঙ্গে সঙ্গে আপডেট হয়।"] },
  { icon: FiZap, en: ["Manager acts early", "Move operators, plan overtime, warn the buyer — days before the vessel, not hours."], bn: ["ম্যানেজার আগেই ব্যবস্থা নেন", "অপারেটর সরানো, ওভারটাইম পরিকল্পনা, বায়ারকে জানানো — জাহাজের দিন আগে, ঘণ্টা আগে নয়।"] },
];

export default function ProblemFeatures() {
  const { lang, t } = useLang();
  const bn = lang === "bn";
  return (
    <>
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
        <h2 className={`text-3xl font-extrabold tracking-tight ${bn ? "bn" : ""}`}>{t("problem")}</h2>
        <p className={`mt-3 max-w-3xl leading-relaxed muted ${bn ? "bn" : ""}`}>{t("problemSub")}</p>
        <div className="mt-7 grid gap-4 md:grid-cols-3">
          {problems.map(({ icon: Icon, en, bn: b }) => (
            <div key={en[0]} className="card">
              <span className="inline-flex rounded-xl p-2.5" style={{ background: "var(--accent-soft)", color: "var(--accent-dark)" }}><Icon size={20} aria-hidden /></span>
              <h3 className={`mt-3 font-bold ${bn ? "bn" : ""}`}>{bn ? b[0] : en[0]}</h3>
              <p className={`mt-1.5 text-sm leading-relaxed muted ${bn ? "bn" : ""}`}>{bn ? b[1] : en[1]}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="features" className="scroll-mt-24" style={{ background: "var(--surface-muted)" }}>
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
          <h2 className={`text-3xl font-extrabold tracking-tight ${bn ? "bn" : ""}`}>{t("features")}</h2>
          <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {features.map(({ icon: Icon, en, bn: b }) => (
              <div key={en[0]} className="card">
                <span className="inline-flex rounded-xl p-2.5" style={{ background: "var(--brand-soft)", color: "var(--brand)" }}><Icon size={20} aria-hidden /></span>
                <h3 className={`mt-3 font-bold ${bn ? "bn" : ""}`}>{bn ? b[0] : en[0]}</h3>
                <p className={`mt-1.5 text-sm leading-relaxed muted ${bn ? "bn" : ""}`}>{bn ? b[1] : en[1]}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="how" className="mx-auto max-w-7xl scroll-mt-24 px-4 py-14 sm:px-6">
        <h2 className={`text-3xl font-extrabold tracking-tight ${bn ? "bn" : ""}`}>{t("howItWorks")}</h2>
        <ol className="mt-7 grid gap-4 md:grid-cols-3">
          {steps.map(({ icon: Icon, en, bn: b }, i) => (
            <li key={en[0]} className="card relative">
              <span className="absolute right-5 top-4 text-4xl font-extrabold" style={{ color: "var(--brand-soft)" }} aria-hidden>{i + 1}</span>
              <span className="inline-flex rounded-xl p-2.5 text-white" style={{ background: "var(--brand)" }}><Icon size={20} aria-hidden /></span>
              <h3 className={`mt-3 font-bold ${bn ? "bn" : ""}`}>{bn ? b[0] : en[0]}</h3>
              <p className={`mt-1.5 text-sm leading-relaxed muted ${bn ? "bn" : ""}`}>{bn ? b[1] : en[1]}</p>
            </li>
          ))}
        </ol>

        <div className="mt-10 rounded-2xl p-6 text-white sm:p-8" style={{ background: "var(--brand-dark)" }}>
          <p className="text-xs font-bold uppercase tracking-widest" style={{ color: "#5eead4" }}>{t("demoStory")} · Demo</p>
          <div className="mt-4 grid gap-5 text-center sm:grid-cols-4">
            {[["68.4%", bn ? "কারখানার দক্ষতা, লক্ষ্য ৭৫%" : "factory efficiency, target 75%"], ["48%", bn ? "Line 4 — সবচেয়ে দুর্বল লাইন" : "Line 4 — weakest line"], ["PO-1029", bn ? "CRITICAL — শিপমেন্ট ৪ দিনে" : "CRITICAL — shipment in 4 days"], ["Broken stitch", bn ? "সবচেয়ে বেশি ত্রুটি, Pareto-তে শীর্ষে" : "top defect on the Pareto"]].map(([v, s]) => (
              <div key={s}>
                <p className="text-2xl font-extrabold sm:text-3xl">{v}</p>
                <p className={`mt-1 text-xs leading-snug ${bn ? "bn" : ""}`} style={{ color: "#b9d4ce" }}>{s}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
