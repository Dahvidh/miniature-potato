"use client";

import { useState } from "react";
import { Swords, Gem, ShieldCheck } from "lucide-react";

const pillars = [
  { id: "play", label: "Play", icon: Swords, title: "Play Games Built Around Skill", description: "Enter the Regalium gaming ecosystem, compete in challenging game modes and build your reputation through play.", accent: "play", badge: "Regalium Game Ecosystem" },
  { id: "earn", label: "Earn", icon: Gem, title: "Rewards With Real Utility", description: "RGLM is designed to support player rewards and in-game utility, connecting gameplay achievements with a blockchain-based token economy.", accent: "earn", badge: "RGLM Utility Token" },
  { id: "own", label: "Own", icon: ShieldCheck, title: "Built on Polygon", description: "RGLM is an ERC-20 token on Polygon that you can own and hold in your compatible wallet. You remain in control of your tokens and can withdraw or transfer them to another wallet whenever you choose. Connect your wallet to interact with RGLM and the presale directly on-chain.", accent: "own", badge: "Polygon Network" },
];

export function EcosystemTabs() {
  const [activeId, setActiveId] = useState("play");
  const active = pillars.find((pillar) => pillar.id === activeId) ?? pillars[0];
  return (
    <section id="ecosystem" className="py-24 px-4 bg-[#0D1724] border-y border-white/5">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="font-display text-3xl sm:text-5xl">The Regalium Ecosystem</h2>
          <p className="mt-3 text-slate-400">One token. A growing world of player experiences.</p>
        </div>
        <div className="flex justify-center gap-3 mb-10">
          {pillars.map((pillar) => {
            const Icon = pillar.icon;
            const selected = pillar.id === activeId;
            return <button key={pillar.id} onClick={() => setActiveId(pillar.id)} aria-pressed={selected}
              className={`regalium-pillar-tab relative px-6 py-3 rounded-2xl font-display text-base flex items-center gap-2 transition cursor-pointer ${selected ? "is-active text-slate-950" : "bg-white/5 text-slate-300 hover:bg-white/10"}`}>
              {selected && <span className="absolute inset-0 rounded-2xl bg-amber-400" />}
              <span className="relative z-10 flex items-center gap-2"><Icon className="w-4 h-4" /> {pillar.label}</span>
            </button>;
          })}
        </div>
        <div key={active.id} className="regalium-ecosystem-panel grid md:grid-cols-2 gap-8 items-center rounded-3xl bg-[#132236] border border-white/10 p-8 sm:p-12">
          <div className="regalium-panel-copy">
            <span className="inline-block px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-white/10 text-amber-300 mb-4">{active.badge}</span>
            {active.id === "play" && <span className="ml-2 inline-flex items-center rounded-full border border-amber-400/40 bg-amber-400/10 px-3 py-1 text-xs font-extrabold uppercase tracking-[0.16em] text-amber-300">Coming Soon</span>}
            <h3 className="font-display text-2xl sm:text-4xl text-white">{active.title}</h3>
            <p className="mt-4 text-slate-300 leading-relaxed text-base sm:text-lg">{active.description}</p>
          </div>
          <div className={`regalium-scene regalium-scene-${active.accent}`} aria-label={`${active.label} visual`} role="img">
            <div className="regalium-scene-orbit regalium-scene-orbit-one" />
            <div className="regalium-scene-orbit regalium-scene-orbit-two" />
            <div className="regalium-scene-core">
              <img src="/regalium-logo.svg" alt="" width="512" height="512" className="w-20 h-20 object-contain drop-shadow-[0_0_20px_rgba(245,190,91,0.28)]" />
            </div>
            <div className="regalium-scene-shard regalium-scene-shard-one" />
            <div className="regalium-scene-shard regalium-scene-shard-two" />
            <div className="regalium-scene-caption">{active.label} / REGALIUM</div>
          </div>
        </div>
      </div>
    </section>
  );
}
