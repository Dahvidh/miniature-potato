import { NextRequest, NextResponse } from "next/server";
import { unstable_cache } from "next/cache";
import { Contract, Interface, JsonRpcProvider, getAddress, id, recoverMessageAddress, zeroPadValue, formatEther, formatUnits } from "ethers";

export const dynamic = "force-dynamic";

const RPC_URL = process.env.POLYGON_AMOY_RPC_URL || "https://rpc-amoy.polygon.technology";
const TOKEN = "0xd3e8A81FABd94ee18BC55a911346822A301A9a0b";
const PRESALE = "0x2bFC8a95276217d933103933fceA120B1306c4b6";
const ADMIN = "0x89eAaE0B14B41e5b1AB631B076c3e1cAF185a18F";
const START_BLOCK = 55870224;
const CHUNK_SIZE = 1500;
const CACHE_MS = 45_000;
const transferTopic = id("Transfer(address,address,uint256)");
const tokenInterface = new Interface(["event Transfer(address indexed from,address indexed to,uint256 value)"]);

type Purchase = { buyer: string; polPaid: string; rglmReceived: string; timestamp: number; blockNumber: number; txHash: string };
let cache: { at: number; purchases: Purchase[]; scannedTo: number } | null = null;

async function scanPurchases() {
  if (cache && Date.now() - cache.at < CACHE_MS) return cache;
  const provider = new JsonRpcProvider(RPC_URL, { name: "polygon-amoy", chainId: 80002 }, { staticNetwork: true });
  const latest = await provider.getBlockNumber();
  const fromTopic = zeroPadValue(getAddress(PRESALE), 32);
  const logs = [];
  for (let from = START_BLOCK; from <= latest; from += CHUNK_SIZE) {
    const to = Math.min(from + CHUNK_SIZE - 1, latest);
    const batch = await provider.getLogs({
      address: TOKEN,
      fromBlock: from,
      toBlock: to,
      topics: [transferTopic, fromTopic],
    });
    logs.push(...batch);
  }

  const grouped = new Map<string, { buyer: string; rglmRaw: bigint; blockNumber: number }>();
  for (const log of logs) {
    const parsed = tokenInterface.parseLog(log);
    if (!parsed) continue;
    const buyer = getAddress(parsed.args.to as string);
    const hash = log.transactionHash.toLowerCase();
    const current = grouped.get(hash) || { buyer, rglmRaw: 0n, blockNumber: log.blockNumber };
    current.rglmRaw += parsed.args.value as bigint;
    grouped.set(hash, current);
  }

  const entries = [...grouped.entries()];
  const purchases: Purchase[] = [];
  const concurrency = 6;
  for (let i = 0; i < entries.length; i += concurrency) {
    const batch = entries.slice(i, i + concurrency);
    const verified = await Promise.all(batch.map(async ([txHash, item]) => {
      const [tx, receipt, block] = await Promise.all([
        provider.getTransaction(txHash),
        provider.getTransactionReceipt(txHash),
        provider.getBlock(item.blockNumber),
      ]);
      if (!tx || !receipt || receipt.status !== 1 || !tx.to || getAddress(tx.to) !== getAddress(PRESALE) || tx.value <= 0n) return null;
      return {
        buyer: getAddress(tx.from),
        polPaid: formatEther(tx.value),
        rglmReceived: formatUnits(item.rglmRaw, 18),
        timestamp: block?.timestamp || 0,
        blockNumber: item.blockNumber,
        txHash,
      } satisfies Purchase;
    }));
    purchases.push(...verified.filter((item): item is Purchase => item !== null));
  }
  purchases.sort((a, b) => a.blockNumber - b.blockNumber);
  cache = { at: Date.now(), purchases, scannedTo: latest };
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
    return getAddress(await recoverMessageAddress(message, signature)) === getAddress(ADMIN);
  } catch {
    return false;
  }
}

export async function GET(request: NextRequest) {
  try {
    const data = await getCachedScan();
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
