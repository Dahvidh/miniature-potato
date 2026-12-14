"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";

const faqs = [
  {
    question: "What is Regalium Tokens?",
    answer: "Regalium Tokens is a gaming-focused digital token ecosystem. RGLM is intended to connect supported games with in-game utility, eligible player rewards and community competitions."
  },
  {
    question: "What is RGLM used for?",
    answer: "RGLM is designed for use across supported Regalium experiences, including eligible game rewards, tournament incentives and in-game utility. The exact features and reward rules will be published for each supported game before they launch."
  },
  {
    question: "Which blockchain does RGLM use?",
    answer: "RGLM is an ERC-20 token deployed on Polygon. The current website contracts are on Polygon Amoy testnet, not Polygon mainnet. Check the network and contract details before making any transaction."
  },
  {
    question: "What is the total supply of RGLM?",
    answer: "The stated fixed total supply is 100,000,000 RGLM. The token is designed with a fixed supply rather than ongoing token inflation."
  },
  {
    question: "What is the current presale rate?",
    answer: "The published presale rate is 1 POL for 2 RGLM. The current deployment is on Polygon Amoy testnet, so this is a testnet presale interaction and should not be treated as a live mainnet sale."
  },
  {
    question: "How do I connect my wallet?",
    answer: "Select Connect Wallet on the website and approve the connection in your compatible wallet. Make sure your wallet is set to Polygon Amoy testnet. You remain in control of approving transactions and can disconnect the site from your wallet's connected-app settings."
  },
  {
    question: "Can I transfer RGLM to another wallet?",
    answer: "RGLM follows the ERC-20 token standard. It can be held in a compatible wallet and transferred to another compatible address, subject to the network and token contract."
  },
  {
    question: "Are Regalium games and player rewards available now?",
    answer: "The gaming ecosystem is in development and game releases are marked as coming soon. Reward availability is not guaranteed today; it will depend on each supported game's launch, eligibility requirements and published rules."
  },
  {
    question: "Where can I verify the token and presale contracts?",
    answer: "You can inspect the RGLM token contract and presale contract on Polygon Amoy Polygonscan. Always compare the address shown on the official website before interacting with a contract."
  },
  {
    question: "Where can I get official updates or help?",
    answer: "Use the official Regalium Tokens channels: X, Telegram and Discord. Be cautious of unsolicited messages, fake support accounts and anyone asking for your recovery phrase or private key."
  }
];

export function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faqs" className="bg-[#0B131E] px-5 py-24 sm:px-8 lg:px-12 lg:py-32">
      <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[.8fr_1.2fr] lg:gap-24">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <p className="mb-6 flex items-center gap-3 text-[10px] font-bold uppercase tracking-[.24em] text-amber-300">
            <span className="h-px w-8 bg-amber-300" /> RGLM EXPLAINED
          </p>
          <h2 className="max-w-xl font-display text-5xl font-semibold leading-[.94] tracking-[-.065em] text-white sm:text-7xl">
            Questions about Regalium Tokens?
          </h2>
          <p className="mt-7 max-w-md text-base leading-relaxed text-slate-400">
            Learn what RGLM is, what it is being built to do and how to check the current token details before connecting your wallet.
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
