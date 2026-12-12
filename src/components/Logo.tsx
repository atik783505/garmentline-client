import Link from "next/link";

/** GarmentLine logo: teal rounded square, white G with stitch dashed line. */
export function LogoMark({ size = 36 }: { size?: number }) {
  return (
    <span
      aria-hidden
      className="inline-flex shrink-0 items-center justify-center rounded-[10px] font-extrabold text-white"
      style={{ width: size, height: size, background: "linear-gradient(135deg,#0f766e,#115e59)", fontSize: size * 0.52 }}
    >
      <svg width={size * 0.72} height={size * 0.72} viewBox="0 0 24 24" fill="none" aria-hidden>
        <path d="M19.5 12a7.5 7.5 0 1 1-2.2-5.3" stroke="#fff" strokeWidth="2.4" strokeLinecap="round" />
        <path d="M12 12h7.5" stroke="#f59e0b" strokeWidth="2.4" strokeLinecap="round" strokeDasharray="2.6 2.2" />
      </svg>
    </span>
  );
}

export default function Logo({ dark = false, tagline = false }: { dark?: boolean; tagline?: boolean }) {
  return (
    <Link href="/" className="flex items-center gap-2.5" aria-label="GarmentLine home">
      <LogoMark />
      <span className="leading-none">
        <span className="text-xl font-extrabold tracking-tight" style={{ color: dark ? "#fff" : "var(--text-primary)" }}>
          Garment<span style={{ color: dark ? "#2dd4bf" : "var(--brand)" }}>Line</span>
        </span>
        {tagline && (
          <span className="mt-0.5 block text-[11px] font-semibold uppercase tracking-widest" style={{ color: dark ? "#9db8b1" : "var(--text-muted)" }}>
            Garment Factory OS
          </span>
        )}
      </span>
    </Link>
  );
}
