"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, Sparkles, Gamepad2, Compass } from "lucide-react";
import { BrowserProvider } from "ethers";

declare global { interface Window { ethereum?: { request: (args: { method: string; params?: unknown[] }) => Promise<unknown> } } }

const gamesMenu = {
  skyMavis: [
    { name: "Regalium Arena", tag: "GAME", desc: "Skill-based gaming and player rewards" },
    { name: "Regalium: Devil's Trial", tag: "BETA", desc: "A challenging platform game" },
    { name: "RGLM Game Store", tag: "SOON", desc: "Games across the Regalium ecosystem" },
  ],
  thirdParty: [
    { name: "RGLM Token", desc: "The utility token powering Regalium" },
    { name: "Token Presale", desc: "Participate in the RGLM presale" },
    { name: "Community", desc: "Connect with the Regalium community" },
  ],
};

export function Navbar({ onOpenRegister }: { onOpenRegister: () => void }) {
  const [openDropdown, setOpenDropdown] = useState(false);
  const [wallet, setWallet] = useState("");
  const [connecting, setConnecting] = useState(false);

  async function connectWallet() {
    if (!window.ethereum) { window.open("https://metamask.io/download/", "_blank", "noopener,noreferrer"); return; }
    try {
      setConnecting(true);
      const provider = new BrowserProvider(window.ethereum as never);
      const accounts = await provider.send("eth_requestAccounts", []);
      if ((await provider.getNetwork()).chainId !== BigInt(80002)) {
        try { await provider.send("wallet_switchEthereumChain", [{ chainId: "0x13882" }]); }
        catch (error) {
          if ((error as { code?: number }).code !== 4902) throw error;
          await provider.send("wallet_addEthereumChain", [{ chainId: "0x13882", chainName: "Polygon Amoy", nativeCurrency: { name: "POL", symbol: "POL", decimals: 18 }, rpcUrls: ["https://rpc-amoy.polygon.technology"], blockExplorerUrls: ["https://amoy.polygonscan.com"] }]);
        }
      }
      if (Array.isArray(accounts) && accounts[0]) setWallet(accounts[0] as string);
    } catch (error) { console.error("Wallet connection failed", error); }
    finally { setConnecting(false); }
  }

  return (
    <header className="fixed top-0 inset-x-0 z-50 px-4 py-3">
      <nav className="max-w-7xl mx-auto flex items-center justify-between rounded-2xl bg-[#0F1B2B]/85 backdrop-blur-md border border-white/10 px-5 py-3 shadow-2xl">
        <a href="#" className="flex items-center gap-2.5 group">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-sky-400 to-indigo-500 flex items-center justify-center shadow-lg group-hover:scale-105 transition">
            <Sparkles className="w-5 h-5 text-white" />
          </div>
          <span className="font-display text-xl tracking-wide text-white">
            Regalium <span className="text-sky-400">RGLM</span>
          </span>
        </a>

        <div className="hidden md:flex items-center gap-7 text-sm font-semibold text-slate-200">
          <div
            className="relative"
            onMouseEnter={() => setOpenDropdown(true)}
            onMouseLeave={() => setOpenDropdown(false)}
          >
            <button className="flex items-center gap-1 hover:text-amber-300 transition py-2">
              Games <ChevronDown className="w-4 h-4" />
            </button>

            <AnimatePresence>
              {openDropdown && (
                <motion.div
                  initial={{ opacity: 0, y: 10, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 8, scale: 0.98 }}
                  transition={{ duration: 0.18 }}
                  className="absolute left-0 top-full pt-2 w-[520px]"
                >
                  <div className="grid grid-cols-2 gap-4 p-5 rounded-2xl bg-[#122033] border border-white/15 shadow-2xl">
                    <div>
                      <p className="text-xs uppercase tracking-wider text-sky-400 font-bold mb-3 flex items-center gap-1.5">
                        <Gamepad2 className="w-3.5 h-3.5" /> Regalium Games
                      </p>
                      <div className="space-y-2.5">
                        {gamesMenu.skyMavis.map((item) => (
                          <a
                            key={item.name}
                            href="#ecosystem"
                            className="block p-2.5 rounded-xl hover:bg-white/5 transition"
                          >
                            <div className="flex items-center gap-2">
                              <span className="font-bold text-white text-sm">{item.name}</span>
                              <span className="text-[10px] px-1.5 py-0.5 rounded bg-amber-400/20 text-amber-300 font-bold">
                                {item.tag}
                              </span>
                            </div>
                            <p className="text-xs text-slate-400 mt-0.5">{item.desc}</p>
                          </a>
                        ))}
                      </div>
                    </div>

                    <div>
                      <p className="text-xs uppercase tracking-wider text-emerald-400 font-bold mb-3 flex items-center gap-1.5">
                        <Compass className="w-3.5 h-3.5" /> Token & Community
                      </p>
                      <div className="space-y-2.5">
                        {gamesMenu.thirdParty.map((item) => (
                          <a
                            key={item.name}
                            href="#ecosystem"
                            className="block p-2.5 rounded-xl hover:bg-white/5 transition"
                          >
                            <span className="font-bold text-white text-sm">{item.name}</span>
                            <p className="text-xs text-slate-400 mt-0.5">{item.desc}</p>
                          </a>
                        ))}
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <a href="#stats" className="hover:text-amber-300 transition">Tokenomics</a>
          <a href="#lore" className="hover:text-amber-300 transition">Roadmap</a>
          <a href="#ecosystem" className="hover:text-amber-300 transition">Utility</a>
          <a href="#trailer" className="hover:text-amber-300 transition">Community</a>
        </div>

        <button
          onClick={connectWallet} disabled={connecting}
          className="px-5 py-2.5 rounded-xl font-display text-sm tracking-wide bg-gradient-to-b from-amber-300 to-amber-500 text-slate-950 font-bold shadow-[0_4px_0_#b45309] active:translate-y-0.5 hover:brightness-105 transition cursor-pointer"
        >
          {connecting ? "Connecting..." : wallet ? `${wallet.slice(0, 6)}…${wallet.slice(-4)}` : "Connect wallet"}
        </button>
      </nav>
    </header>
  );
}
