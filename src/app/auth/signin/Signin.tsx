"use client";
import { useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { FiCheckCircle, FiEye, FiEyeOff } from "react-icons/fi";
import { login } from "@/lib/actions/auth";
import type { User } from "@/lib/types";
import Logo from "@/components/Logo";
import { LanguageToggle, useLang } from "@/components/LanguageProvider";

const roles = ["owner", "manager", "supervisor", "qc", "hr", "merchandiser"] as const;

export default function Signin() {
  const router = useRouter();
  const { lang } = useLang();
  const bn = lang === "bn";
  const [busy, setBusy] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [show, setShow] = useState(false);
  const [error, setError] = useState("");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setBusy(true);
    setError("");
    const res = await login(email.trim(), password);
    setBusy(false);
    if (!res.success) {
      setError(res.message);
      toast.error(res.message);
      return;
    }
    toast.success(res.message);
    router.push(`/dashboard/${(res.data as User).role}`);
    router.refresh();
  }

  function fillDemo(role: string) {
    setEmail(`${role}@demo.garmentline`);
    setPassword("demo1234");
    setError("");
  }

  return (
    <div className="grid min-h-screen lg:grid-cols-2">
      {/* Left dark teal panel (design §4.2) */}
      <section className="relative hidden flex-col justify-between overflow-hidden p-10 text-white lg:flex" style={{ background: "var(--brand-dark)" }}>
        <div aria-hidden className="pointer-events-none absolute inset-0" style={{ background: "radial-gradient(520px 320px at 90% 0%, rgba(45,212,191,.28), transparent 65%), radial-gradient(420px 280px at 0% 100%, rgba(245,158,11,.20), transparent 60%)" }} />
        <div className="relative"><Logo dark tagline /></div>
        <div className="relative max-w-md">
          <h1 className={`text-4xl font-extrabold leading-tight ${bn ? "bn" : ""}`}>
            {bn ? "সকাল ১১টাতেই জানুন আজকের শিপমেন্ট ঝুঁকিতে আছে কি না" : "Know by 11am if today's shipment is in danger"}
          </h1>
          <ul className="mt-7 space-y-3.5 text-[15px] font-medium" style={{ color: "#cfe3de" }}>
            {[
              bn ? "লাইন অনুযায়ী ঘণ্টার প্রোডাকশন ও দক্ষতা" : "Line-wise hourly production & efficiency",
              bn ? "ত্রুটি, DHU আর Pareto — শীর্ষ কারণ আগে ঠিক করুন" : "Defects, DHU & Pareto — fix the top cause first",
              bn ? "শিপমেন্ট ঝুঁকি AI ব্যাখ্যাসহ, দিন আগেই" : "Shipment risk with AI explanation, days early",
            ].map((line) => (
              <li key={line} className={`flex items-start gap-2.5 ${bn ? "bn" : ""}`}>
                <FiCheckCircle aria-hidden className="mt-0.5 shrink-0" style={{ color: "#2dd4bf" }} /> {line}
              </li>
            ))}
          </ul>
        </div>
        <p className="relative text-sm" style={{ color: "#8fb3ab" }}>
          Demo factory: Gazipur · 6 lines · <span className="font-bold text-white">Demo data</span> clearly labelled
        </p>
      </section>

      {/* Right form */}
      <section className="flex items-center justify-center px-4 py-10 sm:px-6">
        <div className="w-full max-w-md">
          <div className="mb-8 flex items-center justify-between gap-3">
            <span className="lg:invisible"><Logo tagline /></span>
            <LanguageToggle />
          </div>
          <h2 className={`text-3xl font-extrabold tracking-tight ${bn ? "bn" : ""}`}>{bn ? "সাইন ইন করুন" : "Sign in"}</h2>
          <p className={`mt-2 text-sm muted ${bn ? "bn" : ""}`}>
            {bn ? "আপনার রোলের ড্যাশবোর্ডে যেতে সাইন ইন করুন।" : "Sign in to open your role dashboard."}
          </p>

          <form onSubmit={onSubmit} className="mt-7 space-y-4" noValidate={false}>
            <label className="block text-sm font-semibold">
              Email
              <input name="email" type="email" required autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)}
                placeholder="owner@demo.garmentline" className="input mt-1.5" />
            </label>
            <label className="block text-sm font-semibold">
              {bn ? "পাসওয়ার্ড" : "Password"}
              <span className="relative mt-1.5 block">
                <input name="password" type={show ? "text" : "password"} required autoComplete="current-password" value={password}
                  onChange={(e) => setPassword(e.target.value)} placeholder="demo1234" className="input !pr-12" />
                <button type="button" onClick={() => setShow(!show)} aria-label={show ? "Hide password" : "Show password"}
                  className="absolute right-2 top-1/2 -translate-y-1/2 rounded-lg p-2 muted">
                  {show ? <FiEyeOff aria-hidden /> : <FiEye aria-hidden />}
                </button>
              </span>
            </label>
            {error && (
              <p role="alert" className="rounded-xl px-4 py-3 text-sm font-semibold" style={{ background: "var(--danger-soft)", color: "var(--danger)" }}>
                {error}
              </p>
            )}
            <button disabled={busy} className="btn-primary min-h-[52px] w-full text-base">
              {busy ? (bn ? "সাইন ইন হচ্ছে…" : "Signing in…") : bn ? "সাইন ইন / Sign in" : "Sign in / সাইন ইন"}
            </button>
          </form>

          <div className="card mt-7 !p-4" style={{ background: "var(--brand-soft)", borderColor: "transparent" }}>
            <p className="text-sm font-extrabold">{bn ? "ডেমো লগইন — রোলে চাপ দিন" : "Demo login — tap a role"}</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {roles.map((r) => (
                <button key={r} type="button" onClick={() => fillDemo(r)}
                  className="min-h-10 rounded-full px-3.5 py-1.5 text-sm font-bold capitalize"
                  style={email === `${r}@demo.garmentline`
                    ? { background: "var(--brand)", color: "#fff" }
                    : { background: "var(--surface)", color: "var(--brand)" }}>
                  {r}
                </button>
              ))}
            </div>
            <p className="mt-3 text-xs leading-relaxed muted">
              Password <code className="font-bold">demo1234</code> · {bn
                ? "ব্যাকএন্ড না থাকলেও ডেমো চলে, স্পষ্ট চিহ্নিত Demo data সহ।"
                : "Works offline with clearly-labelled Demo data when the backend is unreachable."}
            </p>
          </div>

          <p className="mt-6 text-center text-sm muted">
            <Link href="/" className="font-bold hover:underline" style={{ color: "var(--brand)" }}>← {bn ? "হোমে ফিরুন" : "Back to home"}</Link>
          </p>
        </div>
      </section>
    </div>
  );
}
