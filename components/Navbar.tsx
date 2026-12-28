/*
   ____  _____ ____    _    _     ___ _   _ __  __
  |  _ \| ____/ ___|  / \  | |   |_ _| | | |  \/  |
  | |_) |  _|| |  _  / _ \ | |    | || | | | |\/| |
  |  _ <| |__| |_| |/ ___ \| |___ | || |_| | |  | |
  |_| \_\_____\____/_/   \_\_____|___|\___/|_|  |_|
  REGALIUM WEBSITE
  NAVIGATION
  Site navigation, responsive menu, and wallet entry point.
*/
"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
// import { ChevronDown, Gamepad2, Compass } from "lucide-react";

const WalletConnectControl = dynamic(() => import("@/components/WalletConnectControl").then((mod) => mod.WalletConnectControl), { ssr: false });

// const gamesMenu = {
//   skyMavis: [
//     { name: "Regalium Arena", tag: "GAME", desc: "Skill-based gaming and player rewards" },
//     { name: "Regalium: Devil's Trial", tag: "BETA", desc: "A challenging platform game" },
//     { name: "RGLM Game Store", tag: "SOON", desc: "Games across the Regalium Tokens ecosystem" },
//   ],
//   thirdParty: [
//     { name: "RGLM Token", desc: "The utility token powering Regalium Tokens" },
//     { name: "Token Presale", desc: "Participate in the RGLM presale" },
//     { name: "Community", desc: "Connect with the Regalium Tokens community" },
//   ],
// };

export function Navbar() {
  // const [openDropdown, setOpenDropdown] = useState(false);
  const [walletRequested, setWalletRequested] = useState(false);
  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 py-3 sm:px-6">
      <nav className="mx-auto flex max-w-7xl items-center justify-between border-b border-white/15 bg-[#0B131E]/90 px-2 py-3 backdrop-blur-md sm:px-4">
        <a href="/" className="group flex items-center gap-2.5" aria-label="Regalium Tokens home">
          <img src="/regalium-logo.svg" alt="Regalium Tokens" width="38" height="38" className="h-9 w-9 object-contain transition-transform duration-300 group-hover:rotate-[-6deg] group-hover:scale-105" />
          <span className="font-display text-lg font-semibold tracking-[-.04em] text-white sm:text-xl">Regalium Tokens</span>
        </a>
        <div className="hidden items-center gap-7 text-sm font-medium text-slate-300 md:flex">
          {/* Games dropdown temporarily disabled; retained here for easy restoration.
          <div className="relative" onMouseEnter={() => setOpenDropdown(true)} onMouseLeave={() => setOpenDropdown(false)}>
            <button aria-expanded={openDropdown} onClick={() => setOpenDropdown((value) => !value)} className="flex items-center gap-1 py-2 transition-colors duration-300 hover:text-amber-300">Games <ChevronDown className="h-4 w-4" /></button>
            {openDropdown && <div className="absolute left-0 top-full w-[520px] pt-3"><div className="grid grid-cols-2 gap-5 border border-white/15 bg-[#101B29] p-6 shadow-2xl">
              <div><p className="mb-3 flex items-center gap-2 text-[10px] font-bold uppercase tracking-wider text-amber-300"><Gamepad2 className="h-3.5 w-3.5" /> Games that support RGLM</p><div className="space-y-3">{gamesMenu.skyMavis.map((item) => <a key={item.name} href="#ecosystem" className="block py-1 transition-transform duration-300 hover:translate-x-1"><span className="flex items-center gap-2 text-sm font-semibold text-white">{item.name}<span className="text-[9px] text-amber-300">{item.tag}</span></span><span className="mt-1 block text-xs text-slate-400">{item.desc}</span></a>)}</div></div>
              <div><p className="mb-3 flex items-center gap-2 text-[10px] font-bold uppercase tracking-wider text-amber-300"><Compass className="h-3.5 w-3.5" /> Token & community</p><div className="space-y-3">{gamesMenu.thirdParty.map((item) => <a key={item.name} href="#ecosystem" className="block py-1 transition-transform duration-300 hover:translate-x-1"><span className="text-sm font-semibold text-white">{item.name}</span><span className="mt-1 block text-xs text-slate-400">{item.desc}</span></a>)}</div></div>
            </div></div>}
          </div>
          */}
          <a href="/guide" className="transition-colors duration-300 hover:text-amber-300">How to use RGLM</a><a href="#stats" className="transition-colors duration-300 hover:text-amber-300">Tokenomics</a><a href="#lore" className="transition-colors duration-300 hover:text-amber-300">Development</a><a href="#ecosystem" className="transition-colors duration-300 hover:text-amber-300">Utility</a><a href="#faqs" className="transition-colors duration-300 hover:text-amber-300">FAQs</a><a href="#trailer" className="transition-colors duration-300 hover:text-amber-300">Community</a>
        </div>
        <a href="/guide" className="mr-2 text-xs font-bold uppercase tracking-wide text-amber-200 md:hidden">Guide</a>
        {walletRequested ? <WalletConnectControl /> : <button onClick={() => setWalletRequested(true)} className="border border-amber-300/60 px-4 py-2.5 text-xs font-bold uppercase tracking-wide text-amber-200 transition-all duration-300 hover:bg-amber-300 hover:text-[#101722] active:translate-y-0.5 sm:text-sm">Connect wallet</button>}
      </nav>
    </header>
  );
}
