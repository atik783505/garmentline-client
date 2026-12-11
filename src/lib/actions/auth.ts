"use server";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { serverMutation } from "@/lib/core/server";
import { demoUsers } from "@/lib/demo-data";
import type { ActionResult, Role, User } from "@/lib/types";

export async function login(email: string, password: string): Promise<ActionResult> {
  const res = await serverMutation<{ token: string; user: User }>("/api/auth/login", { email, password });
  let token: string; let user: User; let demo = false;
  if (res?.token && res.user) { token = res.token; user = res.user; }
  else {
    const d = demoUsers[email.trim().toLowerCase()];
    if (!d || password !== "demo1234") return { success: false, message: "Backend unreachable and demo login did not match. Use a demo email below with password demo1234." };
    demo = true; token = `demo-token-${d.role}`;
    user = { id: `demo-${d.role}`, name: d.name, email, role: d.role as Role, factory: "Demo Apparels Ltd." };
  }
  const jar = await cookies();
  const opts = { httpOnly: true, sameSite: "lax" as const, path: "/", maxAge: 60 * 60 * 24 * 7 };
  jar.set("garmentline_token", token, opts);
  jar.set("garmentline_user", encodeURIComponent(JSON.stringify(user)), opts);
  return { success: true, demo, message: demo ? "Signed in with Demo data." : "Signed in.", data: user };
}
export async function logout() {
  const jar = await cookies();
  jar.delete("garmentline_token"); jar.delete("garmentline_user");
  redirect("/");
}
