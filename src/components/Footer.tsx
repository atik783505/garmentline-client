"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Logo from "./Logo";
import { useLang } from "./LanguageProvider";

export default function Footer() {
  const { lang } = useLang();
  const path = usePathname();
  if (path.startsWith("/dashboard") || path.startsWith("/auth")) return null;
  const bn = lang === "bn";
  return (
    <footer className="no-print mt-4" style={{ background: "var(--brand-dark)", color: "#cfe3de" }}>
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-4">
        <div className="md:col-span-2">
          <Logo dark tagline />
          <p className="mt-4 max-w-md text-sm leading-relaxed">
            {bn
              ? "লাইন অনুযায়ী ঘণ্টার প্রোডাকশন, দক্ষতা, ত্রুটি ও শিপমেন্ট ঝুঁকি — খাতা-কলম থেকে লাইভ ড্যাশবোর্ডে।"
              : "Line-wise hourly production, efficiency, defects and shipment risk — from register book to live dashboard."}
          </p>
          <p className="mt-3 text-xs" style={{ color: "#8fb3ab" }}>
            {bn ? "ডেমো ডেটা সব জায়গায় স্পষ্টভাবে চিহ্নিত।" : "Demo data is clearly labelled wherever it is shown."}
          </p>
        </div>
        <nav aria-label="Product">
          <p className="text-xs font-bold uppercase tracking-widest" style={{ color: "#8fb3ab" }}>{bn ? "প্রোডাক্ট" : "Product"}</p>
          <ul className="mt-3 space-y-2 text-sm font-medium">
            <li><Link className="hover:text-white" href="/#features">{bn ? "ফিচার" : "Features"}</Link></li>
            <li><Link className="hover:text-white" href="/#how">{bn ? "কীভাবে কাজ করে" : "How it works"}</Link></li>
            <li><Link className="hover:text-white" href="/#pricing">{bn ? "মূল্য" : "Pricing"}</Link></li>
            <li><Link className="hover:text-white" href="/auth/signin">{bn ? "লাইভ ডেমো" : "Live demo"}</Link></li>
          </ul>
        </nav>
        <nav aria-label="Dashboards">
          <p className="text-xs font-bold uppercase tracking-widest" style={{ color: "#8fb3ab" }}>{bn ? "ড্যাশবোর্ড" : "Dashboards"}</p>
          <ul className="mt-3 space-y-2 text-sm font-medium">
            {["Owner", "Manager", "Supervisor", "QC", "HR", "Merchandiser"].map((r) => (
              <li key={r}><Link className="hover:text-white" href="/auth/signin">{r}</Link></li>
            ))}
          </ul>
        </nav>
      </div>
      <div className="border-t" style={{ borderColor: "rgba(255,255,255,.12)" }}>
        <p className="mx-auto max-w-7xl px-4 py-4 text-xs sm:px-6" style={{ color: "#8fb3ab" }}>
          © {new Date().getFullYear()} GarmentLine — Garment Factory OS · Gazipur · Narayanganj · Savar
        </p>
      </div>
    </footer>
  );
}
