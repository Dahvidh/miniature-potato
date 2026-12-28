/*
   ____  _____ ____    _    _     ___ _   _ __  __
  |  _ \| ____/ ___|  / \  | |   |_ _| | | |  \/  |
  | |_) |  _|| |  _  / _ \ | |    | || | | | |\/| |
  |  _ <| |__| |_| |/ ___ \| |___ | || |_| | |  | |
  |_| \_\_____\____/_/   \_\_____|___|\___/|_|  |_|
  REGALIUM WEBSITE
  WHITEPAPER PAGE
  Renders the project's public whitepaper.
*/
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
            Regalium Tokens
          </Link>
          <Link href="/" className="text-sm text-slate-300 hover:text-amber-300">Back to Regalium Tokens</Link>
        </div>
      </header>
      <article className="max-w-4xl mx-auto px-5 py-16 sm:py-24">
        <p className="text-xs font-bold uppercase tracking-[0.25em] text-amber-300">RGLM · WHITEPAPER</p>
        <h1 className="mt-4 font-display text-4xl sm:text-6xl">Regalium Tokens: The RGLM Whitepaper</h1>
        <p className="mt-6 text-lg leading-8 text-slate-300">Regalium Tokens is a player-powered gaming ecosystem. RGLM is designed as its utility token, connecting supported game experiences, player incentives and the ecosystem economy.</p>

        <div className="mt-10 grid sm:grid-cols-3 gap-3">
          <div className="rounded-2xl bg-white/5 border border-white/10 p-5"><p className="text-xs text-slate-400">Maximum supply</p><p className="mt-2 text-2xl font-display text-amber-300">100,000,000</p><p className="text-xs text-slate-400">RGLM</p></div>
          <div className="rounded-2xl bg-white/5 border border-white/10 p-5"><p className="text-xs text-slate-400">Token standard</p><p className="mt-2 text-2xl font-display">ERC-20</p><p className="text-xs text-slate-400">Polygon Amoy testnet</p></div>
          <div className="rounded-2xl bg-white/5 border border-white/10 p-5"><p className="text-xs text-slate-400">Published presale rate</p><p className="mt-2 text-2xl font-display">2 RGLM</p><p className="text-xs text-slate-400">per 1 POL on the configured testnet sale</p></div>
        </div>

        <div className="mt-14 space-y-10">
          <Section id="overview" title="1. RGLM Overview">
            <p>Regalium Tokens aims to bring together games, competitive play and token-enabled utility in one player-focused ecosystem. The development direction is to make RGLM useful across supported Regalium Tokens experiences rather than position it as a token with no product context.</p>
          </Section>
          <Section id="utility" title="2. RGLM Utility">
            <ul className="list-disc pl-6 space-y-2">
              <li>In-game utility in supported RGLM experiences.</li>
              <li>Player reward and incentive mechanisms where enabled by the relevant game and reward rules.</li>
              <li>Participation in supported ecosystem features and the RGLM supported games as those features become available.</li>
            </ul>
            <p>Utility is dependent on actual product implementation. Holding RGLM does not by itself guarantee rewards, income, governance rights, or access to every game.</p>
          </Section>
          <Section id="token-distribution" title="3. Token Supply & Distribution">
            <p>Regalium Tokens' published token model uses a fixed total supply of 100,000,000 RGLM. The current allocation breakdown shown in the RGLM interface is:</p>
            <div id="allocation" className="grid sm:grid-cols-3 gap-3 scroll-mt-24">
              <div className="rounded-xl bg-white/5 p-4"><p className="text-2xl font-display text-amber-300">40%</p><p className="text-sm text-slate-300">Team allocation — 40,000,000 RGLM</p></div>
              <div className="rounded-xl bg-white/5 p-4"><p className="text-2xl font-display text-amber-300">40%</p><p className="text-sm text-slate-300">Game integration allocation — 40,000,000 RGLM</p></div>
              <div className="rounded-xl bg-white/5 p-4"><p className="text-2xl font-display text-amber-300">20%</p><p className="text-sm text-slate-300">Presale allocation — 20,000,000 RGLM</p></div>
            </div>
          </Section>
          <Section id="presale" title="4. Presale & Network Status">
            <p>The repository documents a presale quote of 1 POL for 2 RGLM. The currently published contract addresses are on Polygon Amoy, a test network, and testnet RGLM and testnet POL do not have real market value.</p>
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
            <p>Regalium Tokens' development direction is to expand playable experiences, connect token utility to real product features, and grow the gaming ecosystem and player community.</p>
          </Section>
          <Section id="global-adoption" title="7. Global Adoption & Gaming Ecosystem Expansion">
            <p>Regalium Tokens aims to establish a globally accessible gaming ecosystem that connects players, game developers, gaming platforms and communities through practical digital token utility.</p>
            <p>Our ambition extends beyond blockchain gaming and GameFi. We aim to explore opportunities across the wider gaming industry, making RGLM relevant to supported gaming experiences and communities wherever meaningful integrations can be developed.</p>
            <h3 className="text-lg font-semibold text-white">Global Adoption Strategy</h3>
            <ol className="list-decimal pl-6 space-y-2">
              <li><strong className="text-white">International Reach:</strong> Build an ecosystem capable of attracting players and gaming communities across international markets.</li>
              <li><strong className="text-white">Wider Gaming Integration:</strong> Explore integrations with both blockchain-based and traditional gaming experiences, subject to technical feasibility and the requirements of individual platforms.</li>
              <li><strong className="text-white">Player Utility:</strong> Connect RGLM to practical gaming activities, including eligible gameplay rewards, supported in-game features and tournaments.</li>
              <li><strong className="text-white">Industry Collaboration:</strong> Pursue opportunities to work with game developers, publishers, gaming platforms, tournament organisers and other relevant industry participants.</li>
              <li><strong className="text-white">Community Expansion:</strong> Encourage participation through accessible gaming experiences, community initiatives and meaningful ecosystem engagement.</li>
              <li><strong className="text-white">Sustainable Adoption:</strong> Prioritise real player participation, useful token applications and long-term ecosystem development over speculative growth.</li>
            </ol>
            <h3 className="text-lg font-semibold text-white">Long-Term Vision</h3>
            <p>Regalium's long-term vision is to grow beyond a standalone gaming token into a recognised digital reward and utility asset within an expanding network of supported gaming experiences.</p>
            <p>By exploring opportunities across the wider gaming industry, Regalium aims to connect blockchain technology with the broader gaming community while maintaining a practical approach to integration, accessibility and utility.</p>
            <p>The pace and extent of adoption will depend on product development, technical feasibility, partnerships, platform requirements, player demand and market conditions. Global adoption and future integrations are objectives, not guaranteed outcomes.</p>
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
