import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { PriceEstimateSection } from "@/components/PriceEstimateSection";
import { ListingsSection } from "@/components/ListingsSection";
import { ChatSection } from "@/components/ChatSection";
import { TrustSection } from "@/components/TrustSection";
import { AgentIntro } from "@/components/AgentIntro";
import { CtaBanner } from "@/components/CtaBanner";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <Hero />
        <PriceEstimateSection />
        <ListingsSection />
        <ChatSection />
        <TrustSection />
        <AgentIntro />
        <CtaBanner />
      </main>
      <Footer />
    </>
  );
}
