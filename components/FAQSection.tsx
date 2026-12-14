"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";

const faqs = [
  {
    question: "What is Regalium Tokens?",
    answer: "Regalium is building a gaming ecosystem, and RGLM is the token at its centre. The aim is to use one token across supported Regalium games and services."
  },
  {
    question: "What can I use RGLM for?",
    answer: "RGLM is being built for use in supported games, the Regalium game store and selected player features. Planned uses include in-game utility, tournament incentives and eligible player rewards. These features are not all live yet."
  },
  {
    question: "Can I play RGLM supported games now?",
    answer: "The games are still in development. We will announce releases and explain how RGLM works in each game when they are ready."
  },
  {
    question: "Can I earn RGLM by playing?",
    answer: "Player rewards are part of the plan, but they are not a guaranteed or currently available source of income. Each game will have its own eligibility requirements and reward rules."
  },
  {
    question: "Which blockchain is RGLM on?",
    answer: "RGLM is an ERC-20 token on Polygon. The contract currently shown on this website is on Polygon Amoy, which is a test network. It is not the Polygon mainnet deployment."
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
    answer: "You need a compatible crypto wallet. Add the Polygon Amoy network and use the token contract address published on this website to view the testnet token. Always check the network and address before making a transaction."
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
    <section id="faqs" className="bg-[#0B131E] px-5 py-24 sm:px-8 lg:px-12 lg:py-32">
      <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[.8fr_1.2fr] lg:gap-24">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <p className="mb-6 flex items-center gap-3 text-[10px] font-bold uppercase tracking-[.24em] text-amber-300">
            <span className="h-px w-8 bg-amber-300" /> THE BASICS
          </p>
          <h2 className="max-w-xl font-display text-5xl font-semibold leading-[.94] tracking-[-.065em] text-white sm:text-7xl">
            Still figuring out RGLM?
          </h2>
          <p className="mt-7 max-w-md text-base leading-relaxed text-slate-400">
            Start here. These are the things people usually want to know before they get involved.
          </p>
          <a href="/whitepaper" className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-amber-300 transition-all duration-300 hover:gap-4">
            Read the whitepaper <span aria-hidden="true">→</span>
          </a>
        </div>

        <div className="border-t border-white/15">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div key={faq.question} className="border-b border-white/15">
                <button
                  type="button"
                  className="group flex w-full items-center gap-5 py-6 text-left sm:py-7"
                  aria-expanded={isOpen}
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                >
                  <span className="w-7 shrink-0 text-xs tabular-nums text-amber-300/70">0{index + 1}</span>
                  <span className="flex-1 font-display text-xl font-semibold leading-tight tracking-[-.035em] text-white transition-colors duration-300 group-hover:text-amber-200 sm:text-2xl">
                    {faq.question}
                  </span>
                  <ChevronDown className={`h-5 w-5 shrink-0 text-amber-300 transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`} />
                </button>
                <div className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}>
                  <div className="overflow-hidden">
                    <p className="max-w-2xl pb-7 pl-12 pr-5 text-sm leading-relaxed text-slate-400 sm:pl-12 sm:text-base">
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
