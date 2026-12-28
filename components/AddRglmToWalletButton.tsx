/*
   ____  _____ ____    _    _     ___ _   _ __  __
  |  _ \\| ____/ ___|  / \\  | |   |_ _| | | |  \\/  |
  | |_) |  _|| |  _  / _ \\ | |    | || | | | |\\/| |
  |  _ <| |__| |_| |/ ___ \\| |___ | || |_| | |  | |
  |_| \\_\\_____\\____/_/   \\_\\_____|___|\\___/|_|  |_|
  REGALIUM WEBSITE
  ADD TOKEN TO WALLET
  Requests wallet approval to import RGLM as a custom token.
*/
"use client";

import { useState } from "react";
import { useAppKit, useAppKitAccount, useAppKitProvider } from "@reown/appkit/react";
import { Plus } from "lucide-react";

const RGLM_TOKEN = {
  address: "0xd3e8A81FABd94ee18bc55a911346822A301A9a0b",
  symbol: "RGLM",
  decimals: 18,
  image: "https://miniature-potato-blue.vercel.app/regalium-logo.svg",
};

export function AddRglmToWalletButton() {
  const { open } = useAppKit();
  const { isConnected } = useAppKitAccount();
  const { walletProvider } = useAppKitProvider("eip155");
  const [status, setStatus] = useState("");
  const [busy, setBusy] = useState(false);

  async function addToken() {
    if (!isConnected) {
      await open({ view: "Connect" });
      setStatus("Connect your wallet, then select Add RGLM again.");
      return;
    }
    if (!walletProvider) {
      setStatus("Your wallet provider is not ready. Reconnect your wallet and try again.");
      return;
    }
    setBusy(true);
    setStatus("");
    try {
      const provider = walletProvider as { request: (args: { method: string; params?: unknown[] }) => Promise<unknown> };
      const chainId = await provider.request({ method: "eth_chainId" });
      if (String(chainId).toLowerCase() !== "0x13882") {
        setStatus("Switch your wallet to Polygon Amoy (chain ID 80002), then try again.");
        return;
      }
      const added = await provider.request({
        method: "wallet_watchAsset",
        params: [{ type: "ERC20", options: RGLM_TOKEN }],
      });
      setStatus(added ? "RGLM was added to your wallet." : "Your wallet did not confirm the token import.");
    } catch (error) {
      const message = error instanceof Error ? error.message : "Wallet request failed.";
      setStatus(message.includes("4001") ? "You cancelled the token import in your wallet." : "Could not add RGLM. Check your wallet and try again.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="flex flex-col items-start gap-2">
      <button
        type="button"
        onClick={() => void addToken()}
        disabled={busy}
        className="inline-flex items-center gap-3 border border-amber-300/60 px-6 py-4 text-sm font-bold uppercase tracking-wide text-amber-200 transition duration-300 hover:bg-amber-300 hover:text-[#101722] active:translate-y-1 disabled:cursor-wait disabled:opacity-60"
      >
        <Plus className="h-4 w-4" />
        {busy ? "Adding RGLM…" : "Add RGLM to wallet"}
      </button>
      {status && <p role="status" aria-live="polite" className="max-w-sm text-xs leading-relaxed text-slate-300">{status}</p>}
      <p className="max-w-sm text-[10px] leading-relaxed text-slate-500">Your wallet will ask you to approve the import. RGLM is currently on Polygon Amoy testnet.</p>
    </div>
  );
}
