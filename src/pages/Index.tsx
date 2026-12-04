import { useState } from "react";

import Footer from "@/components/Footer";
import HeroSection from "@/components/HeroSection";
import HowItWorks from "@/components/HowItWorks";
import HowWeFitSection from "@/components/HowWeFitSection";
import InsideTheDemo from "@/components/InsideTheDemo";
import LeadCaptureModal from "@/components/LeadCaptureModal";
import ProblemSection from "@/components/ProblemSection";
import TripleWinSection from "@/components/TripleWinSection";
import TrustLadderSection from "@/components/TrustLadderSection";
import WhoWeServeSection from "@/components/WhoWeServeSection";
import WhyItMattersSection from "@/components/WhyItMattersSection";

const Index = () => {
  const [isLeadModalOpen, setIsLeadModalOpen] = useState(false);

  return (
    <main className="bg-background min-h-screen">
      <HeroSection onLeadCaptureOpen={() => setIsLeadModalOpen(true)} />
      <section className="py-28 px-6">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl md:text-5xl font-display font-bold tracking-tight mb-6 text-foreground">
            How GridForge works
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mb-14 leading-relaxed">
            Five short animations: how readings come in, get checked, get
            sealed, how an edit is caught, and how messages are approved.
          </p>
          <HowItWorks />
        </div>
      </section>
      <InsideTheDemo />
      <ProblemSection />
      <WhyItMattersSection />
      <HowWeFitSection />
      <TrustLadderSection />
      <TripleWinSection />
      <WhoWeServeSection />
      <Footer />
      <LeadCaptureModal
        open={isLeadModalOpen}
        onOpenChange={setIsLeadModalOpen}
      />
    </main>
  );
};

export default Index;
