import { Instagram, Youtube, Send, MessageCircle, X } from "lucide-react";

export function TrailerSection() {
  const socials = [
    { name: "X", Icon: X },
    { name: "Telegram", Icon: Send },
    { name: "Discord", Icon: MessageCircle },
    { name: "Instagram", Icon: Instagram },
    { name: "YouTube", Icon: Youtube },
  ];

  return (
    <section id="trailer" className="py-24 px-4 max-w-6xl mx-auto">
      <div className="rounded-3xl bg-gradient-to-br from-[#162840] to-[#0E1929] border border-white/10 p-8 sm:p-12 text-center">
        <h2 className="font-display text-3xl sm:text-5xl">Join the Regalium Community</h2>
        <p className="mt-3 text-slate-300 max-w-xl mx-auto">
          Follow the journey as Regalium expands its games, token utility and player community.
        </p>
        <div className="mt-8 max-w-4xl mx-auto rounded-2xl border border-white/15 bg-slate-950/70 px-6 py-9 sm:px-10">
          <p className="text-xs font-semibold tracking-[0.28em] uppercase text-amber-300 mb-7">
            Find us across the community
          </p>
          <div className="flex flex-wrap items-center justify-center gap-5 sm:gap-8">
            {socials.map(({ name, Icon }) => (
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
