"use client";
import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { BrowserProvider, JsonRpcSigner } from "ethers";

declare global { interface Window { ethereum?: { request: (args: { method: string; params?: unknown[] }) => Promise<unknown>; on?: (event: string, cb: (...args: unknown[]) => void) => void; removeListener?: (event: string, cb: (...args: unknown[]) => void) => void } } }

const CHAIN_ID = "0x13882";
const CHAIN_PARAMS = { chainId: CHAIN_ID, chainName: "Polygon Amoy", nativeCurrency: { name: "POL", symbol: "POL", decimals: 18 }, rpcUrls: ["https://rpc-amoy.polygon.technology/"], blockExplorerUrls: ["https://amoy.polygonscan.com/"] };
type WalletState = { address: string; chainId: string; connecting: boolean; connect: () => Promise<void>; ensureAmoy: () => Promise<void>; signer: () => Promise<JsonRpcSigner> };
const WalletContext = createContext<WalletState | null>(null);
export function WalletProvider({ children }: { children: React.ReactNode }) {
  const [address,setAddress]=useState(""); const [chainId,setChainId]=useState(""); const [connecting,setConnecting]=useState(false);
  const refresh=async()=>{ if(!window.ethereum)return; const [accounts,chain]=await Promise.all([window.ethereum.request({method:"eth_accounts"}) as Promise<string[]>,window.ethereum.request({method:"eth_chainId"}) as Promise<string>]); setAddress(accounts[0]||""); setChainId(chain); };
  useEffect(()=>{ refresh(); const account=()=>refresh(); const chain=()=>refresh(); window.ethereum?.on?.("accountsChanged",account); window.ethereum?.on?.("chainChanged",chain); return()=>{window.ethereum?.removeListener?.("accountsChanged",account);window.ethereum?.removeListener?.("chainChanged",chain)};},[]);
  const connect=async()=>{if(!window.ethereum)throw new Error("No wallet detected. Install MetaMask or open with a compatible wallet.");setConnecting(true);try{await window.ethereum.request({method:"eth_requestAccounts"});await refresh()}finally{setConnecting(false)}};
  const ensureAmoy=async()=>{if(!window.ethereum)throw new Error("Connect a wallet first.");const current=await window.ethereum.request({method:"eth_chainId"});if(current!==CHAIN_ID){try{await window.ethereum.request({method:"wallet_switchEthereumChain",params:[{chainId:CHAIN_ID}]})}catch(e){await window.ethereum.request({method:"wallet_addEthereumChain",params:[CHAIN_PARAMS]})}}await refresh()};
  const value=useMemo(()=>({address,chainId,connecting,connect,ensureAmoy,signer:async()=>{if(!window.ethereum)throw new Error("Wallet not found");return new BrowserProvider(window.ethereum as never).getSigner()}}),[address,chainId,connecting]);
  return <WalletContext.Provider value={value}>{children}</WalletContext.Provider>;
}
export function useWallet(){const value=useContext(WalletContext);if(!value)throw new Error("useWallet must be used inside WalletProvider");return value;}
