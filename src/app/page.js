import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import AboutMeSection from "@/components/AboutMeSection";
import MarqueeBanner from "@/components/Banner";
import ToolsSkillsSection from "@/components/ToolsSkillsSection";
import ContactSection from "@/components/ContactSection";
import EducationTrainingSection from "@/components/EducationTrainingSection";
import LatestProjectSection from "@/components/ProjectSection";
import CertificationSection from "@/components/CertificationSection";
// import AchievmentsSection from "@/components/AchievmentsSection";

export default function Home() {
  return (
    <>
      <main className="relative min-h-screen overflow-hidden bg-white">
        <Navbar />
        <HeroSection />
        <AboutMeSection />
        <MarqueeBanner />
        <ToolsSkillsSection />
        <MarqueeBanner />
        <LatestProjectSection />
      </main>
      <main className="bg-white">
        {/* <AchievmentsSection /> */}
        <CertificationSection />
      </main>
      <main className="relative min-h-screen overflow-hidden bg-white">
        <EducationTrainingSection />
        <ContactSection />
      </main>
    </>
  );
}