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
}
