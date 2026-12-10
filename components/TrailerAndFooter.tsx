"use client";

import { useState } from "react";
import { Play } from "lucide-react";

export function TrailerSection() {
  const [playing, setPlaying] = useState(false);
  return (
    <section id="trailer" className="py-24 px-4 max-w-6xl mx-auto">
      <div className="rounded-3xl bg-gradient-to-br from-[#162840] to-[#0E1929] border border-white/10 p-8 sm:p-12 text-center">
        <h2 className="font-display text-3xl sm:text-5xl">Join the Regalium Community</h2>
        <p className="mt-3 text-slate-300 max-w-xl mx-auto">Follow the journey as Regalium expands its games, token utility and player community.</p>
        <div className="mt-8 relative aspect-video max-w-4xl mx-auto rounded-2xl overflow-hidden bg-slate-950 border border-white/15 flex items-center justify-center">
          {!playing ? <button onClick={() => setPlaying(true)} className="group flex flex-col items-center gap-3 cursor-pointer"><div className="w-20 h-20 rounded-full bg-amber-400 text-slate-950 flex items-center justify-center shadow-2xl group-hover:scale-110 transition"><Play className="w-8 h-8 fill-current ml-1" /></div><span className="font-display text-sm tracking-wider uppercase text-amber-300">Explore the ecosystem</span></button> : <div className="w-full h-full flex flex-col items-center justify-center p-6 text-slate-300"><p className="font-display text-lg text-white mb-2">Regalium — Play. Compete. Earn.</p><p className="text-sm max-w-md">Discover the games and utility being built around RGLM.</p><button onClick={() => setPlaying(false)} className="mt-4 px-4 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-xs font-bold uppercase tracking-wider cursor-pointer">Close Preview</button></div>}
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#080E16] py-16 px-4 text-sm text-slate-400">
      <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8">
        <div><h4 className="font-display text-white text-base mb-3">Regalium</h4><ul className="space-y-2"><li><a href="#ecosystem" className="hover:text-white">Ecosystem</a></li><li><a href="#stats" className="hover:text-white">RGLM Token</a></li><li><a href="#lore" className="hover:text-white">Roadmap</a></li><li><a href="#trailer" className="hover:text-white">Community</a></li></ul></div>
        <div><h4 className="font-display text-white text-base mb-3">Token</h4><ul className="space-y-2"><li><a href="https://polygonscan.com" className="hover:text-white">Polygon Explorer</a></li><li><a href="https://amoy.polygonscan.com/address/0x3772127AcBD138f86fabcb2341860956b9190346" className="hover:text-white">RGLM Contract</a></li><li><a href="https://amoy.polygonscan.com/address/0xfe192ee4ace2d9848adb7f2aad874619ba410492" className="hover:text-white">Presale Contract</a></li><li><a href="#stats" className="hover:text-white">Tokenomics</a></li></ul></div>
        <div><h4 className="font-display text-white text-base mb-3">Resources</h4><ul className="space-y-2"><li><a href="https://github.com/Dahvidh/Regalium" className="hover:text-white">Smart Contracts</a></li><li><a href="https://github.com/Dahvidh/Regalium-Arena" className="hover:text-white">Game Repository</a></li><li><a href="https://polygon.technology" className="hover:text-white">Polygon Network</a></li><li><a href="#trailer" className="hover:text-white">Community</a></li></ul></div>
        <div><h4 className="font-display text-white text-base mb-3">Community</h4><ul className="space-y-2"><li><a href="https://x.com" className="hover:text-white">X (Twitter)</a></li><li><a href="https://discord.com" className="hover:text-white">Discord</a></li><li><a href="https://youtube.com" className="hover:text-white">YouTube</a></li><li><a href="https://t.me" className="hover:text-white">Telegram</a></li></ul></div>
      </div>
      <div className="max-w-7xl mx-auto mt-12 pt-6 border-t border-white/5 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs"><p>&copy; {new Date().getFullYear()} Regalium. All rights reserved.</p><p className="text-slate-500">RGLM • Polygon</p></div>
    </footer>
  );
}
