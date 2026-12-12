import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-xl px-4 py-24 text-center">
      <p className="text-6xl font-extrabold" style={{ color: "var(--brand)" }}>404</p>
      <h1 className="mt-4 text-2xl font-extrabold">Page not found</h1>
      <p className="bn mt-2 muted">এই পেজটি পাওয়া যায়নি।</p>
      <div className="mt-7 flex flex-wrap justify-center gap-3">
        <Link className="btn-primary" href="/">Go home / হোমে যান</Link>
        <Link className="btn-outline" href="/dashboard">Dashboard</Link>
      </div>
    </div>
  );
}
