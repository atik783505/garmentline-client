import Link from "next/link";
export default function Unauthorized(){return <div className="mx-auto max-w-xl px-4 py-20 text-center"><h1 className="text-3xl font-extrabold">Unauthorized</h1><p className="mt-3">Your role cannot open this dashboard. Sign in with the right role account.</p><Link className="mt-5 inline-block font-bold underline" href="/auth/signin">Sign in</Link></div>;}
