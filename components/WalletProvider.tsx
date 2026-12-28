/*
   ____  _____ ____    _    _     ___ _   _ __  __
  |  _ \| ____/ ___|  / \  | |   |_ _| | | |  \/  |
  | |_) |  _|| |  _  / _ \ | |    | || | | | |\/| |
  |  _ <| |__| |_| |/ ___ \| |___ | || |_| | |  | |
  |_| \_\_____\____/_/   \_\_____|___|\___/|_|  |_|
  REGALIUM WEBSITE
  WALLET PROVIDER
  Provides shared wallet connection state and wallet context.
*/
"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { BrowserProvider, JsonRpcSigner } from "ethers";

type Eip1193Provider = {
  request: (args: { method: string; params?: unknown[] }) => Promise<unknown>;
  on?: (event: string, callback: (...args: unknown[]) => void) => void;
  removeListener?: (event: string, callback: (...args: unknown[]) => void) => void;
};

function getEthereum(): Eip1193Provider | undefined {
  return window.ethereum as unknown as Eip1193Provider | undefined;
}

const CHAIN_ID = "0x13882";
const CHAIN_PARAMS = {
  chainId: CHAIN_ID,
  chainName: "Polygon Amoy",
  nativeCurrency: { name: "POL", symbol: "POL", decimals: 18 },
  rpcUrls: ["https://rpc-amoy.polygon.technology/"],
  blockExplorerUrls: ["https://amoy.polygonscan.com/"]
};

type WalletState = {
  address: string;
  chainId: string;
  connecting: boolean;
  connect: () => Promise<void>;
  ensureAmoy: () => Promise<void>;
  signer: () => Promise<JsonRpcSigner>;
};

const WalletContext = createContext<WalletState | null>(null);

export function WalletProvider({ children }: { children: React.ReactNode }) {
  const [address, setAddress] = useState("");
  const [chainId, setChainId] = useState("");
  const [connecting, setConnecting] = useState(false);

  const refresh = async () => {
    const ethereum = getEthereum();
    if (!ethereum) return;

    const [accounts, chain] = await Promise.all([
      ethereum.request({ method: "eth_accounts" }) as Promise<string[]>,
      ethereum.request({ method: "eth_chainId" }) as Promise<string>
    ]);

    setAddress(accounts[0] || "");
    setChainId(chain);
  };

  useEffect(() => {
    const ethereum = getEthereum();
    if (!ethereum) return;

    const handleAccountsChanged = () => { void refresh(); };
    const handleChainChanged = () => { void refresh(); };

    void refresh();
    ethereum.on?.("accountsChanged", handleAccountsChanged);
    ethereum.on?.("chainChanged", handleChainChanged);

    return () => {
      ethereum.removeListener?.("accountsChanged", handleAccountsChanged);
      ethereum.removeListener?.("chainChanged", handleChainChanged);
    };
  }, []);

  const connect = async () => {
    const ethereum = getEthereum();
    if (!ethereum) {
      throw new Error("No wallet detected. Install MetaMask or open this site in a compatible wallet.");
    }

    setConnecting(true);
    try {
      await ethereum.request({ method: "eth_requestAccounts" });
      await refresh();
    } finally {
      setConnecting(false);
    }
  };

  const ensureAmoy = async () => {
    const ethereum = getEthereum();
    if (!ethereum) throw new Error("Connect a wallet first.");

    const current = await ethereum.request({ method: "eth_chainId" });
    if (current !== CHAIN_ID) {
      try {
        await ethereum.request({
          method: "wallet_switchEthereumChain",
          params: [{ chainId: CHAIN_ID }]
        });
      } catch (error) {
        if ((error as { code?: number }).code !== 4902) throw error;
        await ethereum.request({
          method: "wallet_addEthereumChain",
          params: [CHAIN_PARAMS]
        });
      }
    }

    await refresh();
  };

  const value = useMemo<WalletState>(() => ({
    address,
    chainId,
    connecting,
    connect,
    ensureAmoy,
    signer: async () => {
      const ethereum = getEthereum();
      if (!ethereum) throw new Error("Wallet not found.");
      return new BrowserProvider(ethereum as never).getSigner();
    }
  }), [address, chainId, connecting]);

  return (
    <WalletContext.Provider value={value}>
      {children}
    </WalletContext.Provider>
  );
}

export function useWallet() {
  const value = useContext(WalletContext);
  if (!value) throw new Error("useWallet must be used inside WalletProvider");
  return value;
}
