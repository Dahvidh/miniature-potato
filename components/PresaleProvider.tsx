/*
   ____  _____ ____    _    _     ___ _   _ __  __
  |  _ \| ____/ ___|  / \  | |   |_ _| | | |  \/  |
  | |_) |  _|| |  _  / _ \ | |    | || | | | |\/| |
  |  _ <| |__| |_| |/ ___ \| |___ | || |_| | |  | |
  |_| \_\_____\____/_/   \_\_____|___|\___/|_|  |_|
  REGALIUM WEBSITE
  PRESALE PROVIDER
  Provides shared presale state and data access.
*/
"use client";

import { createContext, useContext, useState } from "react";
import dynamic from "next/dynamic";

const PresaleModal = dynamic(
  () => import("@/components/PresaleModal").then((mod) => mod.PresaleModal),
  { ssr: false }
);

const PresaleContext = createContext<(() => void) | null>(null);

export function PresaleProvider({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  return (
    <PresaleContext.Provider value={() => setOpen(true)}>
      {children}
      {open && <PresaleModal open={open} onClose={() => setOpen(false)} />}
    </PresaleContext.Provider>
  );
}

export function useOpenPresale() {
  const openPresale = useContext(PresaleContext);
  if (!openPresale) throw new Error("useOpenPresale must be used inside PresaleProvider");
  return openPresale;
}
