"use client";
import Link from "next/link";
import { useLang } from "./LanguageProvider";
export default function Navbar() {
  const { lang, setLang, t } = useLang();
  return (
    <header className="sticky top-0 z-40 border-b" style={{ background: "var(--bg-primary)", borderColor: "var(--border-color)" }}>
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <Link href="/" className="text-xl font-extrabold" style={{ color: "var(--brand)" }}>Garment<span style={{ color: "var(--accent)" }}>Line</span></Link>
        <div className="flex items-center gap-3 text-sm font-medium">
          <Link href="/">{t("home")}</Link><Link href="/#pricing">{t("pricing")}</Link><Link href="/dashboard">{t("dashboard")}</Link>
          <button onClick={() => setLang(lang === "en" ? "bn" : "en")} className="rounded-full border px-3 py-1" style={{ borderColor: "var(--border-color)" }}>{lang === "en" ? "বাংলা" : "English"}</button>
          <Link href="/auth/signin" className="rounded-full px-4 py-2 text-white" style={{ background: "var(--brand)" }}>{t("signin")}</Link>
        </div>
      </nav>
    </header>
  );
}
