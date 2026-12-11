"use client";

// WalletConnect is intentionally not initialized here. The Reown SDK is loaded
// only when a visitor opens the wallet or presale experience.
export function AppProviders({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
