/*
   ____  _____ ____    _    _     ___ _   _ __  __
  |  _ \| ____/ ___|  / \  | |   |_ _| | | |  \/  |
  | |_) |  _|| |  _  / _ \ | |    | || | | | |\/| |
  |  _ <| |__| |_| |/ ___ \| |___ | || |_| | |  | |
  |_| \_\_____\____/_/   \_\_____|___|\___/|_|  |_|
  REGALIUM WEBSITE
  TRAILER SECTION
  Displays the project trailer media section.
*/
import { Send, MessageCircle, X, ArrowUpRight } from "lucide-react";

const socials = [
  { name: "X", href: "https://x.com/rglmofficial", Icon: X, handle: "@rglmofficial" },
  { name: "Telegram", href: "https://t.me/RGLMOfficial", Icon: Send, handle: "t.me/RGLMOfficial" },
  { name: "Discord", href: "https://discord.gg/5cP6xxtzX", Icon: MessageCircle, handle: "Join the server" },
];

export function TrailerSection() {
  return (
    <section id="trailer" className="bg-transparent px-5 py-24 sm:px-8 lg:px-12 lg:py-32">
      <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[.9fr_1.1fr] lg:items-end lg:gap-24">
        <div><p className="mb-6 flex items-center gap-3 text-[10px] font-bold uppercase tracking-[.24em] text-amber-300"><span className="h-px w-8 bg-amber-300" /> OFFICIAL CHANNELS</p><h2 className="font-display text-5xl font-semibold leading-[.95] tracking-[-.065em] text-white sm:text-7xl">Follow Regalium Tokens.</h2><p className="mt-7 max-w-md text-base leading-relaxed text-slate-400">Official announcements, community discussions and RGLM updates.</p></div>
        <div className="glass-panel divide-y divide-white/15 rounded-3xl border border-white/15 px-6 sm:px-8">
          {socials.map(({ name, href, Icon, handle }) => <a key={name} href={href} target="_blank" rel="noopener noreferrer" aria-label={`Visit Regalium Tokens on ${name}`} className="group flex items-center gap-5 py-6 transition-colors duration-300 hover:text-amber-300">
            <Icon className="h-6 w-6 shrink-0 text-amber-300" strokeWidth={1.6} />
            <span className="min-w-0 flex-1"><span className="block font-display text-2xl font-semibold tracking-[-.035em] text-white">{name}</span><span className="mt-1 block text-sm text-slate-400">{handle}</span></span>
            <ArrowUpRight className="h-5 w-5 text-white/35 transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-amber-300" />
          </a>)}
        </div>
      </div>
    </section>
  );
}
