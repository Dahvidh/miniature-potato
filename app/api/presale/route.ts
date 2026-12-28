/*
   ____  _____ ____    _    _     ___ _   _ __  __
  |  _ \| ____/ ___|  / \  | |   |_ _| | | |  \/  |
  | |_) |  _|| |  _  / _ \ | |    | || | | | |\/| |
  |  _ <| |__| |_| |/ ___ \| |___ | || |_| | |  | |
  |_| \_\_____\____/_/   \_\_____|___|\___/|_|  |_|
  REGALIUM WEBSITE
  PRESALE API ROUTE
  Handles server-side presale data and API responses.
*/
import { NextRequest, NextResponse } from "next/server";
import { getAddress, verifyMessage, formatEther, formatUnits } from "ethers";

export const dynamic = "force-dynamic";

const TOKEN = "0xd3e8A81FABd94ee18BC55a911346822A301A9a0b";
const PRESALE = "0x2bFC8a95276217d933103933fceA120B1306c4b6";
const ADMIN = "0x89eAaE0B14B41e5b1AB631B076c3e1cAF185a18F";
const START_BLOCK = 55870224;
const END_BLOCK = 999999999;
const PAGE_SIZE = 1000;
const MAX_PAGES = 10;
const CACHE_MS = 45_000;
const API_URL = "https://api.etherscan.io/v2/api";

type Purchase = { buyer: string; polPaid: string; rglmReceived: string; timestamp: number; blockNumber: number; txHash: string };
type ApiRow = Record<string, string>;
type ApiResponse = { status: string; message: string; result: ApiRow[] | string };
let cache: { at: number; purchases: Purchase[]; scannedTo: number } | null = null;

async function fetchAll(action: "txlist" | "tokentx", extra: Record<string, string>) {
  const apiKey = process.env.ETHERSCAN_API_KEY;
  if (!apiKey) throw new Error("Missing ETHERSCAN_API_KEY environment variable");

  const rows: ApiRow[] = [];
  for (let page = 1; page <= MAX_PAGES; page++) {
    const params = new URLSearchParams({
      chainid: "80002",
      module: "account",
      action,
      startblock: String(START_BLOCK),
      endblock: String(END_BLOCK),
      page: String(page),
      offset: String(PAGE_SIZE),
      sort: "asc",
      ...extra,
      apikey: apiKey,
    });
    const response = await fetch(`${API_URL}?${params.toString()}`, { cache: "no-store" });
    if (!response.ok) throw new Error(`Etherscan API HTTP error: ${response.status}`);
    const body = await response.json() as ApiResponse;

    if (body.status === "0") {
      if (Array.isArray(body.result) && body.result.length === 0) break;
      if (body.message?.toLowerCase().includes("no transactions found")) break;
      throw new Error(`Etherscan API error for ${action}: ${String(body.result)}`);
    }
    if (body.status !== "1" || !Array.isArray(body.result)) {
      throw new Error(`Unexpected Etherscan API response for ${action}`);
    }

    rows.push(...body.result);
    if (body.result.length < PAGE_SIZE) return rows;
  }

  if (rows.length >= PAGE_SIZE * MAX_PAGES) {
    throw new Error(`Etherscan ${action} history reached the 10,000-record page limit`);
  }
  return rows;
}

async function scanPurchases() {
  if (cache && Date.now() - cache.at < CACHE_MS) return cache;

  const [transactions, transfers] = await Promise.all([
    fetchAll("txlist", { address: PRESALE }),
    fetchAll("tokentx", { address: PRESALE, contractaddress: TOKEN }),
  ]);

  const transfersByHash = new Map<string, ApiRow[]>();
  for (const transfer of transfers) {
    if (transfer.contractAddress?.toLowerCase() !== TOKEN.toLowerCase()) continue;
    if (transfer.from?.toLowerCase() !== PRESALE.toLowerCase()) continue;
    const hash = transfer.hash?.toLowerCase();
    if (!hash) continue;
    const list = transfersByHash.get(hash) || [];
    list.push(transfer);
    transfersByHash.set(hash, list);
  }

  const purchases: Purchase[] = [];
  for (const tx of transactions) {
    const txHash = tx.hash?.toLowerCase();
    if (!txHash || tx.to?.toLowerCase() !== PRESALE.toLowerCase()) continue;
    if (tx.isError !== "0" || tx.txreceipt_status === "0") continue;

    const value = BigInt(tx.value || "0");
    if (value <= 0n) continue;
    const buyer = getAddress(tx.from);
    const matchingTransfers = (transfersByHash.get(txHash) || [])
      .filter(transfer => transfer.to?.toLowerCase() === buyer.toLowerCase());
    if (matchingTransfers.length === 0) continue;

    const decimals = Number(matchingTransfers[0].tokenDecimal || "18");
    if (!Number.isInteger(decimals) || decimals < 0 || decimals > 36) {
      throw new Error(`Invalid token decimals for transaction ${txHash}`);
    }
    const rglmRaw = matchingTransfers.reduce((sum, transfer) => sum + BigInt(transfer.value || "0"), 0n);

    purchases.push({
      buyer,
      polPaid: formatEther(value),
      rglmReceived: formatUnits(rglmRaw, decimals),
      timestamp: Number(tx.timeStamp || 0),
      blockNumber: Number(tx.blockNumber || 0),
      txHash,
    });
  }

  purchases.sort((a, b) => a.blockNumber - b.blockNumber);
  const latestBlock = Math.max(START_BLOCK, ...transactions.map(tx => Number(tx.blockNumber || 0)));
  cache = { at: Date.now(), purchases, scannedTo: latestBlock };
  return cache;
}

async function isAdminRequest(request: NextRequest) {
  const address = request.headers.get("x-admin-address");
  const timestamp = request.headers.get("x-admin-timestamp");
  const signature = request.headers.get("x-admin-signature");
  if (!address || !timestamp || !signature) return false;
  if (!/^\d{10,13}$/.test(timestamp)) return false;
  const numericTimestamp = Number(timestamp);
  const millis = timestamp.length === 10 ? numericTimestamp * 1000 : numericTimestamp;
  if (Math.abs(Date.now() - millis) > 5 * 60 * 1000) return false;
  try {
    const normalized = getAddress(address);
    if (normalized !== getAddress(ADMIN)) return false;
    const message = `Regalium Presale Dashboard Admin Access\nAddress: ${normalized}\nTimestamp: ${timestamp}`;
    return getAddress(verifyMessage(message, signature)) === getAddress(ADMIN);
  } catch {
    return false;
  }
}

export async function GET(request: NextRequest) {
  try {
    const data = await scanPurchases();
    const totalPol = data.purchases.reduce((sum, item) => sum + Number(item.polPaid), 0);
    const totalRglm = data.purchases.reduce((sum, item) => sum + Number(item.rglmReceived), 0);
    const uniqueBuyers = new Set(data.purchases.map(item => item.buyer.toLowerCase())).size;
    const stats = {
      purchaseCount: data.purchases.length,
      totalPolRaised: totalPol.toFixed(8),
      totalRglmSold: totalRglm.toFixed(8),
      uniqueBuyers,
      scannedFromBlock: START_BLOCK,
      scannedToBlock: data.scannedTo,
    };
    if (!(await isAdminRequest(request))) return NextResponse.json({ stats });
    return NextResponse.json({ stats, purchases: data.purchases });
  } catch (error) {
    console.error("Presale dashboard scan failed", error);
    return NextResponse.json({ error: "Unable to read presale history from Polygon Amoy. Please try again shortly." }, { status: 502 });
  }
}
