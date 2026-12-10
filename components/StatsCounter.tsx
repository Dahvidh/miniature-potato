"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";

const stats: { label: string; target: number; suffix: string; prefix?: string }[] = [
  { label: "Total Supply", target: 100, suffix: "M" },
  { label: "Team Allocation", target: 40, suffix: "%" },
  { label: "Game Store Allocation", target: 40, suffix: "%" },
  { label: "Presale Allocation", target: 20, suffix: "%" },
];

function AnimatedNumber({ target, prefix = "", suffix = "" }: { target: number; prefix?: string; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const [val, setVal] = useState(0);

  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const duration = 1400;
    const stepTime = 16;
    const increment = target / (duration / stepTime);

    const timer = setInterval(() => {
      start += increment;
      if (start >= target) {
        setVal(target);
        clearInterval(timer);
      } else {
        setVal(Math.floor(start));
      }
    }, stepTime);

    return () => clearInterval(timer);
  }, [inView, target]);

  const formatCompact = (n: number) =>
    Intl.NumberFormat("en-US", { notation: "compact", maximumFractionDigits: 1 }).format(n);

  return (
    <span ref={ref}>
      {prefix}
      {formatCompact(val)}
      {suffix}
    </span>
  );
}

export function StatsCounter() {
  return (
    <section id="stats" className="py-24 px-4 max-w-7xl mx-auto">
      <div className="text-center max-w-3xl mx-auto mb-14">
        <h2 className="font-display text-3xl sm:text-5xl text-white">
          The RGLM Token
        </h2>
        <p className="mt-4 text-slate-300 text-base sm:text-lg leading-relaxed">
          RGLM is the utility token powering the Regalium gaming ecosystem, with a fixed supply of 100 million tokens on Polygon.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {stats.map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="rounded-3xl bg-[#111D2E] border border-white/10 p-7 text-center shadow-xl"
          >
            <div className="font-display text-4xl sm:text-5xl text-amber-300">
              <AnimatedNumber target={stat.target} prefix={stat.prefix} suffix={stat.suffix} />
            </div>
            <p className="mt-2 text-sm font-semibold uppercase tracking-wider text-slate-400">
              {stat.label}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
