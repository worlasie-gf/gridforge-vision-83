import { useState } from "react";

import Footer from "@/components/Footer";
import HeroSection from "@/components/HeroSection";
import LeadCaptureModal from "@/components/LeadCaptureModal";
import ProblemSection from "@/components/ProblemSection";

const Index = () => {
  const [isLeadModalOpen, setIsLeadModalOpen] = useState(false);

  return (
    <main className="bg-background min-h-screen">
      <HeroSection onLeadCaptureOpen={() => setIsLeadModalOpen(true)} />
      <ProblemSection />
      <Footer />
      <LeadCaptureModal
        open={isLeadModalOpen}
        onOpenChange={setIsLeadModalOpen}
      />
    </main>
  );
};

export default Index;
