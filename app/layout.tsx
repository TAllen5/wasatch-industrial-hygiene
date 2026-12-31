import type { Metadata, Viewport } from "next";
import { Manrope } from "next/font/google";
import "./globals.css";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { origin, siteName } from "../lib/site";

const manrope = Manrope({ subsets: ["latin"], variable: "--font-manrope", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(origin),
  title: siteName,
  description: "Industrial hygiene, safety consulting and occupational health support for employers in Utah and across the Western United States.",
};

export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: "#071927" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en" className={manrope.variable}><body><Header />{children}<Footer /></body></html>;
}
