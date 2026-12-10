"use client";

import { useState } from "react";
import { Navbar } from "@/components/Navbar";
import { HeroAtiasLegacy } from "@/components/HeroAtiasLegacy";
import { WipMarquee } from "@/components/WipMarquee";
import { StatsCounter } from "@/components/StatsCounter";
import { EcosystemTabs } from "@/components/EcosystemTabs";
import { TrailerSection, PreRegisterModal, Footer } from "@/components/TrailerAndFooter";

export default function HomePage() {
  const [registerOpen, setRegisterOpen] = useState(false);

  return (
    <main className="min-h-screen">
      <Navbar onOpenRegister={() => setRegisterOpen(true)} />
      <HeroAtiasLegacy onOpenRegister={() => setRegisterOpen(true)} />
      <WipMarquee />
      <StatsCounter />
      <EcosystemTabs />
      <TrailerSection />
      <Footer />
      <PreRegisterModal open={registerOpen} onClose={() => setRegisterOpen(false)} />
    </main>
  );
}
