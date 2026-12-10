"use client";

import { motion } from "framer-motion";
import { useOpenPresale } from "@/components/PresaleProvider";
import { Play, Sparkles } from "lucide-react";

export function HeroAtiasLegacy() {
  const onOpenRegister = useOpenPresale();
  return (
    <section className="relative min-h-[92vh] flex items-center justify-center overflow-hidden pt-28 pb-20 px-4">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_#1e3a5f_0%,_#0b131e_65%)]" />
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[750px] h-[420px] bg-sky-500/20 blur-[130px] rounded-full pointer-events-none" />

      <div className="relative z-10 max-w-4xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 border border-white/15 text-amber-300 text-xs font-bold tracking-widest uppercase mb-6"
        >
          <Sparkles className="w-3.5 h-3.5" /> The next era of gaming
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="font-display text-5xl sm:text-7xl md:text-8xl tracking-tight text-transparent bg-clip-text bg-gradient-to-b from-white via-amber-100 to-amber-400 drop-shadow-sm"
        >
          REGALIUM
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-4 font-display text-sm sm:text-lg tracking-[0.25em] text-sky-300 uppercase"
        >
          Play &bull; Compete &bull; Earn &bull; Own
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-6 max-w-2xl mx-auto text-slate-300 text-base sm:text-lg leading-relaxed"
        >
          Enter a player-powered gaming ecosystem where skill, competition and digital ownership come together. RGLM connects games, rewards and the Regalium economy.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-9 flex flex-wrap items-center justify-center gap-4"
        >
          <button
            onClick={onOpenRegister}
            className="px-8 py-4 rounded-2xl font-display text-base tracking-wide bg-gradient-to-b from-amber-300 to-amber-500 text-slate-950 font-bold shadow-[0_5px_0_#b45309] hover:brightness-105 active:translate-y-0.5 transition cursor-pointer"
          >
            BUY RGLM
          </button>

          <a
            href="#trailer"
            className="px-7 py-4 rounded-2xl font-display text-base tracking-wide bg-white/10 hover:bg-white/15 border border-white/15 text-white flex items-center gap-2.5 transition"
          >
            <Play className="w-4 h-4 fill-current" /> EXPLORE REGALIUM
          </a>
        </motion.div>
      </div>
    </section>
  );
}
