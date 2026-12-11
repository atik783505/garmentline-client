"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import type { Role, User } from "@/lib/types";
import { logout } from "@/lib/actions/auth";
const nav: Record<Role, [string, string][]> = {
  owner: [["Overview",""],["Buyers","buyers"],["Orders","orders"],["Lines","lines"],["Reports","reports"]],
  manager: [["Overview",""],["Orders","orders"],["Lines","lines"],["Reports","reports"]],
  supervisor: [["Overview",""],["Production entry","production"],["Downtime","downtime"]],
  qc: [["Overview",""],["Defect entry","defects"]],
  hr: [["Overview",""],["Attendance","attendance"],["Workers","workers"]],
  merchandiser: [["Overview",""],["Orders","orders"],["Shipment risk","risk"]],
};
export default function DashboardSidebar({ user }: { user: User }) {
  const path = usePathname();
  const base = `/dashboard/${user.role}`;
  return <aside className="w-full shrink-0 md:w-60">
    <div className="card sticky top-20">
      <p className="font-extrabold">{user.name}</p>
      <p className="text-sm capitalize" style={{color:"var(--text-muted)"}}>{user.role} · {user.factory ?? "GarmentLine"}</p>
      <nav className="mt-4 flex flex-wrap gap-2 md:flex-col">
        {nav[user.role].map(([label, slug]) => { const href = slug ? `${base}/${slug}` : base; const active = path === href;
          return <Link key={href} href={href} className="rounded-full px-3 py-2 text-sm font-semibold md:rounded-xl" style={active?{background:"var(--brand)",color:"#fff"}:{background:"var(--surface-muted)"}}>{label}</Link>; })}
      </nav>
      <form action={logout} className="mt-4"><button className="w-full rounded-xl border py-2 text-sm font-bold" style={{borderColor:"var(--border-color)"}}>Sign out</button></form>
    </div>
  </aside>;
}
