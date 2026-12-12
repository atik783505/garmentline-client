import Link from "next/link";

export default function Unauthorized() {
  return (
    <div className="mx-auto max-w-xl px-4 py-24 text-center">
      <h1 className="text-3xl font-extrabold">Unauthorized / অনুমতি নেই</h1>
      <p className="mt-3 muted">Your role cannot open this dashboard. Sign in with the right role account.</p>
      <p className="bn mt-1 muted">আপনার রোল দিয়ে এই ড্যাশবোর্ড খোলা যাবে না। সঠিক রোলের অ্যাকাউন্ট দিয়ে সাইন ইন করুন।</p>
      <Link className="btn-primary mt-7" href="/auth/signin">Sign in / সাইন ইন</Link>
    </div>
  );
}
