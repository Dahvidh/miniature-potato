"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, Sparkles, Gamepad2, Compass } from "lucide-react";

const gamesMenu = {
  skyMavis: [
    { name: "Atia's Legacy", tag: "NEW", desc: "3D MMO adventure across Lunacia" },
    { name: "Axie Infinity: Origins", tag: "LIVE", desc: "Turn-based tactical card battler" },
    { name: "Axie Classic", tag: "LIVE", desc: "The original 3v3 arena experience" },
  ],
  thirdParty: [
    { name: "Homeland", desc: "Land-building & resource strategy" },
    { name: "Tribesters", desc: "Social crafting & exploration" },
    { name: "Project T", desc: "Social hub & mini-games" },
  ],
};

export function Navbar({ onOpenRegister }: { onOpenRegister: () => void }) {
  const [openDropdown, setOpenDropdown] = useState(false);

  return (
    <header className="fixed top-0 inset-x-0 z-50 px-4 py-3">
      <nav className="max-w-7xl mx-auto flex items-center justify-between rounded-2xl bg-[#0F1B2B]/85 backdrop-blur-md border border-white/10 px-5 py-3 shadow-2xl">
        <a href="#" className="flex items-center gap-2.5 group">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-sky-400 to-indigo-500 flex items-center justify-center shadow-lg group-hover:scale-105 transition">
            <Sparkles className="w-5 h-5 text-white" />
          </div>
          <span className="font-display text-xl tracking-wide text-white">
            Regalium <span className="text-sky-400">Tokens</span>
          </span>
        </a>

        <div className="hidden md:flex items-center gap-7 text-sm font-semibold text-slate-200">
          <div
            className="relative"
            onMouseEnter={() => setOpenDropdown(true)}
            onMouseLeave={() => setOpenDropdown(false)}
          >
            <button className="flex items-center gap-1 hover:text-amber-300 transition py-2">
              Games <ChevronDown className="w-4 h-4" />
            </button>

            <AnimatePresence>
              {openDropdown && (
                <motion.div
                  initial={{ opacity: 0, y: 10, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 8, scale: 0.98 }}
                  transition={{ duration: 0.18 }}
                  className="absolute left-0 top-full pt-2 w-[520px]"
                >
                  <div className="grid grid-cols-2 gap-4 p-5 rounded-2xl bg-[#122033] border border-white/15 shadow-2xl">
                    <div>
                      <p className="text-xs uppercase tracking-wider text-sky-400 font-bold mb-3 flex items-center gap-1.5">
                        <Gamepad2 className="w-3.5 h-3.5" /> Sky Mavis Titles
                      </p>
                      <div className="space-y-2.5">
                        {gamesMenu.skyMavis.map((item) => (
                          <a
                            key={item.name}
                            href="#ecosystem"
                            className="block p-2.5 rounded-xl hover:bg-white/5 transition"
                          >
                            <div className="flex items-center gap-2">
                              <span className="font-bold text-white text-sm">{item.name}</span>
                              <span className="text-[10px] px-1.5 py-0.5 rounded bg-amber-400/20 text-amber-300 font-bold">
                                {item.tag}
                              </span>
                            </div>
                            <p className="text-xs text-slate-400 mt-0.5">{item.desc}</p>
                          </a>
                        ))}
                      </div>
                    </div>

                    <div>
                      <p className="text-xs uppercase tracking-wider text-emerald-400 font-bold mb-3 flex items-center gap-1.5">
                        <Compass className="w-3.5 h-3.5" /> Community & 3rd Party
                      </p>
                      <div className="space-y-2.5">
                        {gamesMenu.thirdParty.map((item) => (
                          <a
                            key={item.name}
                            href="#ecosystem"
                            className="block p-2.5 rounded-xl hover:bg-white/5 transition"
                          >
                            <span className="font-bold text-white text-sm">{item.name}</span>
                            <p className="text-xs text-slate-400 mt-0.5">{item.desc}</p>
                          </a>
                        ))}
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <a href="#stats" className="hover:text-amber-300 transition">Marketplace</a>
          <a href="#lore" className="hover:text-amber-300 transition">Lore</a>
          <a href="#ecosystem" className="hover:text-amber-300 transition">AXS</a>
          <a href="#trailer" className="hover:text-amber-300 transition">Social</a>
        </div>

        <button
          onClick={onOpenRegister}
          className="px-5 py-2.5 rounded-xl font-display text-sm tracking-wide bg-gradient-to-b from-amber-300 to-amber-500 text-slate-950 font-bold shadow-[0_4px_0_#b45309] active:translate-y-0.5 hover:brightness-105 transition cursor-pointer"
        >
          Connect wallet
        </button>
      </nav>
    </header>
  );
}
