/*
   ____  _____ ____    _    _     ___ _   _ __  __
  |  _ \\| ____/ ___|  / \\  | |   |_ _| | | |  \\/  |
  | |_) |  _|| |  _  / _ \\ | |    | || | | | |\\/| |
  |  _ <| |__| |_| |/ ___ \\| |___ | || |_| | |  | |
  |_| \\_\\_____\\____/_/   \\_\\_____|___|\\___/|_|  |_|
  REGALIUM WEBSITE
  FAQ SECTION
  Renders frequently asked questions and answers.
*/
"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";

const faqs = [
  {
    question: "What is Regalium Tokens?",
    answer: "RGLM is a withdrawable gameplay reward token built on the Polygon blockchain."
  },
  {
    question: "What can I use RGLM for?",
    answer: "RGLM is being built for use in supported games, for in-game utility, tournament incentives and as a withdrawable asset for day-to-day use."
  },
  {
    question: "Can I play RGLM supported games now?",
    answer: "The games are still in development. We will announce releases and explain how RGLM works in each game when they are ready."
  },
  {
    question: "Can I earn RGLM by playing?",
    answer: "Yes, but they are not a guaranteed source of income. Each game will have its own eligibility requirements and reward rules."
  },
  {
    question: "Which blockchain is RGLM on?",
    answer: "RGLM is an ERC-20 token on Polygon."
  },
  {
    question: "What is the total supply?",
    answer: "The fixed total supply is 100,000,000 RGLM. The allocation is split between the team, game store and presale."
  },
  {
    question: "What is the presale rate?",
    answer: "The current testnet presale rate is 1 POL for 2 RGLM. This is on Polygon Amoy testnet, so do not mistake it for a live mainnet sale."
  },
  {
    question: "How do I hold RGLM?",
    answer: "You need a decentralized cryptocurrency wallet. Use the token contract address published on this website to view the token. Always check the network and address before making a transaction."
  },
  {
    question: "Can I send RGLM to another wallet?",
    answer: "Yes. RGLM follows the ERC-20 standard, so it can be transferred between compatible addresses, subject to the token contract and the network you are using."
  },
  {
    question: "Where can I get real updates?",
    answer: "Follow the official Regalium Tokens accounts linked on this website. Be careful with copycat accounts and unsolicited messages. The team will never need your wallet recovery phrase or private key."
  }
];

export function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faqs" className="bg-transparent px-5 py-20 sm:px-8 sm:py-24 lg:px-12 lg:py-28">
      <div className="mx-auto grid max-w-7xl items-start gap-10 lg:grid-cols-[.8fr_1.2fr] lg:gap-20">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <p className="mb-5 flex items-center gap-3 text-[10px] font-bold uppercase tracking-[.24em] text-amber-300">
            <span className="h-px w-8 bg-amber-300" /> THE BASICS
          </p>
          <h2 className="max-w-xl font-display text-5xl font-semibold leading-[.94] tracking-[-.065em] text-white sm:text-7xl">
            Still figuring out RGLM?
          </h2>
          <p className="mt-5 max-w-md text-base leading-relaxed text-slate-400">
            Start here. These are the things people usually want to know before they get involved.
          </p>
          <a href="/whitepaper" className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-amber-300 transition-all duration-300 hover:gap-4">
            Read the whitepaper <span aria-hidden="true">→</span>
          </a>
        </div>

        <div className="min-w-0 space-y-3">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div key={faq.question} className="glass-panel overflow-hidden rounded-2xl border border-white/15 px-4 sm:px-5 transition-colors duration-300">
                <button
                  type="button"
                  className="group flex min-h-16 w-full items-center gap-3 py-5 text-left sm:gap-5 sm:py-6"
                  aria-expanded={isOpen}
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                >
                  <span className="w-6 shrink-0 text-[11px] tabular-nums text-amber-300/70 sm:w-7 sm:text-xs">0{index + 1}</span>
                  <span className="min-w-0 flex-1 font-display text-lg font-semibold leading-snug tracking-[-.035em] text-white transition-colors duration-300 group-hover:text-amber-200 sm:text-2xl">
                    {faq.question}
                  </span>
                  <ChevronDown className={`h-5 w-5 shrink-0 text-amber-300 transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`} />
                </button>
                <div className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}>
                  <div className="overflow-hidden">
                    <p className="max-w-2xl pb-5 pl-9 pr-2 text-sm leading-relaxed text-slate-400 sm:pb-6 sm:pl-12 sm:pr-5 sm:text-base">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
