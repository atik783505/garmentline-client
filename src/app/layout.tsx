import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Inter, Hind_Siliguri } from "next/font/google";
import { Toaster } from "react-hot-toast";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { LanguageProvider } from "@/components/LanguageProvider";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const hind = Hind_Siliguri({ subsets: ["bengali", "latin"], weight: ["400", "500", "600", "700"], variable: "--font-hind", display: "swap" });

export const metadata: Metadata = {
  title: "GarmentLine — Garment Factory OS | Production & Shipment Risk",
  description: "Line-wise hourly production, SMV efficiency, QC defects (DHU), attendance, downtime and shipment-risk alerts for Bangladesh garment factories. Bangla + English.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${hind.variable}`}>
      <body>
        <LanguageProvider>
          <Navbar />
          <main className="min-h-[70vh]">{children}</main>
          <Footer />
          <Toaster position="top-center" toastOptions={{ style: { borderRadius: "12px", fontWeight: 600 } }} />
        </LanguageProvider>
      </body>
    </html>
  );
}
