"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import type { IconType } from "react-icons";
import {
  FiAlertTriangle, FiBarChart2, FiBriefcase, FiCheckSquare, FiClock,
  FiGrid, FiLayers, FiLogOut, FiPackage, FiSearch, FiUsers,
} from "react-icons/fi";
import type { Role, User } from "@/lib/types";
import { logout } from "@/lib/actions/auth";
import { LogoMark } from "@/components/Logo";
import { LanguageToggle, useLang } from "@/components/LanguageProvider";

interface NavItem { label: string; labelBn: string; slug: string; icon: IconType }
const nav: Record<Role, NavItem[]> = {
  owner: [
    { label: "Overview", labelBn: "সারসংক্ষেপ", slug: "", icon: FiGrid },
    { label: "Buyers", labelBn: "বায়ার", slug: "buyers", icon: FiBriefcase },
    { label: "Orders", labelBn: "অর্ডার", slug: "orders", icon: FiPackage },
    { label: "Lines", labelBn: "লাইন", slug: "lines", icon: FiLayers },
    { label: "Reports", labelBn: "রিপোর্ট", slug: "reports", icon: FiBarChart2 },
  ],
  manager: [
    { label: "Overview", labelBn: "সারসংক্ষেপ", slug: "", icon: FiGrid },
    { label: "Orders", labelBn: "অর্ডার", slug: "orders", icon: FiPackage },
    { label: "Lines", labelBn: "লাইন", slug: "lines", icon: FiLayers },
    { label: "Reports", labelBn: "রিপোর্ট", slug: "reports", icon: FiBarChart2 },
  ],
  supervisor: [
    { label: "My line", labelBn: "আমার লাইন", slug: "", icon: FiGrid },
    { label: "Production entry", labelBn: "প্রোডাকশন এন্ট্রি", slug: "production", icon: FiClock },
    { label: "Downtime", labelBn: "ডাউনটাইম", slug: "downtime", icon: FiAlertTriangle },
  ],
  qc: [
    { label: "Overview", labelBn: "সারসংক্ষেপ", slug: "", icon: FiGrid },
    { label: "Defect entry", labelBn: "ত্রুটি এন্ট্রি", slug: "defects", icon: FiSearch },
  ],
  hr: [
    { label: "Overview", labelBn: "সারসংক্ষেপ", slug: "", icon: FiGrid },
    { label: "Attendance", labelBn: "উপস্থিতি", slug: "attendance", icon: FiCheckSquare },
    { label: "Workers", labelBn: "কর্মী", slug: "workers", icon: FiUsers },
  ],
  merchandiser: [
    { label: "Overview", labelBn: "সারসংক্ষেপ", slug: "", icon: FiGrid },
    { label: "Orders", labelBn: "অর্ডার", slug: "orders", icon: FiPackage },
    { label: "Shipment risk", labelBn: "শিপমেন্ট ঝুঁকি", slug: "risk", icon: FiAlertTriangle },
  ],
};

const roleTitle: Record<Role, string> = {
  owner: "Owner", manager: "Manager", supervisor: "Supervisor", qc: "QC", hr: "HR", merchandiser: "Merchandiser",
};

export default function DashboardSidebar({ user }: { user: User }) {
  const path = usePathname();
  const { lang, t } = useLang();
  const bn = lang === "bn";
  const base = `/dashboard/${user.role}`;
  const items = nav[user.role];
  const hrefOf = (slug: string) => (slug ? `${base}/${slug}` : base);
  const isActive = (slug: string) => path === hrefOf(slug);
  const initials = user.name.split(" ").map((w) => w[0]).slice(0, 2).join("").toUpperCase();

  return (
    <>
      {/* Desktop / tablet sidebar — dark teal control room (design §3.1) */}
      <aside className="no-print sticky top-0 hidden h-screen w-[248px] shrink-0 flex-col text-white md:flex" style={{ background: "var(--brand-dark)" }}>
        <div className="flex items-center gap-2.5 px-5 pb-2 pt-6">
          <LogoMark size={34} />
          <span className="leading-none">
            <span className="text-lg font-extrabold tracking-tight">Garment<span style={{ color: "#2dd4bf" }}>Line</span></span>
            <span className="mt-1 block text-[10px] font-semibold uppercase tracking-widest" style={{ color: "#8fb3ab" }}>Garment Factory OS</span>
          </span>
        </div>
        <p className="px-5 pb-4 pt-2 text-xs" style={{ color: "#8fb3ab" }}>{user.factory ?? "Demo Apparels Ltd."}</p>
        <nav className="flex-1 space-y-1 overflow-y-auto px-3" aria-label="Dashboard">
          {items.map(({ label, labelBn, slug, icon: Icon }) => {
            const active = isActive(slug);
            return (
              <Link
                key={slug || "overview"} href={hrefOf(slug)} aria-current={active ? "page" : undefined}
                className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold transition-colors"
                style={active ? { background: "var(--brand)", color: "#fff" } : { color: "#cfe3de" }}
              >
                <Icon size={18} aria-hidden /> <span className={bn ? "bn" : ""}>{bn ? labelBn : label}</span>
              </Link>
            );
          })}
        </nav>
        <div className="mx-3 mb-3 rounded-xl p-3.5 text-xs leading-relaxed" style={{ background: "rgba(255,255,255,.07)", color: "#b9d4ce" }}>
          <p className="font-bold text-white">{bn ? "সাহায্য লাগবে?" : "Need help?"}</p>
          <p className={bn ? "bn" : ""}>{bn ? "সুপারভাইজার এন্ট্রি ফোন থেকে ৩০ সেকেন্ডে হয়।" : "Supervisor entry takes 30 seconds from a phone."}</p>
        </div>
        <div className="border-t px-4 py-4" style={{ borderColor: "rgba(255,255,255,.12)" }}>
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-sm font-extrabold text-white" style={{ background: "var(--brand)" }} aria-hidden>{initials}</span>
            <span className="min-w-0 leading-tight">
              <span className="block truncate text-sm font-bold">{user.name}</span>
              <span className="block text-xs" style={{ color: "#8fb3ab" }}>{roleTitle[user.role]}</span>
            </span>
          </div>
          <form action={logout} className="mt-3">
            <button className="flex w-full items-center justify-center gap-2 rounded-xl border py-2 text-sm font-bold hover:bg-white/10" style={{ borderColor: "rgba(255,255,255,.25)" }}>
              <FiLogOut aria-hidden /> {t("signOut")}
            </button>
          </form>
        </div>
      </aside>

      {/* Mobile header + bottom nav (design §3.3) */}
      <div className="no-print sticky top-0 z-40 flex items-center justify-between gap-3 px-4 py-3 text-white md:hidden" style={{ background: "var(--brand-dark)" }}>
        <span className="flex items-center gap-2">
          <LogoMark size={30} />
          <span className="leading-none">
            <span className="font-extrabold">Garment<span style={{ color: "#2dd4bf" }}>Line</span></span>
            <span className="mt-0.5 block text-[11px]" style={{ color: "#8fb3ab" }}>{roleTitle[user.role]} · {user.name}</span>
          </span>
        </span>
        <span className="flex items-center gap-2">
          <LanguageToggle dark />
          <form action={logout}>
            <button aria-label={t("signOut")} className="rounded-lg border p-2" style={{ borderColor: "rgba(255,255,255,.25)" }}><FiLogOut aria-hidden /></button>
          </form>
        </span>
      </div>
      <nav className="no-print fixed inset-x-0 bottom-0 z-40 flex border-t md:hidden" style={{ background: "var(--surface)", borderColor: "var(--border-color)" }} aria-label="Dashboard">
        {items.slice(0, 5).map(({ label, labelBn, slug, icon: Icon }) => {
          const active = isActive(slug);
          return (
            <Link key={slug || "overview"} href={hrefOf(slug)} aria-current={active ? "page" : undefined}
              className="flex min-h-[56px] flex-1 flex-col items-center justify-center gap-0.5 px-1 py-1.5 text-[11px] font-bold"
              style={{ color: active ? "var(--brand)" : "var(--text-muted)" }}>
              <Icon size={20} aria-hidden />
              <span className={`max-w-full truncate ${bn ? "bn" : ""}`}>{bn ? labelBn : label}</span>
            </Link>
          );
        })}
      </nav>
    </>
  );
}

/** Sticky top bar for dashboard content (design §3.1). */
export function DashboardTopBar({ user }: { user: User }) {
  const path = usePathname();
  const { lang } = useLang();
  const bn = lang === "bn";
  const segment = path.split("/").filter(Boolean).pop() ?? "";
  const title = segment === user.role || segment === "dashboard"
    ? `${roleTitle[user.role]} ${bn ? "ড্যাশবোর্ড" : "dashboard"}`
    : segment.replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());
  const today = new Date().toLocaleDateString(bn ? "bn-BD" : "en-GB", { day: "numeric", month: "short", year: "numeric" });
  return (
    <div className="no-print sticky top-0 z-30 hidden items-center justify-between gap-4 border-b px-6 py-3.5 backdrop-blur md:flex"
      style={{ background: "color-mix(in srgb, var(--surface) 92%, transparent)", borderColor: "var(--border-color)" }}>
      <div className="leading-tight">
        <p className={`font-extrabold ${bn ? "bn" : ""}`}>{title}</p>
        <p className="text-xs muted">{user.factory ?? "Demo Apparels Ltd."} · {today}</p>
      </div>
      <div className="flex items-center gap-3">
        <LanguageToggle />
        <span className="rounded-full px-3 py-1.5 text-xs font-bold" style={{ background: "var(--brand-soft)", color: "var(--brand)" }}>{roleTitle[user.role]}</span>
      </div>
    </div>
  );
}
