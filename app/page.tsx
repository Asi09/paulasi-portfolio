import AboutSection from "@/components/features/AboutSection";
import ContactSection from "@/components/features/ContactSection";
import HeroSection from "@/components/features/HeroSection";
import ProjectsSection from "@/components/features/ProjectsSection";
import SkillsSection from "@/components/features/SkillsSection";
import { Footer } from "@/components/common/Footer";
import { Navbar } from "@/components/common/Navbar";

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground dark:bg-slate-950 dark:text-slate-100">
      <Navbar />
      <main className="relative overflow-hidden">
        <HeroSection />
        <AboutSection />
        <SkillsSection />
        <ProjectsSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
