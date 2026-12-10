"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Swords, Gem, ShieldCheck } from "lucide-react";

const pillars = [
  {
    id: "play",
    label: "Play",
    icon: Swords,
    title: "Battle Across Multiple Genres",
    description:
      "Compete in tactical card duels in Origins, explore 3D dungeons in Atia's Legacy, or build thriving settlements in Homeland.",
    accent: "from-sky-400 to-blue-600",
    badge: "3+ Live & Upcoming Games",
  },
  {
    id: "collect",
    label: "Collect",
    icon: Gem,
    title: "Millions of Unique Genetic Combinations",
    description:
      "Every Axie has distinct body parts, classes, and mystic traits. Breed, evolve, and curate your dream squad.",
    accent: "from-amber-400 to-orange-600",
    badge: "9 Classes • 500+ Parts",
  },
  {
    id: "own",
    label: "Own",
    icon: ShieldCheck,
    title: "True Digital Ownership on Ronin",
    description:
      "Your Axies, land plots, and items live directly in your Ronin wallet—trade freely on App.Axie or govern the treasury with AXS.",
    accent: "from-emerald-400 to-teal-600",
    badge: "Powered by Ronin",
  },
];

export function EcosystemTabs() {
  const [activeId, setActiveId] = useState("play");
  const active = pillars.find((p) => p.id === activeId)!;

  return (
    <section id="ecosystem" className="py-24 px-4 bg-[#0D1724] border-y border-white/5">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="font-display text-3xl sm:text-5xl">Our Ecosystem</h2>
          <p className="mt-3 text-slate-400">One universe, three ways to experience Lunacia.</p>
        </div>

        <div className="flex justify-center gap-3 mb-10">
          {pillars.map((pillar) => {
            const Icon = pillar.icon;
            const isSelected = pillar.id === activeId;
            return (
              <button
                key={pillar.id}
                onClick={() => setActiveId(pillar.id)}
                className={`relative px-6 py-3 rounded-2xl font-display text-base flex items-center gap-2 transition cursor-pointer ${
                  isSelected ? "text-slate-950" : "bg-white/5 text-slate-300 hover:bg-white/10"
                }`}
              >
                {isSelected && (
                  <motion.div
                    layoutId="activeEcosystemTab"
                    className="absolute inset-0 rounded-2xl bg-amber-400"
                    transition={{ type: "spring", bounce: 0.2, duration: 0.45 }}
                  />
                )}
                <span className="relative z-10 flex items-center gap-2">
                  <Icon className="w-4 h-4" /> {pillar.label}
                </span>
              </button>
            );
          })}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={active.id}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -14 }}
            transition={{ duration: 0.25 }}
            className="grid md:grid-cols-2 gap-8 items-center rounded-3xl bg-[#132236] border border-white/10 p-8 sm:p-12"
          >
            <div>
              <span className="inline-block px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-white/10 text-amber-300 mb-4">
                {active.badge}
              </span>
              <h3 className="font-display text-2xl sm:text-4xl text-white">{active.title}</h3>
              <p className="mt-4 text-slate-300 leading-relaxed text-base sm:text-lg">
                {active.description}
              </p>
            </div>

            <div
              className={`h-64 sm:h-80 rounded-2xl bg-gradient-to-br ${active.accent} p-6 flex items-end shadow-inner`}
            >
              <div className="bg-black/40 backdrop-blur-sm rounded-xl px-4 py-2 text-sm font-semibold">
                {active.label} Showcase Artwork / R3F 3D Canvas
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
