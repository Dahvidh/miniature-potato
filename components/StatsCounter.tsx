/*
   ____  _____ ____    _    _     ___ _   _ __  __
  |  _ \| ____/ ___|  / \  | |   |_ _| | | |  \/  |
  | |_) |  _|| |  _  / _ \ | |    | || | | | |\/| |
  |  _ <| |__| |_| |/ ___ \| |___ | || |_| | |  | |
  |_| \_\_____\____/_/   \_\_____|___|\___/|_|  |_|
  REGALIUM WEBSITE
  STATISTICS COUNTER
  Displays animated or live project statistics.
*/
"use client";

import { useEffect, useRef, useState } from "react";
import { AddRglmToWalletButton } from "@/components/AddRglmToWalletButton";

const allocations = [
  { label: "Team allocation", target: 40, color: "bg-amber-300" },
  { label: "Game integration allocation", target: 40, color: "bg-slate-300" },
  { label: "Presale allocation", target: 20, color: "bg-sky-300" },
];

function AnimatedNumber({ target, suffix = "" }: { target: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [value, setValue] = useState(0);
  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    let timer: ReturnType<typeof setInterval> | undefined;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting || timer) return;
      let current = 0;
      timer = setInterval(() => {
        current = Math.min(target, current + target / 65);
        setValue(Math.floor(current));
        if (current >= target && timer) clearInterval(timer);
      }, 20);
      observer.disconnect();
    }, { threshold: 0.35 });
    observer.observe(node);
    return () => { observer.disconnect(); if (timer) clearInterval(timer); };
  }, [target]);
  return <span ref={ref}>{value}{suffix}</span>;
}

export function StatsCounter() {
  return (
    <section id="stats" className="bg-transparent px-5 py-24 sm:px-8 lg:px-12 lg:py-28">
      <div className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-[.85fr_1.15fr] lg:gap-24">
        <div>
          <p className="mb-6 flex items-center gap-3 text-[10px] font-bold uppercase tracking-[.24em] text-amber-300"><span className="h-px w-8 bg-amber-300" /> RGLM TOKENOMICS</p>
          <h2 className="font-display text-5xl font-semibold leading-[.95] tracking-[-.065em] text-white sm:text-7xl">A fixed supply.<br /><span className="text-amber-300">Clear allocation.</span></h2>
          <p className="mt-7 max-w-md text-base leading-relaxed text-slate-400">RGLM has a fixed supply of 100 million tokens. The allocation is divided between the team, game integration and presale.</p>
        </div>
        <div>
          <div className="flex flex-wrap items-end justify-between gap-4 border-b border-white/15 pb-8">
            <div><p className="text-xs uppercase tracking-[.18em] text-slate-400">Total supply</p><p className="mt-2 font-display text-7xl font-semibold leading-none tracking-[-.07em] text-white sm:text-8xl"><AnimatedNumber target={100} suffix="M" /></p></div>
            <p className="pb-2 text-sm text-slate-400">RGLM · Polygon</p>
          </div>
          <div className="mt-8 flex h-2 w-full overflow-hidden bg-white/10" aria-label="Token allocation distribution">
            <span className="w-[40%] bg-amber-300" /><span className="w-[40%] bg-slate-300" /><span className="w-[20%] bg-sky-300" />
          </div>
          <div className="mt-8 space-y-6">
            {allocations.map((item) => <div key={item.label} className="grid grid-cols-[1fr_auto] items-center gap-4">
              <div><p className="text-sm font-medium text-white">{item.label}</p><div className="mt-3 h-px w-full bg-white/15"><div className={`h-px ${item.color}`} style={{ width: `${item.target}%` }} /></div></div>
              <p className="font-display text-3xl font-semibold tracking-[-.04em] text-white"><AnimatedNumber target={item.target} suffix="%" /></p>
            </div>)}
          </div>
          <div className="mt-12 border-t border-white/15 pt-8">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[.18em] text-amber-300">Already have RGLM?</p>
            <p className="mb-5 max-w-md text-sm leading-relaxed text-slate-400">Add the RGLM token to your wallet on Polygon Amoy so your balance is easy to find.</p>
            <AddRglmToWalletButton />
          </div>
        </div>
      </div>
    </section>
  );
}
