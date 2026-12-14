"use client";

import { useState } from "react";
import { Swords, Gem, ShieldCheck, ArrowUpRight } from "lucide-react";

const pillars = [
  { id: "play", label: "Play", icon: Swords, title: "Games built around skill.", description: "Regalium's game ecosystem is being developed around competitive play, challenging game modes and player progression.", note: "Game releases are coming soon." },
  { id: "earn", label: "Earn", icon: Gem, title: "Utility for player activity.", description: "RGLM is designed to support eligible player rewards, tournament incentives and in-game utility, subject to each experience's published rules.", note: "Reward availability depends on each supported game." },
  { id: "own", label: "Own", icon: ShieldCheck, title: "Your token. Your wallet.", description: "RGLM is an ERC-20 token on Polygon. Hold it in a compatible wallet and transfer it to another wallet whenever you choose. Connect your wallet to interact with the token and presale on-chain.", note: "Currently deployed on Polygon Amoy testnet." },
];

export function EcosystemTabs() {
  const [activeId, setActiveId] = useState("play");
  const active = pillars.find((pillar) => pillar.id === activeId) ?? pillars[0];
  const Icon = active.icon;
  return (
    <section id="ecosystem" className="bg-[#0B131E] px-5 py-24 sm:px-8 lg:px-12 lg:py-32">
      <div className="mx-auto max-w-7xl">
        <div className="mb-14 grid gap-6 lg:grid-cols-[1fr_.7fr] lg:items-end">
          <div><p className="mb-6 flex items-center gap-3 text-[10px] font-bold uppercase tracking-[.24em] text-amber-300"><span className="h-px w-8 bg-amber-300" /> THE RGLM ECOSYSTEM</p><h2 className="max-w-3xl font-display text-5xl font-semibold leading-[.95] tracking-[-.065em] text-white sm:text-7xl">Three ways RGLM fits into the game.</h2></div>
          <p className="max-w-md text-base leading-relaxed text-slate-400 lg:justify-self-end">Explore how the token connects gameplay, rewards and ownership across supported experiences.</p>
        </div>
        <div className="grid gap-12 lg:grid-cols-[.65fr_1.35fr] lg:gap-24">
          <div className="flex flex-row gap-2 overflow-x-auto border-b border-white/15 pb-3 lg:flex-col lg:gap-0 lg:overflow-visible lg:border-b-0 lg:border-l lg:pb-0">
            {pillars.map((pillar, index) => {
              const selected = pillar.id === activeId;
              return <button key={pillar.id} onClick={() => setActiveId(pillar.id)} aria-pressed={selected} className={`group flex shrink-0 items-center gap-4 py-4 text-left transition-all duration-300 lg:-ml-px lg:border-l-2 lg:pl-6 ${selected ? "border-amber-300 text-white" : "border-transparent text-slate-500 hover:text-slate-200"}`}>
                <span className="text-xs tabular-nums text-amber-300/70">0{index + 1}</span><span className="font-display text-2xl font-semibold tracking-[-.04em]">{pillar.label}</span><span className={`ml-auto hidden transition-transform duration-300 group-hover:translate-x-1 lg:block ${selected ? "text-amber-300" : "text-white/20"}`}>→</span>
              </button>;
            })}
          </div>
          <div key={active.id} className="grid gap-8 border-t border-white/15 pt-8 sm:grid-cols-[5rem_1fr] sm:gap-10">
            <div className="flex h-14 w-14 items-center justify-center border border-amber-300/40 text-amber-300"><Icon className="h-6 w-6" strokeWidth={1.5} /></div>
            <div>
              <div className="flex flex-wrap items-center gap-3"><span className="text-[10px] font-bold uppercase tracking-[.2em] text-amber-300">{active.label} / RGLM</span>{active.id === "play" && <span className="text-[10px] font-bold uppercase tracking-[.16em] text-white/45">Coming soon</span>}</div>
              <h3 className="mt-4 max-w-2xl font-display text-4xl font-semibold leading-[.98] tracking-[-.055em] text-white sm:text-6xl">{active.title}</h3>
              <p className="mt-6 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">{active.description}</p>
              <p className="mt-6 border-l border-amber-300/60 pl-4 text-sm text-slate-400">{active.note}</p>
              <a href="/whitepaper" className="mt-8 inline-flex items-center gap-3 text-sm font-semibold text-amber-300 transition-all duration-300 hover:gap-5">Read the RGLM whitepaper <ArrowUpRight className="h-4 w-4" /></a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
