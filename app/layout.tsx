import type { Metadata } from "next";
import { Fredoka, Plus_Jakarta_Sans } from "next/font/google";
import { AppProviders } from "./providers";
import { InitialRegaliumLoader } from "@/components/InitialRegaliumLoader";
import "./globals.css";

const fredoka = Fredoka({ subsets: ["latin"], weight: ["600", "700"], variable: "--font-display" });
const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"], weight: ["400", "600", "700"], variable: "--font-sans" });

export const metadata: Metadata = {
  title: "Regalium — Play. Compete. Earn. Own.",
  description: "Discover Regalium, a player-powered gaming ecosystem connected by the RGLM utility token on Polygon.",
  icons: {
    icon: [{ url: "/favicon.ico", sizes: "any" }, { url: "/regalium-mark.png", type: "image/png", sizes: "512x512" }],
    apple: [{ url: "/apple-icon.png", sizes: "180x180", type: "image/png" }],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en" className={`${fredoka.variable} ${jakarta.variable}`}><body className="bg-[#0B131E] text-white font-sans antialiased selection:bg-amber-400 selection:text-slate-950"><AppProviders>{children}<InitialRegaliumLoader /></AppProviders></body></html>;
}
