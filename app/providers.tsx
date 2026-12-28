/*
   ____  _____ ____    _    _     ___ _   _ __  __
  |  _ \| ____/ ___|  / \  | |   |_ _| | | |  \/  |
  | |_) |  _|| |  _  / _ \ | |    | || | | | |\/| |
  |  _ <| |__| |_| |/ ___ \| |___ | || |_| | |  | |
  |_| \_\_____\____/_/   \_\_____|___|\___/|_|  |_|
  REGALIUM WEBSITE
  APPLICATION PROVIDERS
  Mounts shared application-level providers.
*/
"use client";

// Initialise Reown AppKit once at the application root so its wallet
// connectors are registered before any connect button or presale modal mounts.
import "@/config/reown-client";

export function AppProviders({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
