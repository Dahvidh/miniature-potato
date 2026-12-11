import { Send, MessageCircle, X } from "lucide-react";

export function TrailerSection() {
  const socials = [
    { name: "X", href: "https://x.com/officialregaliumtokens", Icon: X },
    { name: "Telegram", href: "https://t.me/regaliumtokens", Icon: Send },
    { name: "Discord", href: "https://discord.gg/regaliumtokens", Icon: MessageCircle },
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
            {socials.map(({ name, href, Icon }) => (
              <a
                key={name}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Visit Regalium on ${name}`}
                className="group flex flex-col items-center gap-3 text-slate-300 transition-colors hover:text-amber-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300 rounded-xl"
              >
                <span className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl border border-white/15 bg-white/[0.04] flex items-center justify-center text-amber-300 transition-all group-hover:border-amber-300/60 group-hover:bg-amber-300/10 group-hover:-translate-y-1">
                  <Icon className="w-6 h-6 sm:w-7 sm:h-7" strokeWidth={1.7} />
                </span>
                <span className="text-xs tracking-wide">{name}</span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
