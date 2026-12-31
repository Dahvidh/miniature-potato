/*
   ____  _____ ____    _    _     ___ _   _ __  __
  |  _ \\| ____/ ___|  / \\  | |   |_ _| | | |  \\/  |
  | |_) |  _|| |  _  / _ \\ | |    | || | | | |\\/| |
  |  _ <| |__| |_| |/ ___ \\| |___ | || |_| | |  | |
  |_| \\_\\_____\\____/_/   \\_\\_____|___|\\___/|_|  |_|
  REGALIUM WEBSITE
  NAVIGATION
  Responsive desktop navigation and mobile menu.
*/
"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import { Menu, X } from "lucide-react";

const WalletConnectControl = dynamic(() => import("@/components/WalletConnectControl").then((mod) => mod.WalletConnectControl), { ssr: false });

const links = [
  { href: "/guide", label: "How to use RGLM" },
  { href: "/#stats", label: "Tokenomics" },
  { href: "/#lore", label: "Development" },
  { href: "/#ecosystem", label: "Utility" },
  { href: "/#faqs", label: "FAQs" },
  { href: "/#trailer", label: "Community" },
];

export function Navbar() {
  const [walletRequested, setWalletRequested] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const linkClass = "block rounded-xl px-4 py-3 text-sm font-medium text-slate-200 transition-all duration-200 hover:bg-[#1b2b3e] hover:text-amber-200 hover:shadow-[5px_5px_10px_rgba(0,0,0,0.28),-5px_-5px_10px_rgba(255,255,255,0.035)] active:shadow-[inset_4px_4px_8px_rgba(0,0,0,0.3),inset_-4px_-4px_8px_rgba(255,255,255,0.035)]";

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 py-3 sm:px-6">
      <nav className="relative mx-auto flex max-w-7xl items-center justify-between bg-white/[0.06] border border-white/15 px-2 py-3 backdrop-blur-2xl sm:px-4">
        <a href="/" className="group flex items-center gap-2.5" aria-label="Regalium Tokens home" onClick={() => setMenuOpen(false)}>
          <img src="/regalium-logo.svg" alt="Regalium Tokens" width="38" height="38" className="h-9 w-9 object-contain transition-transform duration-300 group-hover:rotate-[-6deg] group-hover:scale-105" />
          <span className="font-display text-lg font-semibold tracking-[-.04em] text-white sm:text-xl">Regalium Tokens</span>
        </a>

        <div className="hidden items-center gap-7 text-sm font-medium text-slate-300 md:flex">
          {links.map((link) => <a key={link.href} href={link.href} className="transition-colors duration-300 hover:text-amber-300">{link.label === "How to use RGLM" ? "Guide" : link.label}</a>)}
        </div>

        <div className="hidden md:block">
          {walletRequested ? <WalletConnectControl /> : <button type="button" onClick={() => setWalletRequested(true)} className="border border-amber-300/60 px-4 py-2.5 text-xs font-bold uppercase tracking-wide text-amber-200 transition-all duration-300 hover:bg-amber-300 hover:text-[#101722] active:translate-y-0.5 sm:text-sm">Connect wallet</button>}
        </div>

        <button
          type="button"
          className={`inline-flex h-11 w-11 items-center justify-center border text-white transition-all duration-300 md:hidden ${menuOpen ? "border-white/[0.06] bg-[#172536] text-amber-200 shadow-[inset_5px_5px_10px_rgba(0,0,0,0.42),inset_-5px_-5px_10px_rgba(255,255,255,0.055)]" : "border-white/15 bg-white/[0.06] backdrop-blur-2xl shadow-[0_8px_24px_rgba(0,0,0,0.18)] hover:bg-white/[0.10] hover:text-amber-300"}`}
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>

        <div
          id="mobile-navigation"
          aria-hidden={!menuOpen}
          inert={!menuOpen}
          className={`absolute left-0 right-0 top-full z-20 overflow-hidden px-4 transition-all duration-300 ease-out md:hidden ${
            menuOpen
              ? "visible translate-y-2 scale-100 border border-white/[0.07] rounded-2xl bg-[#172536] pb-5 pt-4 opacity-100 shadow-[9px_9px_22px_rgba(0,0,0,0.42),-7px_-7px_20px_rgba(255,255,255,0.045),0_22px_42px_rgba(0,0,0,0.34)]"
              : "invisible -translate-y-1 scale-[0.98] rounded-2xl border border-white/15 bg-white/[0.07] py-0 opacity-0 shadow-[0_8px_28px_rgba(0,0,0,0.18)] backdrop-blur-2xl"
          }`}
        >
          <div className={`rounded-xl p-2 transition-all duration-300 ${
            menuOpen
              ? "space-y-1 bg-[#152334] shadow-[inset_6px_6px_12px_rgba(0,0,0,0.34),inset_-6px_-6px_12px_rgba(255,255,255,0.035)]"
              : "space-y-1 bg-white/[0.035] shadow-none"
          }`}>
            {links.map((link) => (
              <a key={link.href} href={link.href} className={linkClass} onClick={() => setMenuOpen(false)}>{link.label}</a>
            ))}
          </div>
          <div className={`mt-4 pt-1 transition-all duration-300 ${
            menuOpen ? "opacity-100" : "opacity-0"
          }`}>
            {walletRequested ? <WalletConnectControl /> : <button type="button" onClick={() => setWalletRequested(true)} className="w-full rounded-xl border border-white/[0.08] bg-[#1a2b3e] px-5 py-3.5 text-xs font-bold uppercase tracking-wide text-amber-200 shadow-[5px_5px_10px_rgba(0,0,0,0.3),-5px_-5px_10px_rgba(255,255,255,0.035)] transition-all duration-300 hover:text-amber-100 active:shadow-[inset_4px_4px_8px_rgba(0,0,0,0.32),inset_-4px_-4px_8px_rgba(255,255,255,0.035)]">Connect wallet</button>}
          </div>
        </div>
      </nav>
    </header>
  );
}
