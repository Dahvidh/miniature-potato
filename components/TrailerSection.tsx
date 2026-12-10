export function TrailerSection() {
  return (
    <section id="trailer" className="py-24 px-4 max-w-6xl mx-auto">
      <div className="rounded-3xl bg-gradient-to-br from-[#162840] to-[#0E1929] border border-white/10 p-8 sm:p-12 text-center">
        <h2 className="font-display text-3xl sm:text-5xl">Join the Regalium Community</h2>
        <p className="mt-3 text-slate-300 max-w-xl mx-auto">Follow the journey as Regalium expands its games, token utility and player community.</p>
        <details className="mt-8 relative aspect-video max-w-4xl mx-auto rounded-2xl overflow-hidden bg-slate-950 border border-white/15 flex items-center justify-center group">
          <summary className="absolute inset-0 list-none cursor-pointer flex flex-col items-center justify-center gap-3">
            <span className="w-20 h-20 rounded-full bg-amber-400 text-slate-950 flex items-center justify-center shadow-2xl group-open:hidden">
              <svg viewBox="0 0 24 24" className="w-8 h-8 fill-current ml-1" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg>
            </span>
            <span className="font-display text-sm tracking-wider uppercase text-amber-300 group-open:hidden">Explore the ecosystem</span>
          </summary>
          <div className="hidden group-open:flex w-full h-full flex-col items-center justify-center p-6 text-slate-300">
            <p className="font-display text-lg text-white mb-2">Regalium — Play. Compete. Earn.</p>
            <p className="text-sm max-w-md">Explore the Regalium gaming ecosystem and RGLM token utility.</p>
          </div>
        </details>
      </div>
    </section>
  );
}
