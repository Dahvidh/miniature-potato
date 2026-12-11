"use client";

import { useEffect, useRef, useState } from "react";

const stats: { label: string; target: number; suffix: string; prefix?: string }[] = [
  { label: "Total Supply", target: 100, suffix: "M" },
  { label: "Team Allocation", target: 40, suffix: "%" },
  { label: "Game Store Allocation", target: 40, suffix: "%" },
  { label: "Presale Allocation", target: 20, suffix: "%" },
];

function AnimatedNumber({ target, prefix = "", suffix = "" }: { target: number; prefix?: string; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [value, setValue] = useState(0);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    let timer: ReturnType<typeof setInterval> | undefined;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting || timer) return;
      let current = 0;
      const step = target / 70;
      timer = setInterval(() => {
        current = Math.min(target, current + step);
        setValue(Math.floor(current));
        if (current >= target && timer) clearInterval(timer);
      }, 20);
      observer.disconnect();
    }, { threshold: 0.35 });
    observer.observe(node);
    return () => { observer.disconnect(); if (timer) clearInterval(timer); };
  }, [target]);

  return <span ref={ref}>{prefix}{new Intl.NumberFormat("en-US", { notation: "compact", maximumFractionDigits: 1 }).format(value)}{suffix}</span>;
}

export function StatsCounter() {
  return (
    <section id="stats" className="py-24 px-4 max-w-7xl mx-auto">
      <div className="text-center max-w-3xl mx-auto mb-14">
        <h2 className="font-display text-3xl sm:text-5xl text-white">The RGLM Token</h2>
        <p className="mt-4 text-slate-300 text-base sm:text-lg leading-relaxed">RGLM is the utility token powering the Regalium gaming ecosystem, with a fixed supply of 100 million tokens on Polygon.</p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {stats.map((stat, index) => <div key={stat.label} style={{ animationDelay: `${index * 80}ms` }} className="stats-card rounded-3xl bg-[#111D2E] border border-white/10 p-7 text-center shadow-xl">
          <div className="font-display text-4xl sm:text-5xl text-amber-300"><AnimatedNumber target={stat.target} prefix={stat.prefix} suffix={stat.suffix} /></div>
          <p className="mt-2 text-sm font-semibold uppercase tracking-wider text-slate-400">{stat.label}</p>
        </div>)}
      </div>
    </section>
  );
}
