"use client";

import { createAppKit } from "@reown/appkit/react";
import { ethersAdapter, networks, projectId } from "@/config/reown";

const metadata = {
  name: "Regalium",
  description: "The player-powered gaming ecosystem, connected by RGLM.",
  url: typeof window !== "undefined" ? window.location.origin : "https://localhost",
  icons: [],
};

// Initialize once at module scope so the wallet modal is shared by the navbar and presale.
createAppKit({
  adapters: [ethersAdapter],
  projectId,
  networks,
  defaultNetwork: networks[0],
  metadata,
  features: {
    analytics: true,
    email: false,
    socials: false,
  },
  themeMode: "dark",
  themeVariables: {
    "--w3m-accent": "#fbbf24",
    "--w3m-border-radius-master": "2px",
  },
});

export function AppProviders({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
