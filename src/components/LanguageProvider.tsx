"use client";
import { createContext, useCallback, useContext, useSyncExternalStore, type ReactNode } from "react";

export type Lang = "en" | "bn";

const dict = {
  en: {
    home: "Home", features: "Features", pricing: "Pricing", signin: "Sign in", dashboard: "Dashboard",
    start: "Start free pilot", viewDemo: "View live demo",
    heroBadge: "For Bangladesh garment factories · Gazipur · Narayanganj · Savar",
    heroTitle: "Know by 11am if today's shipment is in danger",
    heroSub: "Kon line pichiye ache, shipment miss hobe kina — age thekei janun. GarmentLine tracks line-wise hourly production, efficiency, defects and downtime, and flags shipment risk before overtime and air freight eat your margin.",
    heroTrust: "Built for small & mid-size factories · Bangla + English · Works on supervisor's phone",
    problem: "The problem", problemSub: "Most factories learn a shipment will miss only 1–2 days before the vessel — from paper registers, phone calls and Excel files nobody trusts. By then overtime and air freight are the only options.",
    howItWorks: "How it works", demoStory: "One factory day, in one screen",
    perMonth: "/month", mostPopular: "Most popular", perLineNote: "Or ৳500–800 per line / month",
    valueLine: "Ekta air-freight bachlei bochorer subscription uthe ashe — one saved air-freight pays for a year.",
    demoLogins: "Demo logins (password: demo1234)",
    faq: "Questions", signOut: "Sign out", saveEntry: "Save entry", saving: "Saving…",
    production: "Production", target: "Target", efficiency: "Efficiency", defect: "Defect",
    attendance: "Attendance", shipmentRisk: "Shipment risk", workersPresent: "Workers present", downtime: "Downtime",
  },
  bn: {
    home: "হোম", features: "ফিচার", pricing: "মূল্য", signin: "সাইন ইন", dashboard: "ড্যাশবোর্ড",
    start: "ফ্রি পাইলট শুরু করুন", viewDemo: "লাইভ ডেমো দেখুন",
    heroBadge: "বাংলাদেশের গার্মেন্টস কারখানার জন্য · গাজীপুর · নারায়ণগঞ্জ · সাভার",
    heroTitle: "সকাল ১১টাতেই জানুন আজকের শিপমেন্ট ঝুঁকিতে আছে কি না",
    heroSub: "কোন লাইন পিছিয়ে আছে, শিপমেন্ট মিস হবে কি না — আগে থেকেই জানুন। GarmentLine লাইন অনুযায়ী ঘণ্টার প্রোডাকশন, দক্ষতা, ত্রুটি ও ডাউনটাইম ট্র্যাক করে, ওভারটাইম আর এয়ার ফ্রেইটে লাভ শেষ হওয়ার আগেই ঝুঁকি জানিয়ে দেয়।",
    heroTrust: "ছোট ও মাঝারি কারখানার জন্য · বাংলা + English · সুপারভাইজারের ফোনেই চলবে",
    problem: "সমস্যা", problemSub: "বেশিরভাগ কারখানা শিপমেন্ট মিস হবে কি না জানে জাহাজের মাত্র ১–২ দিন আগে — খাতা, ফোন কল আর কেউ বিশ্বাস করে না এমন Excel থেকে। তখন ওভারটাইম আর এয়ার ফ্রেইট ছাড়া উপায় থাকে না।",
    howItWorks: "কীভাবে কাজ করে", demoStory: "এক দিনের কারখানা, এক স্ক্রিনে",
    perMonth: "/মাস", mostPopular: "সবচেয়ে জনপ্রিয়", perLineNote: "অথবা প্রতি লাইন ৳৫০০–৮০০ / মাস",
    valueLine: "একটা এয়ার ফ্রেইট বাঁচলেই বছরের সাবস্ক্রিপশন উঠে আসে।",
    demoLogins: "ডেমো লগইন (পাসওয়ার্ড: demo1234)",
    faq: "প্রশ্নোত্তর", signOut: "সাইন আউট", saveEntry: "সেভ করুন", saving: "সেভ হচ্ছে…",
    production: "উৎপাদন", target: "লক্ষ্য", efficiency: "দক্ষতা", defect: "ত্রুটি",
    attendance: "উপস্থিতি", shipmentRisk: "শিপমেন্ট ঝুঁকি", workersPresent: "কর্মী উপস্থিত", downtime: "বন্ধের কারণ",
  },
} as const;

type Key = keyof typeof dict.en;
const Ctx = createContext<{ lang: Lang; setLang: (l: Lang) => void; t: (k: Key) => string }>({
  lang: "en", setLang: () => {}, t: (k) => dict.en[k],
});

const LANG_EVENT = "garmentline-lang-change";
function subscribeLang(onChange: () => void) {
  window.addEventListener("storage", onChange);
  window.addEventListener(LANG_EVENT, onChange);
  return () => { window.removeEventListener("storage", onChange); window.removeEventListener(LANG_EVENT, onChange); };
}
function readLang(): Lang {
  const v = localStorage.getItem("garmentline-lang");
  return v === "bn" ? "bn" : "en";
}
export function LanguageProvider({ children }: { children: ReactNode }) {
  const lang = useSyncExternalStore(subscribeLang, readLang, () => "en" as Lang);
  const setLang = useCallback((l: Lang) => {
    localStorage.setItem("garmentline-lang", l);
    window.dispatchEvent(new Event(LANG_EVENT));
  }, []);
  return <Ctx.Provider value={{ lang, setLang, t: (k) => dict[lang][k] }}>{children}</Ctx.Provider>;
}
export const useLang = () => useContext(Ctx);

/** Segmented বাং | EN pill (design §3.1). */
export function LanguageToggle({ dark = false }: { dark?: boolean }) {
  const { lang, setLang } = useLang();
  const base = "px-2.5 py-1 text-xs font-bold rounded-full transition-colors";
  return (
    <div
      className="flex items-center rounded-full border p-0.5"
      style={{ borderColor: dark ? "rgba(255,255,255,.25)" : "var(--border-color)", background: dark ? "rgba(255,255,255,.08)" : "var(--surface)" }}
      role="group" aria-label="Language / ভাষা"
    >
      <button type="button" onClick={() => setLang("bn")} aria-pressed={lang === "bn"} className={base}
        style={lang === "bn" ? { background: "var(--brand)", color: "#fff" } : { color: dark ? "#cfe3de" : "var(--text-muted)" }}>বাং</button>
      <button type="button" onClick={() => setLang("en")} aria-pressed={lang === "en"} className={base}
        style={lang === "en" ? { background: "var(--brand)", color: "#fff" } : { color: dark ? "#cfe3de" : "var(--text-muted)" }}>EN</button>
    </div>
  );
}
