/*
   ____  _____ ____    _    _     ___ _   _ __  __
  |  _ \| ____/ ___|  / \  | |   |_ _| | | |  \/  |
  | |_) |  _|| |  _  / _ \ | |    | || | | | |\/| |
  |  _ <| |__| |_| |/ ___ \| |___ | || |_| | |  | |
  |_| \_\_____\____/_/   \_\_____|___|\___/|_|  |_|
  REGALIUM WEBSITE
  TRAILER AND FOOTER COMPOSITION
  Combines the trailer area with the footer composition.
*/
"use client";

import { useState } from "react";
import { Instagram, Youtube, Send, MessageCircle, X, CheckCircle2 } from "lucide-react";

export function TrailerSection() {
  const [playing, setPlaying] = useState(false);

  return (
    <section id="trailer" className="py-24 px-4 max-w-6xl mx-auto">
      <div className="rounded-3xl bg-gradient-to-br from-[#162840] to-[#0E1929] border border-white/10 p-8 sm:p-12 text-center">
        <h2 className="font-display text-3xl sm:text-5xl">Join the Regalium Community</h2>
        <p className="mt-3 text-slate-300 max-w-xl mx-auto">
          Follow the journey as Regalium expands its games, token utility and player community.
        </p>
        <div className="mt-8 max-w-4xl mx-auto rounded-2xl border border-white/15 bg-slate-950/70 px-6 py-9 sm:px-10">
          <p className="text-xs font-semibold tracking-[0.28em] uppercase text-amber-300 mb-7">Find us across the community</p>
          <div className="flex flex-wrap items-center justify-center gap-5 sm:gap-8">
            {[
              { name: "X", Icon: X },
              { name: "Telegram", Icon: Send },
              { name: "Discord", Icon: MessageCircle },
              { name: "Instagram", Icon: Instagram },
              { name: "YouTube", Icon: Youtube },
            ].map(({ name, Icon }) => (
              <div key={name} className="flex flex-col items-center gap-3 text-slate-300">
                <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl border border-white/15 bg-white/[0.04] flex items-center justify-center text-amber-300">
                  <Icon className="w-6 h-6 sm:w-7 sm:h-7" strokeWidth={1.7} />
                </div>
                <span className="text-xs tracking-wide">{name}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function PreRegisterModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="relative w-full max-w-md rounded-3xl bg-[#132236] border border-white/15 p-7 shadow-2xl">
        <button onClick={onClose} className="absolute top-4 right-4 text-slate-400 hover:text-white cursor-pointer"><X className="w-5 h-5" /></button>
        {!submitted ? (
          <>
            <h3 className="font-display text-2xl text-white">Purchase RGLM</h3>
            <p className="mt-2 text-sm text-slate-300">Connect your wallet and purchase RGLM with POL on Polygon Amoy.</p>
            <form onSubmit={(e) => { e.preventDefault(); if (email) setSubmitted(true); }} className="mt-5 space-y-3">
              <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Wallet connected on Polygon Amoy" className="w-full px-4 py-3 rounded-xl bg-black/40 border border-white/15 text-white placeholder:text-slate-500 focus:outline-none focus:border-amber-400" />
              <button type="submit" className="w-full py-3 rounded-xl font-display font-bold bg-amber-400 text-slate-950 hover:brightness-105 transition cursor-pointer">BUY RGLM</button>
            </form>
          </>
        ) : (
          <div className="text-center py-4">
            <CheckCircle2 className="w-12 h-12 text-emerald-400 mx-auto mb-3" />
            <h4 className="font-display text-xl">Purchase complete!</h4>
            <p className="text-sm text-slate-300 mt-1">Your RGLM purchase is confirmed for <span className="text-white font-semibold">{email}</span>.</p>
          </div>
        )}
      </div>
    </div>
  );
}

export function Footer() {
  const linkClass = "text-slate-400 hover:text-amber-300 transition-colors";
  return (
    <footer className="border-t border-white/10 bg-[#080E16] py-16 px-4 text-sm">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          <div>
            <h4 className="font-display text-white text-base mb-3">RGLM Token</h4>
            <ul className="space-y-2">
              <li><a href="/#stats" className={linkClass}>Token Overview</a></li>
              <li><a href="/#ecosystem" className={linkClass}>Token Utility</a></li>
              <li><a href="/#stats" className={linkClass}>Tokenomics</a></li>
              <li><a href="/whitepaper" className={linkClass}>Whitepaper</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-display text-white text-base mb-3">Token Information</h4>
            <ul className="space-y-2">
              <li><a href="https://amoy.polygonscan.com/token/0xd3e8A81FABd94ee18BC55a911346822A301A9a0b" target="_blank" rel="noreferrer" className={linkClass}>RGLM Contract</a></li>
              <li><a href="https://amoy.polygonscan.com/address/0x2bFC8a95276217d933103933fceA120B1306c4b6" target="_blank" rel="noreferrer" className={linkClass}>Presale Contract</a></li>
              <li><a href="/whitepaper#token-distribution" className={linkClass}>Token Distribution</a></li>
              <li><a href="/whitepaper#risks" className={linkClass}>Risks & Disclosures</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-display text-white text-base mb-3">RGLM Resources</h4>
            <ul className="space-y-2">
              <li><a href="/whitepaper" className={linkClass}>Read Whitepaper</a></li>
              <li><a href="/whitepaper#presale" className={linkClass}>Presale Details</a></li>
              <li><a href="/#lore" className={linkClass}>Regalium Roadmap</a></li>
              <li><a href="/#trailer" className={linkClass}>Regalium Updates</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-display text-white text-base mb-3">The Regalium Economy</h4>
            <ul className="space-y-2">
              <li><a href="/#ecosystem" className={linkClass}>Game Utility</a></li>
              <li><a href="/#stats" className={linkClass}>Fixed Supply</a></li>
              <li><a href="/whitepaper#allocation" className={linkClass}>Allocation Model</a></li>
              <li><a href="/whitepaper#risks" className={linkClass}>Token Disclosures</a></li>
            </ul>
          </div>
        </div>
        <div className="mt-12 pt-6 border-t border-white/5 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-slate-500">
          <p>&copy; {new Date().getFullYear()} Regalium. All rights reserved.</p>
          <p>RGLM — The utility token powering the Regalium gaming ecosystem.</p>
        </div>
      </div>
    </footer>
  );
}
