"use client";
import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
export type Lang = "en" | "bn";
const dict = {
  en: { home:"Home", pricing:"Pricing", signin:"Sign in", dashboard:"Dashboard", heroTitle:"Know by 11am if today's shipment is in danger", heroSub:"GarmentLine tracks line-wise hourly production, efficiency, defects and downtime for Bangladesh garment factories — and flags shipment risk before it is too late.", start:"Start with demo", problem:"The problem", features:"Features", perMonth:"/month", demoLogins:"Demo logins (password: demo1234)" },
  bn: { home:"হোম", pricing:"মূল্য", signin:"সাইন ইন", dashboard:"ড্যাশবোর্ড", heroTitle:"সকাল ১১টাতেই জানুন আজকের শিপমেন্ট ঝুঁকিতে আছে কি না", heroSub:"GarmentLine বাংলাদেশের গার্মেন্টস কারখানার লাইন অনুযায়ী ঘণ্টার প্রোডাকশন, দক্ষতা, ত্রুটি ও ডাউনটাইম ট্র্যাক করে — এবং দেরি হওয়ার আগেই শিপমেন্টের ঝুঁকি জানিয়ে দেয়।", start:"ডেমো দিয়ে শুরু করুন", problem:"সমস্যা", features:"ফিচার", perMonth:"/মাস", demoLogins:"ডেমো লগইন (পাসওয়ার্ড: demo1234)" },
} as const;
type Key = keyof typeof dict.en;
const Ctx = createContext<{ lang: Lang; setLang: (l: Lang) => void; t: (k: Key) => string }>({ lang: "en", setLang: () => {}, t: (k) => dict.en[k] });
export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>("en");
  useEffect(() => { const v = localStorage.getItem("garmentline-lang"); if (v === "bn" || v === "en") setLangState(v); }, []);
  const setLang = (l: Lang) => { setLangState(l); localStorage.setItem("garmentline-lang", l); };
  return <Ctx.Provider value={{ lang, setLang, t: (k) => dict[lang][k] }}>{children}</Ctx.Provider>;
}
export const useLang = () => useContext(Ctx);
