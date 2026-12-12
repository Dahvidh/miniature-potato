"use client";

export function RegaliumLoader() {
  return (
    <main role="status" aria-live="polite" aria-label="Loading Regalium"
      className="regalium-loader fixed inset-0 z-[10000] flex min-h-[100svh] flex-col items-center justify-center overflow-hidden bg-[#030303] text-white">
      <div className="regalium-loader-stars" aria-hidden="true" />
      <div className="relative flex flex-col items-center">
        <div className="regalium-loader-mark">
          <img src="/regalium-mark.svg" alt="Regalium" width="512" height="512" />
        </div>
        <div className="regalium-loader-track" aria-hidden="true"><span /></div>
        <p className="mt-7 font-display text-xs font-semibold uppercase tracking-[0.42em] text-white/75">Entering Regalium</p>
        <p className="mt-2 text-[10px] uppercase tracking-[0.25em] text-white/35">Preparing your arena</p>
      </div>
      <span className="sr-only">Loading the Regalium experience…</span>
    </main>
  );
}
