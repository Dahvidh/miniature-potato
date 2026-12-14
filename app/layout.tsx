import type { Metadata } from "next";
import { Space_Grotesk, DM_Sans } from "next/font/google";
import { AppProviders } from "./providers";
import { InitialRegaliumLoader } from "@/components/InitialRegaliumLoader";
import "./globals.css";

const display = Space_Grotesk({ subsets: ["latin"], weight: ["500", "600", "700"], variable: "--font-display" });
const body = DM_Sans({ subsets: ["latin"], weight: ["400", "500", "600", "700"], variable: "--font-sans" });

export const metadata: Metadata = {
  title: "Regalium Tokens — Play. Compete. Earn. Own.",
  description: "Discover Regalium Tokens, a player-powered gaming ecosystem connected by the RGLM utility token on Polygon.",
  icons: { icon: [{ url: "/regalium-logo.svg", type: "image/svg+xml" }] },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en" className={`${display.variable} ${body.variable}`}><body className="bg-[#0B131E] text-white font-sans antialiased selection:bg-amber-400 selection:text-slate-950"><AppProviders>{children}<InitialRegaliumLoader /></AppProviders></body></html>;
}
