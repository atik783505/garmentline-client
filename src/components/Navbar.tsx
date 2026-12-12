"use client";
import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { FiMenu, FiX } from "react-icons/fi";
import Logo from "./Logo";
import { useLang, LanguageToggle } from "./LanguageProvider";

export default function Navbar() {
  const { t } = useLang();
  const path = usePathname();
  const [open, setOpen] = useState(false);
  // Dashboard has its own dark sidebar shell; sign-in is split-screen (design §3).
  if (path.startsWith("/dashboard") || path.startsWith("/auth")) return null;

  const links: [string, string][] = [
    [t("features"), "/#features"],
    [t("howItWorks"), "/#how"],
    [t("pricing"), "/#pricing"],
    [t("dashboard"), "/dashboard"],
  ];
  return (
    <header className="no-print sticky top-0 z-40 border-b backdrop-blur" style={{ background: "color-mix(in srgb, var(--surface) 92%, transparent)", borderColor: "var(--border-color)" }}>
      <nav className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3 sm:px-6" aria-label="Main">
        <Logo tagline />
        <div className="hidden items-center gap-6 text-sm font-semibold lg:flex">
          {links.map(([label, href]) => (
            <Link key={href} href={href} className="hover:opacity-70">{label}</Link>
          ))}
        </div>
        <div className="flex items-center gap-2 sm:gap-3">
          <LanguageToggle />
          <Link href="/auth/signin" className="hidden text-sm font-bold hover:opacity-70 sm:block">{t("signin")}</Link>
          <Link href="/auth/signin" className="btn-primary hidden !min-h-10 !px-4 !py-2 text-sm sm:inline-flex">{t("start")}</Link>
          <button type="button" className="rounded-lg p-2 lg:hidden" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} onClick={() => setOpen(!open)}>
            {open ? <FiX size={22} /> : <FiMenu size={22} />}
          </button>
        </div>
      </nav>
      {open && (
        <div className="border-t px-4 py-3 lg:hidden" style={{ borderColor: "var(--border-color)", background: "var(--surface)" }}>
          <div className="flex flex-col gap-1 text-sm font-semibold">
            {links.map(([label, href]) => (
              <Link key={href} href={href} onClick={() => setOpen(false)} className="rounded-lg px-3 py-2.5" style={{ background: "var(--surface-muted)" }}>{label}</Link>
            ))}
            <Link href="/auth/signin" onClick={() => setOpen(false)} className="btn-primary mt-2">{t("start")}</Link>
          </div>
        </div>
      )}
    </header>
  );
}
