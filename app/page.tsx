/*
   ____  _____ ____    _    _     ___ _   _ __  __
  |  _ \| ____/ ___|  / \  | |   |_ _| | | |  \/  |
  | |_) |  _|| |  _  / _ \ | |    | || | | | |\/| |
  |  _ <| |__| |_| |/ ___ \| |___ | || |_| | |  | |
  |_| \_\_____\____/_/   \_\_____|___|\___/|_|  |_|
  REGALIUM WEBSITE
  HOME PAGE
  Entry route for the Regalium website.
*/
import { Navbar } from "@/components/Navbar";
import { HeroAtiasLegacy } from "@/components/HeroAtiasLegacy";
import { WipMarquee } from "@/components/WipMarquee";
import { StatsCounter } from "@/components/StatsCounter";
import { EcosystemTabs } from "@/components/EcosystemTabs";
import { TrailerSection } from "@/components/TrailerSection";
import { FAQSection } from "@/components/FAQSection";
import { Footer } from "@/components/Footer";
import { PresaleProvider } from "@/components/PresaleProvider";

export default function HomePage() {
  return (
    <PresaleProvider>
      <main className="min-h-screen">
        <Navbar />
        <HeroAtiasLegacy />
        <WipMarquee />
        <StatsCounter />
        <EcosystemTabs />
        <FAQSection />
        <TrailerSection />
        <Footer />
      </main>
    </PresaleProvider>
  );
}
