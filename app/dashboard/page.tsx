/*
   ____  _____ ____    _    _     ___ _   _ __  __
  |  _ \| ____/ ___|  / \  | |   |_ _| | | |  \/  |
  | |_) |  _|| |  _  / _ \ | |    | || | | | |\/| |
  |  _ <| |__| |_| |/ ___ \| |___ | || |_| | |  | |
  |_| \_\_____\____/_/   \_\_____|___|\___/|_|  |_|
  REGALIUM WEBSITE
  DASHBOARD PAGE
  Renders the public presale and wallet dashboard.
*/
"use client";

import { useCallback, useEffect, useState } from "react";
import { BrowserProvider } from "ethers";
import { useAppKit, useAppKitAccount, useAppKitProvider, useDisconnect } from "@reown/appkit/react";
import "@/config/reown-client";
import { ArrowLeft, Download, ExternalLink, LockKeyhole, RefreshCw, ShieldCheck, Wallet } from "lucide-react";
import Link from "next/link";

const ADMIN = "0x89eAaE0B14B41e5b1AB631B076c3e1cAF185a18F";
const TX_URL = "https://amoy.polygonscan.com/tx/";
type Stats = { purchaseCount: number; totalPolRaised: string; totalRglmSold: string; uniqueBuyers: number; scannedFromBlock: number; scannedToBlock: number };
type Purchase = { buyer: string; polPaid: string; rglmReceived: string; timestamp: number; blockNumber: number; txHash: string };

export default function DashboardPage() {
  const { open } = useAppKit();
  const { isConnected } = useAppKitAccount();
  const { walletProvider } = useAppKitProvider("eip155");
  const { disconnect } = useDisconnect();
  const [stats, setStats] = useState<Stats | null>(null);
  const [purchases, setPurchases] = useState<Purchase[]>([]);
  const [account, setAccount] = useState("");
  const [adminReady, setAdminReady] = useState(false);
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  const load = useCallback(async (headers?: Record<string, string>) => {
    setLoading(true); setError("");
    try {
      const response = await fetch("/api/presale", { cache: "no-store", headers });
      const body = await response.json();
      if (!response.ok) throw new Error(body.error || "Dashboard data could not be loaded.");
      setStats(body.stats);
      if (body.purchases) setPurchases(body.purchases);
      else { setPurchases([]); setAdminReady(false); }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Dashboard data could not be loaded.");
    } finally { setLoading(false); }
  }, []);

  useEffect(() => { void load(); }, [load]);

  async function connectAdmin() {
    setBusy(true); setError("");
    try {
      if (!isConnected || !walletProvider) {
        await open({ view: "Connect" });
        return;
      }
      const provider = new BrowserProvider(walletProvider as ConstructorParameters<typeof BrowserProvider>[0]);
      const signer = await provider.getSigner();
      const address = await signer.getAddress();
      if (address.toLowerCase() !== ADMIN.toLowerCase()) throw new Error("This wallet is not the authorised Regalium treasury wallet.");
      const timestamp = String(Date.now());
      const message = `Regalium Presale Dashboard Admin Access\nAddress: ${ADMIN}\nTimestamp: ${timestamp}`;
      const signature = await signer.signMessage(message);
      const headers = { "x-admin-address": address, "x-admin-timestamp": timestamp, "x-admin-signature": signature };
      const response = await fetch("/api/presale", { cache: "no-store", headers });
      const body = await response.json();
      if (!response.ok || !body.purchases) throw new Error(body.error || "Admin verification failed.");
      setAccount(address); setStats(body.stats); setPurchases(body.purchases); setAdminReady(true);
    } catch (err) {
      setAdminReady(false); setPurchases([]);
      setError(err instanceof Error ? err.message : "Admin verification was not completed.");
    } finally { setBusy(false); }
  }

  async function disconnectWallet() {
    setBusy(true); setError("");
    try {
      await disconnect();
      setAdminReady(false);
      setAccount("");
      setPurchases([]);
      await load();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Wallet could not be disconnected.");
    } finally {
      setBusy(false);
    }
  }

  async function refresh() {
    if (adminReady && isConnected && walletProvider) return connectAdmin();
    return load();
  }

  function exportCsv() {
    if (!adminReady) return;
    const rows = [["Buyer wallet", "POL paid", "RGLM received", "Timestamp (UTC)", "Block", "Transaction hash"]];
    for (const item of purchases) rows.push([
      item.buyer, item.polPaid, item.rglmReceived,
      new Date(item.timestamp * 1000).toISOString(), String(item.blockNumber), item.txHash
    ]);
    const csv = rows.map(row => row.map(value => `"${String(value).replace(/"/g, '""')}"`).join(",")).join("\n");
    const url = URL.createObjectURL(new Blob([csv], { type: "text/csv;charset=utf-8;" }));
    const anchor = document.createElement("a"); anchor.href = url; anchor.download = "regalium-presale-transactions.csv"; anchor.click();
    URL.revokeObjectURL(url);
  }

  return (
    <main className="min-h-screen bg-[#0B131E] text-white">
      <div className="mx-auto max-w-6xl px-5 py-8 sm:px-8 sm:py-12">
        <Link href="/" className="inline-flex items-center gap-2 text-sm text-slate-400 hover:text-amber-300"><ArrowLeft size={16}/> Back to Regalium</Link>
        <div className="mt-10 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[.25em] text-amber-300">Polygon Amoy · RGLM</p>
            <h1 className="mt-3 font-display text-4xl font-semibold tracking-tight sm:text-5xl">Presale dashboard</h1>
            <p className="mt-3 max-w-xl text-sm leading-6 text-slate-400">Verified purchase activity read directly from the Regalium token and presale contracts.</p>
          </div>
          <button onClick={() => void refresh()} disabled={loading || busy} className="inline-flex items-center justify-center gap-2 border border-white/15 px-4 py-3 text-sm text-slate-200 hover:border-amber-300/50 disabled:opacity-50"><RefreshCw size={16} className={loading ? "animate-spin" : ""}/> Refresh data</button>
        </div>

        <section className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {[
            ["RGLM sold", stats ? Number(stats.totalRglmSold).toLocaleString("en-US", { maximumFractionDigits: 8 }) : "—", "Total confirmed token transfers"],
            ["POL raised", stats ? Number(stats.totalPolRaised).toLocaleString("en-US", { maximumFractionDigits: 8 }) : "—", "Excludes network fees"],
            ["Purchases", stats ? String(stats.purchaseCount) : "—", "Successful presale transactions"],
            ["Unique buyers", stats ? String(stats.uniqueBuyers) : "—", "Distinct purchasing wallets"],
          ].map(([label, value, note]) => <div key={label} className="border border-white/10 bg-[#101D2B] p-5"><p className="text-xs uppercase tracking-widest text-slate-400">{label}</p><p className="mt-4 break-all font-display text-3xl font-semibold text-amber-200">{loading && !stats ? "…" : value}</p><p className="mt-2 text-xs text-slate-500">{note}</p></div>)}
        </section>

        <section className="mt-10 border-y border-white/10 py-7">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-start gap-3">
              <div className="mt-1 text-amber-300"><LockKeyhole size={20}/></div>
              <div><h2 className="font-display text-xl font-semibold">Administrator access</h2><p className="mt-1 max-w-2xl text-sm text-slate-400">Detailed buyer records are restricted to the authorised treasury wallet. Connect from MetaMask or another supported wallet app, then sign a one-time verification message. Your private key is never shared.</p></div>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              {!adminReady ? <button onClick={() => void connectAdmin()} disabled={busy} className="inline-flex shrink-0 items-center justify-center gap-2 bg-amber-300 px-5 py-3 text-sm font-semibold text-slate-950 hover:bg-amber-200 disabled:opacity-50"><Wallet size={16}/>{busy ? "CONNECTING…" : isConnected ? "Sign admin verification" : "Connect admin wallet"}</button> :
                <><span className="inline-flex items-center gap-2 text-xs text-emerald-300"><ShieldCheck size={16}/> Admin verified</span><button onClick={exportCsv} className="inline-flex items-center gap-2 border border-amber-300/40 px-4 py-3 text-sm text-amber-200 hover:bg-amber-300/10"><Download size={16}/> Export CSV</button></>}
              {isConnected && <button onClick={() => void disconnectWallet()} disabled={busy} className="inline-flex shrink-0 items-center justify-center gap-2 border border-white/20 px-4 py-3 text-sm text-slate-300 hover:border-red-300/50 hover:text-red-200 disabled:opacity-50">{busy ? "PLEASE WAIT…" : "Disconnect wallet"}</button>}
            </div>
          </div>
          {adminReady && <p className="mt-3 break-all text-xs text-slate-500">Authorised: {account}</p>}
        </section>

        {error && <p role="alert" className="mt-6 border border-red-400/30 bg-red-400/5 p-4 text-sm text-red-200">{error}</p>}

        {adminReady && <section className="mt-8">
          <div className="mb-4 flex items-center justify-between"><h2 className="font-display text-2xl font-semibold">Purchase records</h2><span className="text-xs text-slate-500">{purchases.length} records</span></div>
          {purchases.length === 0 ? <p className="border border-white/10 p-6 text-sm text-slate-400">No qualifying presale purchases were found in the scanned range.</p> :
            <div className="overflow-x-auto border border-white/10"><table className="w-full min-w-[850px] text-left text-sm"><thead className="bg-white/5 text-xs uppercase tracking-wider text-slate-400"><tr>{["Buyer", "POL paid", "RGLM received", "Date (UTC)", "Transaction"].map(x => <th key={x} className="px-4 py-4 font-medium">{x}</th>)}</tr></thead><tbody>{purchases.map(item => <tr key={item.txHash} className="border-t border-white/10"><td className="px-4 py-4 font-mono text-xs text-slate-300">{item.buyer}</td><td className="px-4 py-4 tabular-nums">{item.polPaid}</td><td className="px-4 py-4 tabular-nums text-amber-200">{item.rglmReceived}</td><td className="px-4 py-4 text-xs text-slate-400">{new Date(item.timestamp * 1000).toLocaleString("en-GB", { timeZone: "UTC", dateStyle: "medium", timeStyle: "short" })}</td><td className="px-4 py-4"><a href={TX_URL + item.txHash} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-amber-300 hover:text-amber-200">View <ExternalLink size={13}/></a></td></tr>)}</tbody></table></div>}
        </section>}

        <p className="mt-10 text-xs leading-5 text-slate-600">History scan starts at block 55,870,224. Public totals are read-only. Blockchain transactions and wallet addresses remain publicly visible on Polygon Amoy; administrator verification restricts access through this dashboard, not visibility on the blockchain explorer.</p>
      </div>
    </main>
  );
}
