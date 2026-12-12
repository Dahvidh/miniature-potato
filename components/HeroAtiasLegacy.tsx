"use client";

import { useOpenPresale } from "@/components/PresaleProvider";
import { Play, Sparkles } from "lucide-react";

export function HeroAtiasLegacy() {
  const onOpenRegister = useOpenPresale();
  return (
    <section className="regalium-hero relative min-h-[92vh] flex items-center justify-center overflow-hidden pt-28 pb-20 px-4">
      <div className="regalium-hero-backdrop absolute inset-0" aria-hidden="true">
        <div className="regalium-hero-halo" />
        <div className="regalium-hero-grid" />
        <div className="regalium-hero-orbit regalium-hero-orbit-a" />
        <div className="regalium-hero-orbit regalium-hero-orbit-b" />
        <span className="regalium-hero-star regalium-hero-star-a" />
        <span className="regalium-hero-star regalium-hero-star-b" />
        <span className="regalium-hero-star regalium-hero-star-c" />
      </div>
      <div className="relative z-10 max-w-4xl mx-auto text-center">
        <div className="hero-enter inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 border border-white/15 text-amber-300 text-xs font-bold tracking-widest uppercase mb-6">
          <Sparkles className="w-3.5 h-3.5" /> The next era of gaming
        </div>
        <h1 className="regalium-wordmark hero-enter hero-enter-1 font-display text-5xl sm:text-7xl md:text-8xl tracking-tight text-transparent bg-clip-text bg-gradient-to-b from-white via-amber-100 to-amber-400 drop-shadow-sm">REGALIUM TOKENS</h1>
        <p className="hero-enter hero-enter-2 mt-4 font-display text-sm sm:text-lg tracking-[0.25em] text-sky-300 uppercase">Play &bull; Compete &bull; Earn &bull; Own</p>
        <p className="hero-enter hero-enter-3 mt-6 max-w-2xl mx-auto text-slate-300 text-base sm:text-lg leading-relaxed">
          Enter a player-powered gaming ecosystem where skill, competition and digital ownership come together. RGLM connects games, rewards and the Regalium Tokens economy.
        </p>
        <div className="hero-enter hero-enter-4 mt-9 flex flex-wrap items-center justify-center gap-4">
          <button onClick={onOpenRegister} className="regalium-primary-cta px-8 py-4 rounded-2xl font-display text-base tracking-wide bg-gradient-to-b from-amber-300 to-amber-500 text-slate-950 font-bold shadow-[0_5px_0_#b45309] hover:brightness-105 active:translate-y-0.5 transition cursor-pointer">BUY RGLM</button>
          <a href="#trailer" className="px-7 py-4 rounded-2xl font-display text-base tracking-wide bg-white/10 hover:bg-white/15 border border-white/15 text-white flex items-center gap-2.5 transition"><Play className="w-4 h-4 fill-current" /> EXPLORE REGALIUM TOKENS</a>
        </div>
      </div>
      <div className="regalium-scroll-cue absolute bottom-7 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-[9px] uppercase tracking-[0.32em] text-white/40" aria-hidden="true">
        <span>Discover</span><span className="regalium-scroll-line" />
      </div>
    </section>
  );
}
