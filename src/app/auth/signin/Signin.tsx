"use client";
import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { login } from "@/lib/actions/auth";
import type { User } from "@/lib/types";
export default function Signin() {
  const router = useRouter(); const [busy, setBusy] = useState(false);
  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault(); setBusy(true);
    const fd = new FormData(e.currentTarget);
    const res = await login(String(fd.get("email")), String(fd.get("password")));
    setBusy(false);
    if (!res.success) { toast.error(res.message); return; }
    toast.success(res.message);
    router.push(`/dashboard/${(res.data as User).role}`); router.refresh();
  }
  return <form onSubmit={onSubmit} className="card mx-auto max-w-md">
    <h1 className="text-2xl font-extrabold">Sign in / সাইন ইন</h1>
    <label className="mt-5 block text-sm font-semibold">Email<input name="email" type="email" required placeholder="owner@demo.garmentline" className="input mt-1" /></label>
    <label className="mt-4 block text-sm font-semibold">Password<input name="password" type="password" required placeholder="demo1234" className="input mt-1" /></label>
    <button disabled={busy} className="mt-6 w-full rounded-full py-3 font-bold text-white disabled:opacity-60" style={{background:"var(--brand)"}}>{busy?"Signing in…":"Sign in"}</button>
    <p className="mt-4 text-sm" style={{color:"var(--text-muted)"}}>Demo: owner / manager / supervisor / qc / hr / merchandiser @demo.garmentline, password <code>demo1234</code> (works offline with labelled Demo data).</p>
  </form>;
}
