import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";
import HeroSection from "@/components/HeroSection";
import HowItWorks from "@/components/HowItWorks";
import InsideTheDemo from "@/components/InsideTheDemo";
import PrinciplesSection from "@/components/PrinciplesSection";
import ProblemSection from "@/components/ProblemSection";
import ProjectsSection from "@/components/ProjectsSection";
import WaysToWorkSection from "@/components/WaysToWorkSection";

const Index = () => {
  return (
    <main className="bg-background min-h-screen">
      <HeroSection />
      <ProblemSection />
      <WaysToWorkSection />
      <section id="how" className="py-28 px-6 section-light">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl md:text-5xl font-display font-bold tracking-tight mb-6 text-foreground">
            How GridForge works
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mb-14 leading-relaxed">
            Five short animations: how data comes in, gets checked, gets locked as a record, how a later edit is caught, and how messages are approved.
          </p>
          <HowItWorks />
        </div>
      </section>
      <InsideTheDemo id="demo" />
      <ProjectsSection />
      <PrinciplesSection />
      <ContactSection />
      <Footer />
    </main>
  );
};

export default Index;
