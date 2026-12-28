/*
   ____  _____ ____    _    _     ___ _   _ __  __
  |  _ \| ____/ ___|  / \  | |   |_ _| | | |  \/  |
  | |_) |  _|| |  _  / _ \ | |    | || | | | |\/| |
  |  _ <| |__| |_| |/ ___ \| |___ | || |_| | |  | |
  |_| \_\_____\____/_/   \_\_____|___|\___/|_|  |_|
  REGALIUM WEBSITE
  ROOT APPLICATION LAYOUT
  Defines the document shell, metadata, and global providers.
*/
import type { Metadata } from "next";
import { Space_Grotesk, DM_Sans } from "next/font/google";
import { AppProviders } from "./providers";
import { InitialRegaliumLoader } from "@/components/InitialRegaliumLoader";
import "./globals.css";

const display = Space_Grotesk({ subsets: ["latin"], weight: ["500", "600", "700"], variable: "--font-display" });
const body = DM_Sans({ subsets: ["latin"], weight: ["400", "500", "600", "700"], variable: "--font-sans" });

export const metadata: Metadata = {
  title: "Regalium Tokens — Play. Compete. Earn. Own.",
  description: "Regalium Token, a gameplay reward token, rewarding gamers and the global gaming ecosystem.",
  icons: { icon: [{ url: "/favicon.ico", sizes: "any" }, { url: "/favicon.png", type: "image/png", sizes: "64x64" }, { url: "/favicon.svg", type: "image/svg+xml" }], apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }] },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en" className={`${display.variable} ${body.variable}`}><body className="bg-[#0B131E] text-white font-sans antialiased selection:bg-amber-400 selection:text-slate-950"><AppProviders>{children}<InitialRegaliumLoader /></AppProviders></body></html>;
}
