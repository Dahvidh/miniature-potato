const features = [
  { number: "01", title: "Games", detail: "Skill-based experiences, competitive modes and new game releases." },
  { number: "02", title: "Player rewards", detail: "Reward mechanics for eligible gameplay and community participation." },
  { number: "03", title: "Digital goods", detail: "A game store designed to support RGLM utility across the ecosystem." },
  { number: "04", title: "On-chain assets", detail: "RGLM ownership and transfers through compatible Polygon wallets." },
];

export function WipMarquee() {
  return (
    <section id="lore" className="relative overflow-hidden bg-[#0B131E] px-5 py-24 sm:px-8 lg:px-12 lg:py-32">
      <div className="mx-auto grid max-w-7xl gap-14 lg:grid-cols-[.9fr_1.1fr] lg:gap-24">
        <div className="max-w-xl">
          <p className="mb-6 flex items-center gap-3 text-[10px] font-bold uppercase tracking-[.24em] text-amber-300"><span className="h-px w-8 bg-amber-300" /> WHAT WE ARE BUILDING</p>
          <h2 className="font-display text-5xl font-semibold leading-[.96] tracking-[-.065em] text-white sm:text-7xl">A token with a job to do.</h2>
          <p className="mt-7 max-w-md text-base leading-relaxed text-slate-400">Regalium Tokens connects games and player activity through RGLM. These are the parts of the ecosystem in development.</p>
          <a href="#ecosystem" className="mt-8 inline-flex items-center gap-3 text-sm font-semibold text-amber-300 transition-all duration-300 hover:gap-5">See how it works <span aria-hidden="true">→</span></a>
        </div>
        <div className="divide-y divide-white/15 border-y border-white/15">
          {features.map((feature) => (
            <article key={feature.number} className="group grid gap-3 py-6 sm:grid-cols-[3.5rem_1fr] sm:gap-5">
              <span className="pt-1 text-xs tabular-nums text-amber-300/75">{feature.number}</span>
              <div className="grid gap-2 sm:grid-cols-[.7fr_1fr] sm:items-baseline">
                <h3 className="font-display text-2xl font-semibold tracking-[-.04em] text-white transition-transform duration-300 group-hover:translate-x-1 sm:text-3xl">{feature.title}</h3>
                <p className="max-w-sm text-sm leading-relaxed text-slate-400">{feature.detail}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
