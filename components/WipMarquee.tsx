/*
   ____  _____ ____    _    _     ___ _   _ __  __
  |  _ \| ____/ ___|  / \  | |   |_ _| | | |  \/  |
  | |_) |  _|| |  _  / _ \ | |    | || | | | |\/| |
  |  _ <| |__| |_| |/ ___ \| |___ | || |_| | |  | |
  |_| \_\_____\____/_/   \_\_____|___|\___/|_|  |_|
  REGALIUM WEBSITE
  WORK-IN-PROGRESS MARQUEE
  Displays the work-in-progress announcement marquee.
*/
const steps = [
  { number: "01", title: "Get RGLM", detail: "RGLM is a GameFi, withdrawable gameplay rewards token built on Polygon. Connect your wallet to buy RGLM. The current deployment is on the Polygon Amoy test network." },
  { number: "02", title: "Earn it in supported games", detail: "The plan is to bring RGLM into games and drive widespread adoption globally." },
  { number: "03", title: "Take part", detail: "When supported games launch, RGLM may be used for gameplay incentives, competitions and player rewards. Each game's rules will explain what is available." },
];

export function WipMarquee() {
  return (
    <section id="lore" className="relative overflow-hidden bg-[#0B131E] px-5 py-24 sm:px-8 lg:px-12 lg:py-32">
      <div className="mx-auto grid max-w-7xl gap-14 lg:grid-cols-[.9fr_1.1fr] lg:gap-24">
        <div className="max-w-xl">
          <p className="mb-6 flex items-center gap-3 text-[10px] font-bold uppercase tracking-[.24em] text-amber-300"><span className="h-px w-8 bg-amber-300" /> RGLM, IN PLAIN TERMS</p>
          <h2 className="font-display text-5xl font-semibold leading-[.96] tracking-[-.065em] text-white sm:text-7xl">So, what does the token actually do?</h2>
          <p className="mt-7 max-w-md text-base leading-relaxed text-slate-300">The team behind Regalium Tokens is working to create new economic opportunities for competitive games and the global gaming community, with RGLM planned for use as gameplay rewards in supported games.</p>
          <p className="mt-5 max-w-md text-sm leading-relaxed text-slate-400">The games, store and player reward features are still in development.</p>
          <a href="#ecosystem" className="mt-8 inline-flex items-center gap-3 text-sm font-semibold text-amber-300 transition-all duration-300 hover:gap-5">See the planned uses <span aria-hidden="true">→</span></a>
        </div>
        <div className="divide-y divide-white/15 border-y border-white/15">
          {steps.map((step) => (
            <article key={step.number} className="grid gap-3 py-7 sm:grid-cols-[3.5rem_1fr] sm:gap-5">
              <span className="pt-1 text-xs tabular-nums text-amber-300/75">{step.number}</span>
              <div className="grid gap-2 sm:grid-cols-[.7fr_1fr] sm:items-baseline">
                <h3 className="font-display text-2xl font-semibold tracking-[-.04em] text-white sm:text-3xl">{step.title}</h3>
                <p className="max-w-sm text-sm leading-relaxed text-slate-400">{step.detail}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
