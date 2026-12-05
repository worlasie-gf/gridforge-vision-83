import Footer from "@/components/Footer";
import HeroSection from "@/components/HeroSection";
import PrinciplesSection from "@/components/PrinciplesSection";
import ProblemSection from "@/components/ProblemSection";
import WaysToWorkSection from "@/components/WaysToWorkSection";

const Index = () => {
  return (
    <main className="bg-background min-h-screen">
      <HeroSection />
      <ProblemSection />
      <WaysToWorkSection />
      <PrinciplesSection />
      <Footer />
    </main>
  );
};

export default Index;
