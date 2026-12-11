"use client";
import { useMemo, useState } from "react";
import { Contract, formatEther, parseEther } from "ethers";
import { X, Wallet, ArrowUpRight, ShieldCheck } from "lucide-react";
import { useWallet } from "./WalletProvider";
const PRESALE_ADDRESS="0xfe192ee4ace2d9848adb7f2aad874619ba410492";
const ABI=["function buyTokens() payable","function saleActive() view returns (bool)","function saleClosed() view returns (bool)","function rate() view returns (uint256)","function token() view returns (address)"];
export function PresaleModal({open,onClose}:{open:boolean;onClose:()=>void}){
 const {address,chainId,connect,ensureAmoy,signer}=useWallet();const [amount,setAmount]=useState("1");const [busy,setBusy]=useState(false);const [status,setStatus]=useState("");const [error,setError]=useState("");
 const valid=useMemo(()=>/^\d+(\.\d{0,18})?$/.test(amount)&&Number(amount)>0,[amount]);
 if(!open)return null;
 const buy=async()=>{setBusy(true);setError("");setStatus("");try{if(!address)await connect();await ensureAmoy();const contract=new Contract(PRESALE_ADDRESS,ABI,await signer());const [active,closed,rate]=await Promise.all([contract.saleActive(),contract.saleClosed(),contract.rate()]);if(!active||closed)throw new Error("The RGLM presale is not currently open. Please check back later.");const value=parseEther(amount);const tx=await contract.buyTokens({value});setStatus("Transaction submitted: "+tx.hash);await tx.wait();setStatus("Purchase confirmed. Your RGLM has been sent to your wallet.");}catch(e){setError(e instanceof Error?e.message:"Purchase failed. Please try again.");}finally{setBusy(false)}};
 const estimate=valid?(Number(amount)*2).toLocaleString("en-US",{maximumFractionDigits:4}):"—";
 return <div className="fixed inset-0 z-[70] bg-black/80 backdrop-blur-md flex items-center justify-center p-4" onMouseDown={e=>{if(e.target===e.currentTarget)onClose()}}>
 <div className="relative w-full max-w-lg rounded-[28px] bg-[#171329] border border-amber-300/20 p-7 sm:p-9 shadow-2xl">
 <button onClick={onClose} aria-label="Close" className="absolute top-5 right-5 text-slate-400 hover:text-white"><X/></button>
 <div className="text-xs uppercase tracking-[.25em] text-amber-300 font-bold">Regalium token sale</div><h2 className="font-display text-3xl sm:text-4xl mt-3">Acquire <span className="text-amber-300">RGLM</span></h2>
 <p className="text-slate-300 mt-2 text-sm leading-relaxed">Join the Regalium gaming economy. Connect your wallet and purchase RGLM directly through the presale contract.</p>
 <div className="mt-7 rounded-2xl bg-black/25 border border-white/10 p-4"><div className="flex justify-between text-xs text-slate-400"><span>Network</span><span className="text-amber-200">Polygon Amoy · Testnet</span></div><div className="flex justify-between text-xs text-slate-400 mt-3"><span>Presale rate</span><span className="text-white">1 POL = 2 RGLM</span></div></div>
 <label className="block text-xs uppercase tracking-wider text-slate-400 font-bold mt-6 mb-2">You pay</label><div className="flex items-center rounded-2xl bg-black/35 border border-white/15 px-4 py-3"><input value={amount} onChange={e=>setAmount(e.target.value)} inputMode="decimal" className="min-w-0 flex-1 bg-transparent outline-none text-2xl text-white" placeholder="0.0"/><span className="font-bold text-amber-200">POL</span></div>
 <div className="flex justify-between text-sm mt-4"><span className="text-slate-400">Estimated receive</span><strong className="text-white">{estimate} RGLM</strong></div>
 <button disabled={busy||!valid} onClick={buy} className="mt-6 w-full py-4 rounded-2xl bg-gradient-to-b from-amber-300 to-amber-500 text-slate-950 font-extrabold disabled:opacity-50 flex items-center justify-center gap-2">{busy?"Processing…":address?"Buy RGLM":"Connect wallet & buy"} <ArrowUpRight size={18}/></button>
 {!address&&<button onClick={connect} className="w-full mt-3 py-3 rounded-xl border border-white/15 text-white text-sm flex justify-center gap-2"><Wallet size={16}/> Connect wallet</button>}
 {chainId&&chainId!=="0x13882"&&<p className="text-amber-200 text-xs mt-3 text-center">Your wallet will be asked to switch to Polygon Amoy.</p>}
 {error&&<p role="alert" className="mt-4 text-sm text-rose-300">{error}</p>}{status&&<p className="mt-4 text-sm text-emerald-300 break-all">{status}</p>}
 <p className="mt-5 flex items-start gap-2 text-[11px] text-slate-500 leading-relaxed"><ShieldCheck size={14} className="shrink-0"/> Transactions are executed by the connected wallet. Verify the network and contract details before approving.</p>
 </div></div>

import { useEffect, useMemo, useState } from "react";
import "@/config/reown-client";
import { BrowserProvider, Contract, JsonRpcProvider, parseEther } from "ethers";
import { useAppKit, useAppKitAccount, useAppKitProvider } from "@reown/appkit/react";
import { Wallet, X, ArrowUpRight } from "lucide-react";

const PRESALE_ADDRESS = "0xfe192ee4ace2d9848adb7f2aad874619ba410492";
const AMOY_CHAIN_ID = BigInt(80002);
const PRESALE_ABI = ["function buyTokens() external payable", "function saleActive() view returns (bool)", "function saleClosed() view returns (bool)", "function rate() view returns (uint256)"];

export function PresaleModal({ open: isOpen, onClose }: { open: boolean; onClose: () => void }) {
  const [amount, setAmount] = useState("1");
  const [saleActive, setSaleActive] = useState(false);
  const [saleClosed, setSaleClosed] = useState(false);
  const [rate, setRate] = useState("2");
  const [loading, setLoading] = useState(false);
  const [checking, setChecking] = useState(false);
  const [message, setMessage] = useState("");
  const [txHash, setTxHash] = useState("");
  const { open } = useAppKit();
  const { address, isConnected } = useAppKitAccount();
  const { walletProvider } = useAppKitProvider("eip155");
  const estimatedTokens = useMemo(() => { const value = Number(amount), tokenRate = Number(rate); return Number.isFinite(value) && value > 0 ? (value * tokenRate).toLocaleString("en-US", { maximumFractionDigits: 4 }) : "0"; }, [amount, rate]);

  async function ensureAmoy(provider: BrowserProvider) {
    if ((await provider.getNetwork()).chainId !== AMOY_CHAIN_ID) {
      try { await provider.send("wallet_switchEthereumChain", [{ chainId: "0x13882" }]); }
      catch (error) {
        if ((error as { code?: number }).code !== 4902) throw error;
        await provider.send("wallet_addEthereumChain", [{ chainId: "0x13882", chainName: "Polygon Amoy", nativeCurrency: { name: "POL", symbol: "POL", decimals: 18 }, rpcUrls: ["https://rpc-amoy.polygon.technology"], blockExplorerUrls: ["https://amoy.polygonscan.com"] }]);
      }
    }
  }
  async function refreshSale() {
    setChecking(true);
    try {
      const provider = new JsonRpcProvider("https://rpc-amoy.polygon.technology"), contract = new Contract(PRESALE_ADDRESS, PRESALE_ABI, provider);
      const [active, closed, currentRate] = await Promise.all([contract.saleActive(), contract.saleClosed(), contract.rate()]);
      setSaleActive(Boolean(active)); setSaleClosed(Boolean(closed)); setRate(currentRate.toString());
    } catch (error) { console.error("Unable to read presale state", error); setMessage("Could not read the presale contract. Confirm Polygon Amoy is available."); }
    finally { setChecking(false); }
  }
  async function connectWallet() {
    setMessage("");
    await open({ view: "Connect" });
  }
  async function buyTokens(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault(); setMessage(""); setTxHash("");
    if (!isConnected || !walletProvider) { setMessage("Connect a wallet to purchase RGLM."); await connectWallet(); return; }
    if (!saleActive || saleClosed) { setMessage(saleClosed ? "The presale has permanently closed." : "The presale is currently paused. Purchases are not available."); return; }
    if (!Number.isFinite(Number(amount)) || Number(amount) <= 0) { setMessage("Enter a valid POL amount greater than zero."); return; }
    try {
      setLoading(true);
      const provider = new BrowserProvider(walletProvider as any); await ensureAmoy(provider);
      const signer = await provider.getSigner();
      const contract = new Contract(PRESALE_ADDRESS, PRESALE_ABI, signer);
      const tx = await contract.buyTokens({ value: parseEther(amount) });
      setMessage("Transaction submitted. Waiting for confirmation...");
      const receipt = await tx.wait();
      if (receipt?.status === 1) { setTxHash(tx.hash); setMessage("Purchase confirmed. Your RGLM has been sent to your connected wallet."); }
      else setMessage("The transaction was not successful. Check the transaction on Polygon Amoy.");
    } catch (error) {
      const err = error as { shortMessage?: string; reason?: string; message?: string };
      setMessage(err.shortMessage || err.reason || err.message || "Purchase failed. Please try again.");
    } finally { setLoading(false); refreshSale(); }
  }
  useEffect(() => { if (isOpen) { setMessage(""); refreshSale(); } }, [isOpen]);
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[60] bg-black/75 backdrop-blur-sm flex items-center justify-center p-4" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose(); }}>
      <div className="relative w-full max-w-md rounded-3xl bg-[#132236] border border-white/15 p-7 shadow-2xl">
        <button onClick={onClose} aria-label="Close presale" className="absolute top-4 right-4 text-slate-400 hover:text-white cursor-pointer"><X className="w-5 h-5" /></button>
        <div className="flex items-center gap-2 text-amber-300 text-xs font-bold uppercase tracking-widest mb-3"><Wallet className="w-4 h-4" /> RGLM Token Presale</div>
        <h3 className="font-display text-2xl text-white">Purchase Regalium</h3>
        <p className="mt-2 text-sm text-slate-300">Buy RGLM directly through the official presale contract on Polygon Amoy.</p>
        <div className="mt-5 rounded-xl bg-black/30 border border-white/10 p-4 flex items-center justify-between">
          <div><p className="text-xs text-slate-400">Presale rate</p><p className="text-white font-semibold">1 POL = {rate} RGLM</p></div>
          <div className="text-right"><p className="text-xs text-slate-400">Network</p><p className="text-white font-semibold">Polygon Amoy</p></div>
        </div>
        <form onSubmit={buyTokens} className="mt-5 space-y-3">
          <label className="block text-xs font-semibold text-slate-300">You pay (POL)</label>
          <input type="number" min="0.000001" step="any" required value={amount} onChange={(event) => setAmount(event.target.value)} placeholder="Amount in POL" className="w-full px-4 py-3 rounded-xl bg-black/40 border border-white/15 text-white placeholder:text-slate-500 focus:outline-none focus:border-amber-400" />
          <div className="flex items-center justify-between text-sm"><span className="text-slate-400">Estimated RGLM</span><span className="font-bold text-amber-300">{estimatedTokens} RGLM</span></div>
          <button type="submit" disabled={loading || checking || !saleActive || saleClosed} className="w-full py-3 rounded-xl font-display font-bold bg-amber-400 text-slate-950 hover:brightness-105 transition cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed">{loading ? "PROCESSING..." : checking ? "CHECKING PRESALE..." : saleClosed ? "PRESALE CLOSED" : !saleActive ? "PRESALE PAUSED" : "BUY RGLM"}</button>
        </form>
        {!isConnected ? <button onClick={connectWallet} className="w-full mt-3 py-3 rounded-xl border border-white/15 text-white hover:bg-white/5 transition font-semibold text-sm cursor-pointer">Connect wallet</button> : <p className="mt-3 text-center text-xs text-slate-400">Connected: {address ? `${address.slice(0, 6)}...${address.slice(-4)}` : "Wallet connected"}</p>}
        {message && <p role="status" className="mt-4 text-sm text-slate-300 break-words">{message}</p>}
        {txHash && <a href={`https://amoy.polygonscan.com/tx/${txHash}`} target="_blank" rel="noreferrer" className="mt-2 inline-flex items-center gap-1 text-sm text-amber-300 hover:text-amber-200">View transaction <ArrowUpRight className="w-4 h-4" /></a>}
        <p className="mt-4 text-[11px] leading-relaxed text-slate-500">Purchases require the presale to be active and sufficient RGLM inventory in the contract. POL network fees apply.</p>
      </div>
    </div>
  );
}
