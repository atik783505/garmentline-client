import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Toaster } from "react-hot-toast";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { LanguageProvider } from "@/components/LanguageProvider";
import "./globals.css";
export const metadata: Metadata = { title: "GarmentLine — Garment factory production & shipment risk", description: "Line-wise hourly production, efficiency, defects, attendance and shipment-risk alerts for Bangladesh garment factories." };
export default function RootLayout({ children }: { children: ReactNode }) {
  return <html lang="en"><body>
    <LanguageProvider><Navbar /><main className="min-h-[70vh]">{children}</main><Footer /><Toaster position="top-center" /></LanguageProvider>
  </body></html>;
}
