"use client";

import { useEffect, useRef } from "react";
import { useAppKit, useAppKitAccount } from "@reown/appkit/react";
import "@/config/reown-client";
import { appKit } from "@/config/reown-client";

export function WalletConnectControl() {
  const { open } = useAppKit();
  const { address, isConnected } = useAppKitAccount();
  const opened = useRef(false);

  useEffect(() => {
    if (!opened.current) {
      opened.current = true;
      void open({ view: "Connect" });
    }
  }, [open]);

  return (
    <button onClick={() => void open({ view: "Connect" })} className="px-5 py-2.5 rounded-xl font-display text-sm tracking-wide bg-gradient-to-b from-amber-300 to-amber-500 text-slate-950 font-bold shadow-[0_4px_0_#b45309] active:translate-y-0.5 hover:brightness-105 transition cursor-pointer">
      {isConnected && address ? `${address.slice(0, 6)}…${address.slice(-4)}` : "Connect wallet"}
    </button>
  );
}
