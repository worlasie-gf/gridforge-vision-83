import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";
import SiteHeader from "@/components/SiteHeader";

const Contact = () => {
  return (
    <div className="bg-background min-h-screen flex flex-col">
      <SiteHeader />
      <main className="flex-1">
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
};

export default Contact;