"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import { Navbar } from "@/components/Navbar";
import { HeroAtiasLegacy } from "@/components/HeroAtiasLegacy";
import { WipMarquee } from "@/components/WipMarquee";
import { StatsCounter } from "@/components/StatsCounter";
import { EcosystemTabs } from "@/components/EcosystemTabs";
import { TrailerSection, Footer } from "@/components/TrailerAndFooter";
const PresaleModal = dynamic(() => import("@/components/PresaleModal").then((mod) => mod.PresaleModal), { ssr: false });

export default function HomePage() {
  const [presaleOpen, setPresaleOpen] = useState(false);
  return (
    <main className="min-h-screen">
      <Navbar onOpenRegister={() => setPresaleOpen(true)} />
      <HeroAtiasLegacy onOpenRegister={() => setPresaleOpen(true)} />
      <WipMarquee />
      <StatsCounter />
      <EcosystemTabs />
      <TrailerSection />
      <Footer />
      {presaleOpen && <PresaleModal open={presaleOpen} onClose={() => setPresaleOpen(false)} />}
    </main>
  );
}
