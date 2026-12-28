/*
   ____  _____ ____    _    _     ___ _   _ __  __
  |  _ \| ____/ ___|  / \  | |   |_ _| | | |  \/  |
  | |_) |  _|| |  _  / _ \ | |    | || | | | |\/| |
  |  _ <| |__| |_| |/ ___ \| |___ | || |_| | |  | |
  |_| \_\_____\____/_/   \_\_____|___|\___/|_|  |_|
  REGALIUM WEBSITE
  REOWN CLIENT CONFIGURATION
  Configures the client-side Reown wallet integration.
*/
import { createAppKit } from "@reown/appkit/react";
import { ethersAdapter, networks, projectId } from "@/config/reown";

const metadata = {
  name: "Regalium",
  description: "The player-powered gaming ecosystem, connected by RGLM.",
  url: typeof window !== "undefined" ? window.location.origin : "https://localhost",
  icons: [],
};

// This module is imported only by wallet/presale UI chunks, not by the
// initial page bundle. Module caching guarantees one AppKit instance.
export const appKit = createAppKit({
  adapters: [ethersAdapter],
  projectId,
  networks,
  defaultNetwork: networks[0],
  metadata,
  // Prefer universal links on mobile so installed wallets can open from
  // external browsers. Desktop users retain extension and QR-code flows.
  experimental_preferUniversalLinks: true,
  features: {
    analytics: false,
    email: false,
    socials: false,
  },
  themeMode: "dark",
  themeVariables: {
    "--w3m-accent": "#fbbf24",
    "--w3m-border-radius-master": "2px",
  },
});
