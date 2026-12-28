// ============================================================
// REGALIUM WEBSITE — REOWN CONFIGURATION
// Central configuration for the Reown wallet connection setup.
// ============================================================
import { EthersAdapter } from "@reown/appkit-adapter-ethers";
import { polygonAmoy } from "@reown/appkit/networks";
import type { AppKitNetwork } from "@reown/appkit/networks";

// Reown Project IDs are public client identifiers, not private API secrets.
export const projectId = "79700e718d45794e82a5e8f740eb7005";
export const networks = [polygonAmoy] as [AppKitNetwork, ...AppKitNetwork[]];
export const ethersAdapter = new EthersAdapter();
