/*
   ____  _____ ____    _    _     ___ _   _ __  __
  |  _ \| ____/ ___|  / \  | |   |_ _| | | |  \/  |
  | |_) |  _|| |  _  / _ \ | |    | || | | | |\/| |
  |  _ <| |__| |_| |/ ___ \| |___ | || |_| | |  | |
  |_| \_\_____\____/_/   \_\_____|___|\___/|_|  |_|
  REGALIUM WEBSITE
  ECOSYSTEM TABS
  Displays the site's ecosystem and product information tabs.
*/
"use client";

import { useState } from "react";
import { Swords, Gem, ShieldCheck, ArrowUpRight } from "lucide-react";

const pillars = [
  { id: "play", label: "Games", icon: Swords, title: "Games are the starting point.", description: "The team behind Regalium Tokens is looking to partner with game studios to develop games built around skill, competition and player progression. RGLM is intended to connect these experiences as they become available.", note: "Regalium is seeking game studio partners. Releases will be announced as game integrations are confirmed." },
  { id: "earn", label: "Rewards", icon: Gem, title: "A role in player rewards.", description: "The plan is for RGLM to become the first withdrawable gameplay rewards token and a tournament incentive. What players can earn or use will depend on each game's rules.", note: "Rewards are planned, not currently guaranteed or available." },
  { id: "own", label: "Your wallet", icon: ShieldCheck, title: "You hold the token.", description: "RGLM is an ERC-20 token on Polygon. It can be held in a compatible wallet, transferred between compatible addresses and converted to other ERC-20 tokens within the Ethereum blockchain ecosystem.", note: "The current contract is deployed on Polygon Amoy testnet, not Polygon mainnet." },
];

export function EcosystemTabs() {
  const [activeId, setActiveId] = useState("play");
  const active = pillars.find((pillar) => pillar.id === activeId) ?? pillars[0];
  const Icon = active.icon;
  return (
    <section id="ecosystem" className="bg-transparent px-5 py-24 sm:px-8 lg:px-12 lg:py-32">
      <div className="mx-auto max-w-7xl">
        <div className="mb-14 grid gap-6 lg:grid-cols-[1fr_.7fr] lg:items-end">
          <div><p className="mb-6 flex items-center gap-3 text-[10px] font-bold uppercase tracking-[.24em] text-amber-300"><span className="h-px w-8 bg-amber-300" /> WHERE RGLM FITS</p><h2 className="max-w-3xl font-display text-5xl font-semibold leading-[.95] tracking-[-.065em] text-white sm:text-7xl">One token, connecting games and players.</h2></div>
          <p className="max-w-md text-base leading-relaxed text-slate-400 lg:justify-self-end">Here is what RGLM is being built to do. Some of these features are still in development and are not live yet.</p>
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
          <div key={active.id} className="glass-panel grid gap-8 rounded-3xl border border-white/15 p-6 pt-8 sm:grid-cols-[5rem_1fr] sm:gap-10 sm:p-8">
            <div className="flex h-14 w-14 items-center justify-center border border-amber-300/40 text-amber-300"><Icon className="h-6 w-6" strokeWidth={1.5} /></div>
            <div>
              <div className="flex flex-wrap items-center gap-3"><span className="text-[10px] font-bold uppercase tracking-[.2em] text-amber-300">{active.label} / RGLM</span>{active.id !== "own" && <span className="text-[10px] font-bold uppercase tracking-[.16em] text-white/45">In development</span>}</div>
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
