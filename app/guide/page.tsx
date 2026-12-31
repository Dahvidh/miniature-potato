/*
   ____  _____ ____    _    _     ___ _   _ __  __
  |  _ \\| ____/ ___|  / \\  | |   |_ _| | | |  \\/  |
  | |_) |  _|| |  _  / _ \\ | |    | || | | | |\\/| |
  |  _ <| |__| |_| |/ ___ \\| |___ | || |_| | |  | |
  |_| \\_\\_____\\____/_/   \\_\\_____|___|\\___/|_|  |_|
  REGALIUM WEBSITE
  RGLM BEGINNER GUIDE
  Explains how to add RGLM to a wallet and the future conversion and cash-out process.
*/
import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ArrowUpRight, Wallet, Network, Coins, ShieldCheck, AlertTriangle } from "lucide-react";

export const metadata: Metadata = {
  title: "How to use RGLM | Regalium Tokens",
  description: "A beginner-friendly guide to adding RGLM to a wallet, withdrawing tokens and understanding conversion to POL.",
};

const TOKEN = "0xd3e8A81FABd94ee18bc55a911346822A301A9a0b";

function Step({ number, title, children }: { number: string; title: string; children: ReactNode }) {
  return (
    <article className="grid gap-4 border-t border-white/15 py-7 sm:grid-cols-[4rem_1fr] sm:gap-7">
      <span className="font-display text-3xl font-semibold text-amber-300/70">{number}</span>
      <div><h3 className="font-display text-2xl font-semibold tracking-tight text-white">{title}</h3><div className="mt-3 max-w-3xl space-y-3 text-sm leading-7 text-slate-300 sm:text-base">{children}</div></div>
    </article>
  );
}

export default function RglmGuidePage() {
  return (
    <main className="min-h-screen text-white">
      <Navbar />
      <section className="px-5 pb-16 pt-36 sm:px-8 sm:pb-20 lg:px-12">
        <div className="mx-auto max-w-7xl">
          <p className="mb-6 flex items-center gap-3 text-[10px] font-bold uppercase tracking-[.24em] text-amber-300"><span className="h-px w-8 bg-amber-300" /> THE BEGINNER'S GUIDE</p>
          <div className="grid gap-10 lg:grid-cols-[1.2fr_.8fr] lg:items-end">
            <div><h1 className="max-w-4xl font-display text-5xl font-semibold leading-[.94] tracking-[-.065em] sm:text-7xl lg:text-8xl">Your RGLM.<br /><span className="text-amber-300">Your wallet.</span><br />Step by step.</h1><p className="mt-7 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">New to crypto wallets? This guide explains how to display RGLM in your wallet, what happens when you withdraw rewards, and how converting tokens to money is expected to work when mainnet trading is available.</p></div>
            <aside className="border-l border-amber-300/50 pl-6 lg:mb-2"><p className="text-[10px] font-bold uppercase tracking-[.2em] text-amber-300">Please read first</p><p className="mt-3 text-sm leading-7 text-slate-300">RGLM is currently deployed on Polygon Amoy testnet. Amoy tokens are for testing and do not have guaranteed real-world value. You cannot assume that testnet RGLM can be sold for cash.</p></aside>
          </div>
        </div>
      </section>

      <section className="bg-transparent px-5 py-16 sm:px-8 lg:px-12">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[.7fr_1.3fr]">
          <div><Wallet className="h-8 w-8 text-amber-300" /><p className="mt-6 text-[10px] font-bold uppercase tracking-[.22em] text-amber-300">Part 01</p><h2 className="mt-3 font-display text-4xl font-semibold leading-tight tracking-[-.05em] sm:text-5xl">Add RGLM to your wallet</h2><p className="mt-5 text-sm leading-7 text-slate-400">You do not need to buy anything just to make the token visible. Importing a token tells your wallet which token balance to display; it does not create tokens or move funds.</p></div>
          <div>
            <Step number="01" title="Install and set up a wallet"><p>Use a reputable wallet that supports Polygon, such as MetaMask. Install it only from its official website or official app-store listing. Create a wallet and write the recovery phrase on paper, somewhere private and secure.</p><p><strong className="text-white">Never share your recovery phrase or private key</strong> with anyone, including someone claiming to be Regalium support. Regalium will never ask for it.</p><p><a className="inline-flex items-center gap-2 text-amber-300 hover:text-amber-200" href="https://metamask.io/download/" target="_blank" rel="noreferrer">Get MetaMask <ArrowUpRight className="h-4 w-4" /></a></p></Step>
            <Step number="02" title="Select the Polygon network"><p>Open your wallet and choose the network selector. Select <strong className="text-white">Polygon Amoy</strong>. If it is not listed, use the wallet's add-network option and enter the details below. Some wallets let you search for Polygon Amoy by name.</p>
              <div className="glass-surface my-4 grid gap-3 rounded-2xl border border-white/15 p-5 text-sm sm:grid-cols-2"><div><span className="text-xs text-slate-500">Network name</span><p className="mt-1 font-semibold">Polygon Amoy</p></div><div><span className="text-xs text-slate-500">Network / Chain ID</span><p className="mt-1 font-semibold">80002</p></div><div className="sm:col-span-2"><span className="text-xs text-slate-500">RPC URL</span><p className="mt-1 break-all font-mono text-xs text-amber-200">https://rpc-amoy.polygon.technology/</p></div><div><span className="text-xs text-slate-500">Native currency</span><p className="mt-1 font-semibold">POL</p></div><div><span className="text-xs text-slate-500">Block explorer</span><p className="mt-1"><a className="text-amber-300" href="https://amoy.polygonscan.com/" target="_blank" rel="noreferrer">Amoy PolygonScan ↗</a></p></div></div>
              <p>Network settings can differ slightly between wallet apps. Check that the chain ID is exactly 80002 before saving.</p>
            </Step>
            <Step number="03" title="Import the RGLM token"><p>With Polygon Amoy selected, open the wallet's token list and choose <strong className="text-white">Import token</strong>, <strong className="text-white">Add custom token</strong> or the equivalent option. Paste the official contract address below. The wallet should detect the token symbol and decimals.</p>
              <div className="glass-surface my-4 rounded-2xl border border-amber-300/25 p-5"><span className="text-xs uppercase tracking-widest text-amber-300">RGLM token contract · Polygon Amoy</span><p className="mt-3 break-all font-mono text-xs leading-6 text-white sm:text-sm">{TOKEN}</p><a className="mt-3 inline-flex items-center gap-2 text-xs font-semibold text-amber-300" href={`https://amoy.polygonscan.com/token/${TOKEN}`} target="_blank" rel="noreferrer">Verify on PolygonScan <ArrowUpRight className="h-3.5 w-3.5" /></a></div>
              <p>If your wallet asks for the remaining details, the token symbol is <strong className="text-white">RGLM</strong> and decimals are <strong className="text-white">18</strong>. Confirm the contract address character by character, then select Import or Add.</p>
            </Step>
            <Step number="04" title="Check that your balance appears"><p>RGLM should now appear in your token list. If the balance is zero, that does not mean the import failed: it may simply mean that this wallet address has not received any RGLM. You can view the public token record on PolygonScan.</p></Step>
          </div>
        </div>
      </section>

      <section className="px-5 py-20 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-10 lg:grid-cols-[.7fr_1.3fr]">
            <div><Coins className="h-8 w-8 text-amber-300" /><p className="mt-6 text-[10px] font-bold uppercase tracking-[.22em] text-amber-300">Part 02</p><h2 className="mt-3 font-display text-4xl font-semibold leading-tight tracking-[-.05em] sm:text-5xl">From game reward to your wallet</h2><p className="mt-5 text-sm leading-7 text-slate-400">A withdrawal moves eligible RGLM rewards from the game's reward system to the wallet address you control. It is not the same as converting or selling those tokens.</p></div>
            <div>
              <Step number="01" title="Open the supported game's reward page"><p>Sign in to the official game or reward page and check your available, withdrawable RGLM balance. Only withdraw rewards that the game marks as available under its published rules.</p></Step>
              <Step number="02" title="Connect the wallet you want to receive RGLM"><p>Connect your wallet and check that the displayed wallet address is yours. Make sure the game is using the correct supported network and that you are on the genuine Regalium or game website.</p></Step>
              <Step number="03" title="Request the withdrawal"><p>Enter the amount you want to withdraw, review the amount and destination wallet, then confirm the transaction in your wallet if prompted. Keep enough POL in the wallet to pay Polygon network transaction fees.</p></Step>
              <Step number="04" title="Wait for confirmation"><p>After the transaction is confirmed, switch to Polygon Amoy and check your RGLM balance. If the token is not visible, follow Part 01 to import the token address. Never share your wallet recovery phrase to get help with a missing transfer.</p></Step>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#101B29] px-5 py-20 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-10 lg:grid-cols-[.7fr_1.3fr]">
            <div><Network className="h-8 w-8 text-amber-300" /><p className="mt-6 text-[10px] font-bold uppercase tracking-[.22em] text-amber-300">Part 03</p><h2 className="mt-3 font-display text-4xl font-semibold leading-tight tracking-[-.05em] sm:text-5xl">Convert RGLM to POL and sell</h2><p className="mt-5 text-sm leading-7 text-slate-400">POL is the native token used on Polygon. A swap changes one crypto asset into another; selling POL for local currency is a separate step.</p></div>
            <div>
              <div className="glass-surface mb-8 flex gap-4 rounded-2xl border border-amber-300/25 p-5"><AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-amber-300" /><div><h3 className="font-semibold text-white">This cannot currently be completed for real cash on Amoy</h3><p className="mt-2 text-sm leading-7 text-slate-300">Polygon Amoy is a test network. Its POL is test POL, and the current RGLM deployment is a testnet token. There is no promise of a real-money buyer, exchange listing, or usable RGLM/POL market. Do not send testnet tokens to an exchange expecting a cash payout.</p></div></div>
              <p className="mb-5 text-xs font-bold uppercase tracking-[.18em] text-amber-300">When an official Polygon mainnet market is available</p>
              <Step number="01" title="Check that RGLM mainnet trading is officially enabled"><p>Use only the RGLM contract address and swap link published through the official Regalium website. Confirm that the token is on Polygon mainnet, not Amoy testnet. A token symbol or logo alone is not proof that it is the genuine RGLM contract.</p></Step>
              <Step number="02" title="Open the official swap route"><p>Connect your wallet to the officially announced swap service. Select RGLM as the token you are swapping and POL as the token you want to receive. Verify the RGLM contract address, the network, the quoted amount, network fees and the minimum amount you will receive before approving.</p></Step>
              <Step number="03" title="Approve and swap"><p>If the service requests token approval, read the wallet prompt and approve only the amount you intend to swap where that option is available. Then review and confirm the swap. Wait for the transaction to complete and check that POL appears in your wallet.</p></Step>
              <Step number="04" title="Sell or cash out through a supported exchange"><p>To convert POL to local currency, use a reputable exchange or service that explicitly supports <strong className="text-white">POL deposits on the Polygon network</strong> in your country. Complete its identity checks if required, generate a Polygon-network POL deposit address, and check the network carefully before sending. After the deposit is credited, follow that provider's process to sell or withdraw funds.</p><p>Exchange availability, fees, limits, payment methods and local rules vary. Always check the provider's current instructions and consider sending a small test amount first.</p></Step>
              <p className="mt-5 text-sm leading-7 text-slate-400">A swap is not guaranteed to succeed or return a particular amount. The amount received depends on the market price, liquidity, price impact, fees and slippage at the time of the transaction. Regalium cannot guarantee a buyer, a market price or cash-out availability.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="px-5 py-20 sm:px-8 lg:px-12">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[.7fr_1.3fr]">
          <div><ShieldCheck className="h-8 w-8 text-amber-300" /><p className="mt-6 text-[10px] font-bold uppercase tracking-[.22em] text-amber-300">Stay safe</p><h2 className="mt-3 font-display text-4xl font-semibold leading-tight tracking-[-.05em] sm:text-5xl">Five rules to remember.</h2></div>
          <ul className="grid gap-5 sm:grid-cols-2">
            {["Never give anyone your recovery phrase or private key.","Use the exact contract address published on this website.","Check the network before receiving, swapping or sending tokens.","Ignore unsolicited messages promising to unlock or cash out your RGLM.","Start with a small test transfer when sending funds to a new address."].map((item,index)=><li key={item} className="border-t border-white/15 pt-4"><span className="text-xs text-amber-300">0{index+1}</span><p className="mt-2 text-sm leading-7 text-slate-300">{item}</p></li>)}
          </ul>
        </div>
      </section>
      <Footer />
    </main>
  );
}
