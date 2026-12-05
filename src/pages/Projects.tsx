import Footer from "@/components/Footer";
import ProjectsSection from "@/components/ProjectsSection";
import SiteHeader from "@/components/SiteHeader";

const Projects = () => {
  return (
    <div className="bg-background min-h-screen flex flex-col">
      <SiteHeader />
      <main className="flex-1">
        <ProjectsSection />
      </main>
      <Footer />
    </div>
  );
};

export default Projects;