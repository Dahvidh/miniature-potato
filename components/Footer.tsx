/*
   ____  _____ ____    _    _     ___ _   _ __  __
  |  _ \| ____/ ___|  / \  | |   |_ _| | | |  \/  |
  | |_) |  _|| |  _  / _ \ | |    | || | | | |\/| |
  |  _ <| |__| |_| |/ ___ \| |___ | || |_| | |  | |
  |_| \_\_____\____/_/   \_\_____|___|\___/|_|  |_|
  REGALIUM WEBSITE
  SITE FOOTER
  Renders footer navigation and project information.
*/
import { ArrowUpRight } from "lucide-react";

export function Footer() {
  const linkClass = "transition-colors duration-300 hover:text-amber-300";
  return (
    <footer className="bg-[#0B131E] px-5 pb-10 pt-16 text-sm sm:px-8 lg:px-12">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-12 border-b border-white/15 pb-14 md:grid-cols-[1.2fr_.8fr_.8fr_.8fr]">
          <div><a href="/" className="inline-flex items-center gap-3" aria-label="Regalium Tokens home"><img src="/regalium-logo.svg" alt="Regalium Tokens" width="42" height="42" className="h-10 w-10 object-contain" /><span className="font-display text-lg font-semibold text-white">Regalium Tokens</span></a><p className="mt-5 max-w-xs text-sm leading-relaxed text-slate-400">A gaming ecosystem powered by RGLM.</p></div>
          <div><h4 className="mb-4 text-[10px] font-bold uppercase tracking-[.2em] text-white/45">Token information</h4><ul className="space-y-3 text-slate-300"><li><a href="https://amoy.polygonscan.com/token/0xd3e8A81FABd94ee18BC55a911346822A301A9a0b" target="_blank" rel="noreferrer" className={linkClass}>RGLM contract <ArrowUpRight className="ml-1 inline h-3 w-3" /></a></li><li><a href="https://amoy.polygonscan.com/address/0x2bFC8a95276217d933103933fceA120B1306c4b6" target="_blank" rel="noreferrer" className={linkClass}>Presale contract <ArrowUpRight className="ml-1 inline h-3 w-3" /></a></li><li><a href="/guide" className={linkClass}>How to use RGLM</a></li><li><a href="/whitepaper" className={linkClass}>Whitepaper</a></li><li><a href="/terms" className={linkClass}>Terms of Service</a></li><li><a href="/privacy" className={linkClass}>Privacy Policy</a></li></ul></div>
          <div><h4 className="mb-4 text-[10px] font-bold uppercase tracking-[.2em] text-white/45">Explore</h4><ul className="space-y-3 text-slate-300"><li><a href="/#ecosystem" className={linkClass}>Ecosystem</a></li><li><a href="/#stats" className={linkClass}>Tokenomics</a></li><li><a href="/#lore" className={linkClass}>Development</a></li></ul></div>
          <div><h4 className="mb-4 text-[10px] font-bold uppercase tracking-[.2em] text-white/45">Community</h4><ul className="space-y-3 text-slate-300"><li><a href="https://x.com/rglmofficial" target="_blank" rel="noreferrer" className={linkClass}>X / Twitter</a></li><li><a href="https://t.me/RGLMOfficial" target="_blank" rel="noreferrer" className={linkClass}>Telegram</a></li><li><a href="https://discord.gg/5cP6xxtzX" target="_blank" rel="noreferrer" className={linkClass}>Discord</a></li></ul></div>
        </div>
        <div className="flex flex-col gap-3 pt-7 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between"><p>© {new Date().getFullYear()} Regalium Tokens. All rights reserved.</p></div>
      </div>
    </footer>
  );
}
