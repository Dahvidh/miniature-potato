"use client";

import { useEffect, useMemo, useState } from "react";
import "@/config/reown-client";
import { BrowserProvider, Contract, JsonRpcProvider, parseEther } from "ethers";
import { useAppKit, useAppKitAccount, useAppKitProvider } from "@reown/appkit/react";
import { Wallet, X, ArrowUpRight } from "lucide-react";

const PRESALE_ADDRESS = "0x2bFC8a95276217d933103933fceA120B1306c4b6";
const AMOY_CHAIN_ID = BigInt(80002);
const AMOY_RPC_URLS = [
  "https://polygon-amoy.g.alchemy.com/v2/alch_91Y3DB4yHnIANzbG9yXKF",
  "https://rpc-amoy.polygon.technology",
];
const PRESALE_ABI = [
  "function buyTokens() external payable",
  "function saleActive() view returns (bool)",
  "function saleClosed() view returns (bool)",
  "function rate() view returns (uint256)"
];

export function PresaleModal({ open: isOpen, onClose }: { open: boolean; onClose: () => void }) {
  const [amount, setAmount] = useState("1");
  const [saleActive, setSaleActive] = useState(false);
  const [saleStatusKnown, setSaleStatusKnown] = useState(false);
  const [saleClosed, setSaleClosed] = useState(false);
  const [rate, setRate] = useState("2");
  const [loading, setLoading] = useState(false);
  const [checking, setChecking] = useState(false);
  const [message, setMessage] = useState("");
  const [txHash, setTxHash] = useState("");
  const { open } = useAppKit();
  const { address, isConnected } = useAppKitAccount();
  const { walletProvider } = useAppKitProvider("eip155");

  const estimatedTokens = useMemo(() => {
    const value = Number(amount);
    const tokenRate = Number(rate);
    return Number.isFinite(value) && value > 0
      ? (value * tokenRate).toLocaleString("en-US", { maximumFractionDigits: 4 })
      : "0";
  }, [amount, rate]);

  async function ensureAmoy(provider: BrowserProvider) {
    if ((await provider.getNetwork()).chainId !== AMOY_CHAIN_ID) {
      try {
        await provider.send("wallet_switchEthereumChain", [{ chainId: "0x13882" }]);
      } catch (error) {
        if ((error as { code?: number }).code !== 4902) throw error;
        await provider.send("wallet_addEthereumChain", [{
          chainId: "0x13882",
          chainName: "Polygon Amoy",
          nativeCurrency: { name: "POL", symbol: "POL", decimals: 18 },
          rpcUrls: ["https://rpc-amoy.polygon.technology"],
          blockExplorerUrls: ["https://amoy.polygonscan.com"]
        }]);
      }
    }
  }

  async function refreshSale() {
    setChecking(true);
    try {
      let lastError: unknown;
      for (const rpcUrl of AMOY_RPC_URLS) {
        try {
          const provider = new JsonRpcProvider(
            rpcUrl,
            { name: "polygon-amoy", chainId: 80002 },
            { staticNetwork: true }
          );
          const contract = new Contract(PRESALE_ADDRESS, PRESALE_ABI, provider);
          const [active, closed, currentRate] = await Promise.all([
            contract.saleActive(),
            contract.saleClosed(),
            contract.rate()
          ]);
          setSaleActive(Boolean(active));
          setSaleClosed(Boolean(closed));
          setRate(currentRate.toString());
          setSaleStatusKnown(true);
          setMessage("");
          return;
        } catch (error) {
          lastError = error;
        }
      }
      throw lastError ?? new Error("All Polygon Amoy RPC endpoints failed.");
    } catch (error) {
      console.error("Unable to read presale state from Polygon Amoy RPC endpoints", error);
      setSaleStatusKnown(false);
      setSaleActive(false);
      setMessage("Could not read the presale contract. The network read failed; presale status is currently unknown.");
    } finally {
      setChecking(false);
    }
  }

  async function connectWallet() {
    setMessage("");
    await open({ view: "Connect" });
  }

  async function buyTokens(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage("");
    setTxHash("");

    if (!isConnected || !walletProvider) {
      setMessage("Connect a wallet to purchase RGLM.");
      await connectWallet();
      return;
    }
    if (!saleActive || saleClosed) {
      setMessage(saleClosed
        ? "The presale has permanently closed."
        : "The presale is currently paused. Purchases are not available.");
      return;
    }
    if (!Number.isFinite(Number(amount)) || Number(amount) <= 0) {
      setMessage("Enter a valid POL amount greater than zero.");
      return;
    }

    let submittedHash = "";
    try {
      setLoading(true);
      setMessage("Check your wallet and approve the transaction if prompted...");
      const provider = new BrowserProvider(walletProvider as any);
      await ensureAmoy(provider);
      const signer = await provider.getSigner();
      const contract = new Contract(PRESALE_ADDRESS, PRESALE_ABI, signer);
      const tx = await contract.buyTokens({ value: parseEther(amount) });
      submittedHash = tx.hash;
      setTxHash(tx.hash);
      setMessage("Transaction submitted. Waiting for Polygon Amoy confirmation...");
      const receipt = await tx.wait(120000);
      if (receipt?.status === 1) {
        setMessage("Purchase confirmed. Your RGLM has been sent to your connected wallet.");
      } else {
        setMessage("The transaction did not succeed. Check the transaction on Polygon Amoy.");
      }
    } catch (error) {
      const err = error as { code?: string; shortMessage?: string; reason?: string; message?: string };
      if (submittedHash && (err.code === "TIMEOUT" || /timeout/i.test(err.message || ""))) {
        setMessage("Your transaction was submitted, but confirmation is taking longer than expected. Check its status on Polygon Amoy before trying again.");
      } else if (submittedHash) {
        setMessage("Your transaction was submitted. Check its status on Polygon Amoy before trying again.");
      } else {
        setMessage(err.shortMessage || err.reason || err.message || "Purchase could not be submitted. Check your wallet before retrying.");
      }
    } finally {
      setLoading(false);
      refreshSale();
    }
  }

  useEffect(() => {
    if (isOpen) {
      setMessage("");
      refreshSale();
    }
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[60] bg-black/75 backdrop-blur-sm flex items-center justify-center p-4"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className="relative w-full max-w-md rounded-3xl bg-[#132236] border border-white/15 p-7 shadow-2xl">
        <button
          onClick={onClose}
          aria-label="Close presale"
          className="absolute top-4 right-4 text-slate-400 hover:text-white cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>
        <div className="flex items-center gap-2 text-amber-300 text-xs font-bold uppercase tracking-widest mb-3">
          <Wallet className="w-4 h-4" /> RGLM Token Presale
        </div>
        <h3 className="font-display text-2xl text-white">Purchase Regalium</h3>
        <p className="mt-2 text-sm text-slate-300">
          Buy RGLM directly through the official presale contract on Polygon Amoy.
        </p>
        <div className="mt-5 rounded-xl bg-black/30 border border-white/10 p-4 flex items-center justify-between">
          <div>
            <p className="text-xs text-slate-400">Presale rate</p>
            <p className="text-white font-semibold">1 POL = {rate} RGLM</p>
          </div>
          <div className="text-right">
            <p className="text-xs text-slate-400">Network</p>
            <p className="text-white font-semibold">Polygon Amoy</p>
          </div>
        </div>
        <form onSubmit={buyTokens} className="mt-5 space-y-3">
          <label className="block text-xs font-semibold text-slate-300">You pay (POL)</label>
          <input
            type="number"
            min="0.000001"
            step="any"
            required
            value={amount}
            onChange={(event) => setAmount(event.target.value)}
            placeholder="Amount in POL"
            className="w-full px-4 py-3 rounded-xl bg-black/40 border border-white/15 text-white placeholder:text-slate-500 focus:outline-none focus:border-amber-400"
          />
          <div className="flex items-center justify-between text-sm">
            <span className="text-slate-400">Estimated RGLM</span>
            <span className="font-bold text-amber-300">{estimatedTokens} RGLM</span>
          </div>
          <button
            type="submit"
            disabled={loading || checking || !saleStatusKnown || !saleActive || saleClosed}
            className="w-full py-3 rounded-xl font-display font-bold bg-amber-400 text-slate-950 hover:brightness-105 transition cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading
              ? "PROCESSING..."
              : checking
                ? "CHECKING PRESALE..."
                : !saleStatusKnown
                  ? "STATUS UNAVAILABLE"
                  : saleClosed
                  ? "PRESALE CLOSED"
                  : !saleActive
                    ? "PRESALE PAUSED"
                    : "BUY RGLM"}
          </button>
        </form>
        {!isConnected ? (
          <button
            onClick={connectWallet}
            className="w-full mt-3 py-3 rounded-xl border border-white/15 text-white hover:bg-white/5 transition font-semibold text-sm cursor-pointer"
          >
            Connect wallet
          </button>
        ) : (
          <p className="mt-3 text-center text-xs text-slate-400">
            Connected: {address ? `${address.slice(0, 6)}...${address.slice(-4)}` : "Wallet connected"}
          </p>
        )}
        {message && <p role="status" className="mt-4 text-sm text-slate-300 break-words">{message}</p>}
        {txHash && (
          <a
            href={`https://amoy.polygonscan.com/tx/${txHash}`}
            target="_blank"
            rel="noreferrer"
            className="mt-2 inline-flex items-center gap-1 text-sm text-amber-300 hover:text-amber-200"
          >
            View transaction <ArrowUpRight className="w-4 h-4" />
          </a>
        )}
        <p className="mt-4 text-[11px] leading-relaxed text-slate-500">
          Purchases require the presale to be active and sufficient RGLM inventory in the contract. POL network fees apply.
        </p>
      </div>
    </div>
  );
}
