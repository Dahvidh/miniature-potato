import Link from "next/link";

const tokenAddress = "0xd3e8A81FABd94ee18BC55a911346822A301A9a0b";
const presaleAddress = "0x2bFC8a95276217d933103933fceA120B1306c4b6";

export const metadata = {
  title: "RGLM Whitepaper | Regalium Tokens",
  description: "An overview of the Regalium Tokens ecosystem, RGLM token utility, supply, distribution and current testnet deployment.",
};

function Section({ id, title, children }: { id: string; title: string; children: React.ReactNode }) {
  return <section id={id} className="scroll-mt-24 border-t border-white/10 pt-8">
    <h2 className="font-display text-2xl sm:text-3xl text-white">{title}</h2>
    <div className="mt-4 space-y-4 text-slate-300 leading-7">{children}</div>
  </section>;
}

export default function WhitepaperPage() {
  return (
    <main className="min-h-screen bg-[#0B131E] text-white">
      <header className="border-b border-white/10 px-5 py-5">
        <div className="max-w-4xl mx-auto flex items-center justify-between">
          <Link href="/" className="inline-flex items-center gap-2 font-display text-xl" aria-label="Regalium Tokens home">
            <img src="/regalium-mark.svg" alt="" width="36" height="36" className="w-9 h-9 object-contain" />
            Regalium Tokens <span className="text-amber-300">RGLM</span>
          </Link>
          <Link href="/" className="text-sm text-slate-300 hover:text-amber-300">Back to Regalium Tokens</Link>
        </div>
      </header>
      <article className="max-w-4xl mx-auto px-5 py-16 sm:py-24">
        <p className="text-xs font-bold uppercase tracking-[0.25em] text-amber-300">RGLM · Project Whitepaper</p>
        <h1 className="mt-4 font-display text-4xl sm:text-6xl">Regalium Tokens: The RGLM Whitepaper</h1>
        <p className="mt-6 text-lg leading-8 text-slate-300">Regalium Tokens is a player-powered gaming ecosystem. RGLM is designed as its utility token, connecting supported game experiences, player incentives and the ecosystem economy.</p>
        <p className="mt-4 text-sm text-slate-500">Version 1.0 · December 2026 · This document describes the current project design and testnet deployment, not a promise of future returns.</p>

        <div className="mt-10 grid sm:grid-cols-3 gap-3">
          <div className="rounded-2xl bg-white/5 border border-white/10 p-5"><p className="text-xs text-slate-400">Maximum supply</p><p className="mt-2 text-2xl font-display text-amber-300">100,000,000</p><p className="text-xs text-slate-400">RGLM</p></div>
          <div className="rounded-2xl bg-white/5 border border-white/10 p-5"><p className="text-xs text-slate-400">Token standard</p><p className="mt-2 text-2xl font-display">ERC-20</p><p className="text-xs text-slate-400">Polygon Amoy testnet</p></div>
          <div className="rounded-2xl bg-white/5 border border-white/10 p-5"><p className="text-xs text-slate-400">Published presale rate</p><p className="mt-2 text-2xl font-display">2 RGLM</p><p className="text-xs text-slate-400">per 1 POL on the configured testnet sale</p></div>
        </div>

        <div className="mt-14 space-y-10">
          <Section id="overview" title="1. Project Overview">
            <p>Regalium Tokens aims to bring together games, competitive play and token-enabled utility in one player-focused ecosystem. The project direction is to make RGLM useful across supported Regalium Tokens experiences rather than position it as a token with no product context.</p>
            <p>Game features, integrations and reward mechanics may evolve as the ecosystem is developed. A feature should be considered live only when it is available in the product and its operation is documented.</p>
          </Section>
          <Section id="utility" title="2. RGLM Utility">
            <ul className="list-disc pl-6 space-y-2">
              <li>In-game utility in supported Regalium Tokens experiences.</li>
              <li>Player reward and incentive mechanisms where enabled by the relevant game and reward rules.</li>
              <li>Participation in supported ecosystem features and the Regalium Tokens game store as those features become available.</li>
            </ul>
            <p>Utility is dependent on actual product implementation. Holding RGLM does not by itself guarantee rewards, income, governance rights, or access to every game.</p>
          </Section>
          <Section id="token-distribution" title="3. Token Supply & Distribution">
            <p>Regalium Tokens' published token model uses a fixed total supply of 100,000,000 RGLM. The current allocation breakdown shown in the project interface is:</p>
            <div id="allocation" className="grid sm:grid-cols-3 gap-3 scroll-mt-24">
              <div className="rounded-xl bg-white/5 p-4"><p className="text-2xl font-display text-amber-300">40%</p><p className="text-sm text-slate-300">Team allocation — 40,000,000 RGLM</p></div>
              <div className="rounded-xl bg-white/5 p-4"><p className="text-2xl font-display text-amber-300">40%</p><p className="text-sm text-slate-300">Game Store allocation — 40,000,000 RGLM</p></div>
              <div className="rounded-xl bg-white/5 p-4"><p className="text-2xl font-display text-amber-300">20%</p><p className="text-sm text-slate-300">Presale allocation — 20,000,000 RGLM</p></div>
            </div>
            <p>The published team allocation is scheduled to vest over four years, with a one-year cliff. This describes the project’s tokenomics schedule; it should not be treated as proof that the full vesting schedule is enforced on-chain unless the relevant vesting contract and beneficiary schedule are independently verified. Actual circulating supply should likewise be checked against on-chain records.</p>
          </Section>
          <Section id="presale" title="4. Presale & Network Status">
            <p>The repository documents a presale quote of 1 POL for 2 RGLM. The currently published contract addresses are on Polygon Amoy, a test network. Testnet tokens and testnet POL are not mainnet assets and should not be represented as having a market value.</p>
            <p>Presale participation is subject to the sale contract's on-chain active/closed state, available inventory, wallet compatibility and network configuration.</p>
            <div className="rounded-xl bg-white/5 border border-white/10 p-4 text-sm break-all space-y-3">
              <p><span className="text-slate-400">RGLM token:</span><br/><a className="text-amber-300 hover:underline" href={`https://amoy.polygonscan.com/token/${tokenAddress}`} target="_blank" rel="noreferrer">{tokenAddress}</a></p>
              <p><span className="text-slate-400">Presale contract:</span><br/><a className="text-amber-300 hover:underline" href={`https://amoy.polygonscan.com/address/${presaleAddress}`} target="_blank" rel="noreferrer">{presaleAddress}</a></p>
            </div>
          </Section>
          <Section id="risks" title="5. Risks & Disclosures">
            <ul className="list-disc pl-6 space-y-2">
              <li>Digital assets are volatile and may lose all value. Do not spend funds you cannot afford to lose.</li>
              <li>Smart contracts, wallets, blockchain networks and third-party infrastructure can contain vulnerabilities or experience outages.</li>
              <li>Roadmap items and planned utilities may be delayed, changed or discontinued.</li>
              <li>No guaranteed return, profit, reward rate or token price is promised by this document.</li>
              <li>This whitepaper is informational and is not investment, legal, tax or financial advice.</li>
            </ul>
          </Section>
          <Section id="roadmap" title="6. Development Direction">
            <p>Regalium Tokens' development direction is to expand playable experiences, connect token utility to real product features, and grow the game store and player community. Release timing and feature availability should be confirmed through official project updates.</p>
          </Section>
        </div>
        <div className="mt-14 border-t border-white/10 pt-8 flex flex-wrap gap-5 text-sm">
          <Link href="/" className="text-amber-300 hover:underline">Return to Regalium Tokens</Link>
          <a href={`https://amoy.polygonscan.com/token/${tokenAddress}`} target="_blank" rel="noreferrer" className="text-slate-300 hover:text-amber-300">Verify token contract</a>
        </div>
      </article>
    </main>
  );
}
