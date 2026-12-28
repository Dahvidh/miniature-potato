/*
   ____  _____ ____    _    _     ___ _   _ __  __
  |  _ \| ____/ ___|  / \  | |   |_ _| | | |  \/  |
  | |_) |  _|| |  _  / _ \ | |    | || | | | |\/| |
  |  _ <| |__| |_| |/ ___ \| |___ | || |_| | |  | |
  |_| \_\_____\____/_/   \_\_____|___|\___/|_|  |_|
  REGALIUM WEBSITE
  WALLET CONNECTION CONTROL
  Renders wallet connection and account controls.
*/
"use client";

import { useState } from "react";
import { useAppKit, useAppKitAccount, useDisconnect } from "@reown/appkit/react";
import "@/config/reown-client";

export function WalletConnectControl() {
  const { open } = useAppKit();
  const { address, isConnected } = useAppKitAccount();
  const { disconnect } = useDisconnect();
  const [disconnecting, setDisconnecting] = useState(false);

  async function handleDisconnect() {
    if (disconnecting) return;
    setDisconnecting(true);
    try {
      await disconnect();
    } catch (error) {
      console.error("Unable to disconnect wallet", error);
    } finally {
      setDisconnecting(false);
    }
  }

  if (isConnected && address) {
    return (
      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={() => void open({ view: "Account" })}
          className="px-3 py-2.5 rounded-xl border border-amber-300/40 bg-amber-300/10 text-amber-100 text-xs sm:text-sm font-bold"
          aria-label="Open connected wallet account"
        >
          {address.slice(0, 6)}…{address.slice(-4)}
        </button>
        <button
          type="button"
          onClick={handleDisconnect}
          disabled={disconnecting}
          className="px-3 py-2.5 rounded-xl border border-white/15 text-slate-200 text-xs sm:text-sm font-semibold hover:bg-white/10 transition disabled:opacity-50"
        >
          {disconnecting ? "Disconnecting…" : "Disconnect"}
        </button>
      </div>
    );
  }

  return (
    <button
      type="button"
      onClick={() => void open({ view: "Connect" })}
      className="px-5 py-2.5 rounded-xl font-display text-sm tracking-wide bg-gradient-to-b from-amber-300 to-amber-500 text-slate-950 font-bold shadow-[0_4px_0_#b45309] active:translate-y-0.5 hover:brightness-105 transition cursor-pointer"
    >
      Connect wallet
    </button>
  );
}
