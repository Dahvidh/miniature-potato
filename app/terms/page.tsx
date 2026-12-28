/*
   ____  _____ ____    _    _     ___ _   _ __  __
  |  _ \| ____/ ___|  / \  | |   |_ _| | | |  \/  |
  | |_) |  _|| |  _  / _ \ | |    | || | | | |\/| |
  |  _ <| |__| |_| |/ ___ \| |___ | || |_| | |  | |
  |_| \_\_____\____/_/   \_\_____|___|\___/|_|  |_|
  REGALIUM WEBSITE
  TERMS PAGE
  Presents the site's terms and conditions.
*/
"use client";

import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";

const sections = [
  { title: "1. About Regalium Tokens", body: <>Regalium Tokens (RGLM) is a RGLM operated by a team. References to “we”, “us”, or “the team” in these terms mean the team operating the Regalium Tokens RGLM.</> },
  { title: "2. Acceptance and changes", body: <>By accessing the website, connecting a wallet, or using a RGLM feature, you agree to these Terms. If you do not agree, do not use the relevant feature. These Terms may be updated as the RGLM changes. The latest version will be published on this page, with its revision date.</> },
  { title: "3. RGLM status and availability", body: <>Features, games, token utilities, presale functions, and other services may be experimental, incomplete, changed, suspended, or discontinued. The RGLM contracts and presale information currently published on the website relate to the Polygon Amoy test network unless a page expressly states otherwise. Testnet tokens are not mainnet tokens and should not be treated as having monetary value.</> },
  { title: "4. Wallets and blockchain transactions", body: <>Wallet connection is optional for browsing and is initiated by you. You remain responsible for your wallet, device, recovery phrase, private keys, transaction review, and network selection. It never needs your seed phrase or private key. Blockchain transactions are generally public, irreversible, and subject to network fees, congestion, software faults, and third-party wallet or network availability. Check the destination, network, amount, and transaction details before signing or submitting anything.</> },
  { title: "5. RGLM token and no promises of returns", body: <>RGLM is intended for utility within supported parts of the Regalium gaming ecosystem, such as eligible gameplay rewards, in-game use, tournaments, and other features when enabled. Holding RGLM does not guarantee income, profit, rewards, a particular token price, liquidity, exchange listing, governance rights, or access to every game. Nothing on the website is investment, financial, legal, or tax advice, or an offer or solicitation where such offer or solicitation is unlawful.</> },
  { title: "6. Acceptable use", body: <>You must not use the website or RGLM features to break the law, infringe another person’s rights, interfere with systems, attempt unauthorised access, exploit bugs, manipulate gameplay or reward systems, distribute malware, deceive other users, or disrupt the RGLM or its community. Do not misrepresent your identity or claim to represent the RGLM without permission.</> },
  { title: "7. Third-party services and links", body: <>The website may rely on or link to independent services, including wallet providers, blockchain explorers, network infrastructure, hosting providers, and community platforms such as Telegram. Those services operate under their own terms and privacy policies. The RGLM does not control their availability, security, content, or practices, and linking to a service is not an endorsement of everything it provides.</> },
  { title: "8. Intellectual property", body: <>Unless stated otherwise, RGLM names, logos, original website content, and RGLM materials are owned by or used with permission by the RGLM operator. You may view and share links to public pages for personal, non-misleading purposes. You may not copy, modify, commercially exploit, or imply endorsement of RGLM materials without permission, except where applicable law allows.</> },
  { title: "9. Disclaimers", body: <>The website and RGLM features are provided “as is” and “as available”, to the extent permitted by applicable law. No warranty is made that they will be uninterrupted, error-free, secure, accurate, or suitable for a particular purpose. Blockchain, wallet, smart-contract, cybersecurity, market, and gameplay risks may result in loss of tokens, digital assets, data, or access.</> },
  { title: "10. Limitation of liability", body: <>To the maximum extent permitted by applicable law, the RGLM operator will not be liable for indirect, incidental, special, consequential, exemplary, or punitive loss, loss of profits, loss of data, loss of digital assets, or losses arising from third-party services, wallet compromise, user error, network conditions, or events outside reasonable control. Nothing in these Terms excludes liability that cannot lawfully be excluded.</> },
  { title: "11. Suspension or termination", body: <>Access to a feature may be restricted, suspended, or discontinued where reasonably necessary for security, maintenance, legal compliance, abuse prevention, or RGLM operations. Ending access to the website does not reverse or erase transactions already recorded on a public blockchain.</> },
  { title: "12. Contact", body: <>Questions or notices about these Terms can be sent through the official Regalium Tokens social media handles: <a className="text-amber-300 underline underline-offset-4 hover:text-amber-200" href="https://x.com/rglmofficial" target="_blank" rel="noreferrer">X</a>, <a className="text-amber-300 underline underline-offset-4 hover:text-amber-200" href="https://t.me/RGLMOfficial" target="_blank" rel="noreferrer">Telegram</a>, or <a className="text-amber-300 underline underline-offset-4 hover:text-amber-200" href="https://discord.gg/5cP6xxtzX" target="_blank" rel="noreferrer">Discord</a>. Do not post passwords, recovery phrases, private keys, or other sensitive credentials.</> },
];

export default function TermsPage() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-[#0B131E] px-5 pb-24 pt-36 text-slate-300 sm:px-8 lg:px-12">
        <article className="mx-auto max-w-4xl">
          <p className="text-xs font-bold uppercase tracking-[.24em] text-amber-300">Regalium Tokens · RGLM</p>
          <h1 className="mt-5 font-display text-4xl font-semibold tracking-tight text-white sm:text-5xl">Terms of Service</h1>
          <p className="mt-4 text-sm text-slate-500">Last updated: December 22, 2026</p>
          <p className="mt-8 max-w-3xl text-base leading-8 text-slate-300">These terms explain the conditions for accessing the Regalium Tokens website and related RGLM features.</p>
          <div className="mt-12 space-y-9">
            {sections.map((section) => <section key={section.title}><h2 className="font-display text-xl font-semibold text-white">{section.title}</h2><div className="mt-3 text-sm leading-7 text-slate-400">{section.body}</div></section>)}
          </div>
          <p className="mt-12 border-t border-white/10 pt-6 text-xs leading-6 text-slate-500">These Terms are a general RGLM notice, not a substitute for advice on your particular legal rights or obligations. Applicable mandatory consumer and other legal protections continue to apply.</p>
          <a href="/privacy" className="mt-8 inline-flex text-sm text-amber-300 underline underline-offset-4">Read the Privacy Policy</a>
        </article>
      </main>
      <Footer />
    </>
  );
}
