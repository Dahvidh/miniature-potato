/*
   ____  _____ ____    _    _     ___ _   _ __  __
  |  _ \| ____/ ___|  / \  | |   |_ _| | | |  \/  |
  | |_) |  _|| |  _  / _ \ | |    | || | | | |\/| |
  |  _ <| |__| |_| |/ ___ \| |___ | || |_| | |  | |
  |_| \_\_____\____/_/   \_\_____|___|\___/|_|  |_|
  REGALIUM WEBSITE
  LEGACY HERO COMPONENT
  Legacy hero component retained in the codebase.
*/
"use client";

import { useOpenPresale } from "@/components/PresaleProvider";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { AddRglmToWalletButton } from "@/components/AddRglmToWalletButton";

export function HeroAtiasLegacy() {
  const onOpenRegister = useOpenPresale();
  return (
    <section className="regalium-hero relative min-h-[88svh] flex items-end overflow-hidden px-5 sm:px-8 lg:px-12 pt-32 pb-16 sm:pb-20">
      <div className="absolute inset-0 bg-[#0B131E]" aria-hidden="true" />
      <div className="absolute right-[-12rem] top-20 h-[34rem] w-[34rem] rounded-full bg-amber-400/[.045] blur-3xl" aria-hidden="true" />
      <div className="relative z-10 mx-auto grid w-full max-w-7xl items-end gap-12 lg:grid-cols-[1.5fr_.7fr] lg:gap-20">
        <div className="max-w-4xl">
          <p className="hero-enter mb-7 flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[.24em] text-amber-300">
            <span className="h-px w-9 bg-amber-300" /> REGALIUM TOKENS <span className="text-white/35">/ RGLM</span>
          </p>
          <h1 className="regalium-wordmark hero-enter hero-enter-1 max-w-5xl font-display text-[clamp(3.5rem,9.3vw,8.5rem)] font-semibold leading-[.88] tracking-[-.075em] text-white">
            GAMES.<br /><span className="text-amber-300">PLAYERS.</span><br />ONE TOKEN.
          </h1>
          <p className="hero-enter hero-enter-2 mt-8 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
            The team behind Regalium Tokens aims to build a profitable ecosystem for competitive games and the global gaming community, with plans to bring RGLM into supported games as a gameplay reward.
          </p>
          <p className="hero-enter hero-enter-2 mt-4 max-w-xl text-sm leading-relaxed text-slate-400">
            The games and reward features are still in development. The token is currently deployed on Polygon Amoy testnet.
          </p>
          <div className="hero-enter hero-enter-3 mt-9 flex flex-wrap items-center gap-5">
            <button onClick={onOpenRegister} className="regalium-primary-cta group inline-flex items-center gap-4 bg-amber-300 px-6 py-4 text-sm font-bold uppercase tracking-wide text-[#101722] transition duration-300 hover:bg-amber-200 active:translate-y-1">
              Buy RGLM <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
            </button>
            <a href="#ecosystem" className="group inline-flex items-center gap-3 py-3 text-sm font-semibold text-white/75 transition-colors duration-300 hover:text-amber-300">
              How it fits together <ArrowDownRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-y-1 group-hover:translate-x-1" />
            </a>
            <AddRglmToWalletButton />
          </div>
        </div>
        <aside className="hero-enter hero-enter-4 border-l border-white/15 pl-6 lg:mb-2 lg:pl-8">
          <p className="text-[10px] font-semibold uppercase tracking-[.22em] text-white/45">RGLM at a glance</p>
          <p className="mt-3 font-display text-5xl font-semibold leading-none tracking-[-.06em] text-white sm:text-6xl">100<span className="text-amber-300">M</span></p>
          <p className="mt-2 text-sm text-slate-400">Total token supply</p>
          <div className="mt-7 h-px w-full bg-white/15" />
          <div className="mt-5 flex items-center justify-between gap-4 text-sm">
            <span className="text-slate-400">Network</span><span className="font-semibold text-white">Polygon</span>
          </div>
          <div className="mt-3 flex items-center justify-between gap-4 text-sm">
            <span className="text-slate-400">Token type</span><span className="font-semibold text-white">ERC-20</span>
          </div>
          <p className="mt-6 text-[10px] uppercase tracking-[.16em] text-amber-300/80">Polygon Amoy · Testnet</p>
        </aside>
      </div>
      <a href="#lore" aria-label="Scroll to learn what RGLM is for" className="absolute bottom-7 right-8 hidden items-center gap-3 text-[10px] uppercase tracking-[.2em] text-white/40 transition-colors hover:text-amber-300 lg:flex">
        What RGLM is for <span className="h-8 w-px bg-amber-300/60" />
      </a>
    </section>
  );
}
