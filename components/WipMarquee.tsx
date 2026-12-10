"use client";

const artCardsRow1 = [
  { title: "Regalium Arena", tag: "Gaming", color: "from-sky-500/30 to-indigo-600/30" },
  { title: "RGLM Player Rewards", tag: "Rewards", color: "from-amber-500/30 to-orange-600/30" },
  { title: "Competitive Game Modes", tag: "Gameplay", color: "from-emerald-500/30 to-teal-600/30" },
  { title: "A Connected Game Economy", tag: "Ecosystem", color: "from-rose-500/30 to-purple-600/30" },
];

const artCardsRow2 = [
  { title: "100 Million Fixed Supply", tag: "Tokenomics", color: "from-cyan-500/30 to-blue-600/30" },
  { title: "Polygon Network", tag: "Blockchain", color: "from-lime-500/30 to-emerald-600/30" },
  { title: "Community Participation", tag: "Community", color: "from-green-500/30 to-teal-700/30" },
  { title: "Digital Asset Utility", tag: "Utility", color: "from-fuchsia-500/30 to-indigo-600/30" },
];

export function WipMarquee() {
  return (
    <section id="lore" className="py-20 overflow-hidden border-y border-white/5 bg-[#091019]">
      <div className="max-w-7xl mx-auto px-4 mb-10 text-center">
        <span className="text-xs font-bold uppercase tracking-widest text-sky-400">
          The Regalium Ecosystem
        </span>
        <h2 className="font-display text-3xl sm:text-5xl mt-2">Built for players...</h2>
      </div>

      <div className="mb-5 overflow-hidden">
        <div className="animate-marquee-left gap-5">
          {[...artCardsRow1, ...artCardsRow1].map((card, idx) => (
            <div
              key={idx}
              className={`w-72 sm:w-80 h-44 rounded-2xl bg-gradient-to-br ${card.color} border border-white/10 p-5 flex flex-col justify-between shrink-0`}
            >
              <span className="self-start text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-black/40 text-white/90">
                {card.tag}
              </span>
              <p className="font-display text-lg text-white">{card.title}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="overflow-hidden">
        <div className="animate-marquee-right gap-5">
          {[...artCardsRow2, ...artCardsRow2].map((card, idx) => (
            <div
              key={idx}
              className={`w-72 sm:w-80 h-44 rounded-2xl bg-gradient-to-br ${card.color} border border-white/10 p-5 flex flex-col justify-between shrink-0`}
            >
              <span className="self-start text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-black/40 text-white/90">
                {card.tag}
              </span>
              <p className="font-display text-lg text-white">{card.title}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
