"use client";

import { useState } from "react";
import { Play, X, CheckCircle2 } from "lucide-react";

export function TrailerSection() {
  const [playing, setPlaying] = useState(false);

  return (
    <section id="trailer" className="py-24 px-4 max-w-6xl mx-auto">
      <div className="rounded-3xl bg-gradient-to-br from-[#162840] to-[#0E1929] border border-white/10 p-8 sm:p-12 text-center">
        <h2 className="font-display text-3xl sm:text-5xl">Watch the Official Trailer</h2>
        <p className="mt-3 text-slate-300 max-w-xl mx-auto">
          Step into Lunacia and preview the next evolution of Axie Infinity.
        </p>

        <div className="mt-8 relative aspect-video max-w-4xl mx-auto rounded-2xl overflow-hidden bg-slate-950 border border-white/15 flex items-center justify-center">
          {!playing ? (
            <button
              onClick={() => setPlaying(true)}
              className="group flex flex-col items-center gap-3 cursor-pointer"
            >
              <div className="w-20 h-20 rounded-full bg-amber-400 text-slate-950 flex items-center justify-center shadow-2xl group-hover:scale-110 transition">
                <Play className="w-8 h-8 fill-current ml-1" />
              </div>
              <span className="font-display text-sm tracking-wider uppercase text-amber-300">
                Play Trailer
              </span>
            </button>
          ) : (
            <div className="w-full h-full flex flex-col items-center justify-center p-6 text-slate-300">
              <p className="font-display text-lg text-white mb-2">Trailer Video Placeholder</p>
              <p className="text-sm max-w-md">
                Replace this block with your local &lt;video&gt; file or YouTube embed URL.
              </p>
              <button
                onClick={() => setPlaying(false)}
                className="mt-4 px-4 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-xs font-bold uppercase tracking-wider cursor-pointer"
              >
                Close Preview
              </button>
            </div>
          )}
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
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-slate-400 hover:text-white cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {!submitted ? (
          <>
            <h3 className="font-display text-2xl text-white">Pre-Register for Atia&apos;s Legacy</h3>
            <p className="mt-2 text-sm text-slate-300">
              Enter your email to claim early-access rewards and playtest invites.
            </p>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (email) setSubmitted(true);
              }}
              className="mt-5 space-y-3"
            >
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@roninchain.com"
                className="w-full px-4 py-3 rounded-xl bg-black/40 border border-white/15 text-white placeholder:text-slate-500 focus:outline-none focus:border-amber-400"
              />
              <button
                type="submit"
                className="w-full py-3 rounded-xl font-display font-bold bg-amber-400 text-slate-950 hover:brightness-105 transition cursor-pointer"
              >
                CLAIM EARLY ACCESS
              </button>
            </form>
          </>
        ) : (
          <div className="text-center py-4">
            <CheckCircle2 className="w-12 h-12 text-emerald-400 mx-auto mb-3" />
            <h4 className="font-display text-xl">You&apos;re on the list!</h4>
            <p className="text-sm text-slate-300 mt-1">
              We&apos;ve reserved your spot for <span className="text-white font-semibold">{email}</span>.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#080E16] py-16 px-4 text-sm text-slate-400">
      <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8">
        <div>
          <h4 className="font-display text-white text-base mb-3">Ecosystem</h4>
          <ul className="space-y-2">
            <li><a href="#" className="hover:text-white">Atia&apos;s Legacy</a></li>
            <li><a href="#" className="hover:text-white">Axie Origins</a></li>
            <li><a href="#" className="hover:text-white">App.Axie Marketplace</a></li>
            <li><a href="#" className="hover:text-white">Ronin Wallet</a></li>
          </ul>
        </div>
        <div>
          <h4 className="font-display text-white text-base mb-3">About</h4>
          <ul className="space-y-2">
            <li><a href="#" className="hover:text-white">Sky Mavis</a></li>
            <li><a href="#" className="hover:text-white">Lore &amp; Lunacia</a></li>
            <li><a href="#" className="hover:text-white">AXS Governance</a></li>
            <li><a href="#" className="hover:text-white">Careers</a></li>
          </ul>
        </div>
        <div>
          <h4 className="font-display text-white text-base mb-3">Resources</h4>
          <ul className="space-y-2">
            <li><a href="#" className="hover:text-white">Support Center</a></li>
            <li><a href="#" className="hover:text-white">Brand Kit</a></li>
            <li><a href="#" className="hover:text-white">Terms of Use</a></li>
            <li><a href="#" className="hover:text-white">Privacy Policy</a></li>
          </ul>
        </div>
        <div>
          <h4 className="font-display text-white text-base mb-3">Community</h4>
          <ul className="space-y-2">
            <li><a href="#" className="hover:text-white">Discord</a></li>
            <li><a href="#" className="hover:text-white">X (Twitter)</a></li>
            <li><a href="#" className="hover:text-white">Substack Newsletter</a></li>
            <li><a href="#" className="hover:text-white">YouTube</a></li>
          </ul>
        </div>
      </div>
      <div className="max-w-7xl mx-auto mt-12 pt-6 border-t border-white/5 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs">
        <p>&copy; {new Date().getFullYear()} Axie Infinity Replica Starter. Built for learning &amp; prototyping.</p>
        <p className="text-slate-500">Powered by Next.js + Tailwind + Framer Motion</p>
      </div>
    </footer>
  );
}
