import Footer from "@/components/Footer";
import HowItWorks from "@/components/HowItWorks";
import InsideTheDemo from "@/components/InsideTheDemo";
import SiteHeader from "@/components/SiteHeader";

const HowItWorksPage = () => {
  return (
    <div className="bg-background min-h-screen flex flex-col">
      <SiteHeader />
      <main className="flex-1">
        <section id="how" className="py-20 md:py-24 px-6 section-light">
          <div className="max-w-5xl mx-auto">
            <h1 className="text-3xl md:text-5xl font-display font-bold tracking-tight mb-6 text-foreground">
              How GridForge works
            </h1>
            <p className="text-lg text-muted-foreground max-w-3xl mb-14 leading-relaxed">
              Five short animations: how data comes in, gets checked, gets locked as a record, how a later edit is caught, and how messages are approved.
            </p>
            <HowItWorks />
          </div>
        </section>
        <InsideTheDemo id="demo" />
      </main>
      <Footer />
    </div>
  );
};

export default HowItWorksPage;