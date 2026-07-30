import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Hero from "@/components/sections/Hero";
import TrustBar from "@/components/sections/TrustBar";
import CrisisModeDemo from "@/components/sections/CrisisModeDemo";
import BreathingSection from "@/components/sections/BreathingSection";
import HelplinesSection from "@/components/sections/HelplinesSection";
import ProblemSection from "@/components/sections/ProblemSection";
import SolutionSection from "@/components/sections/SolutionSection";
import FeaturesSection from "@/components/sections/FeaturesSection";
import ProcessSection from "@/components/sections/ProcessSection";
import UseCasesSection from "@/components/sections/UseCasesSection";
import MissionSection from "@/components/sections/MissionSection";
import ContactSection from "@/components/sections/ContactSection";
import CTASection from "@/components/sections/CTASection";

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <TrustBar />
        <CrisisModeDemo />
        <BreathingSection />
        <HelplinesSection />
        <ProblemSection />
        <SolutionSection />
        <FeaturesSection />
        <ProcessSection />
        <UseCasesSection />
        <MissionSection />
        <ContactSection />
        <CTASection />
      </main>
      <Footer />
    </>
  );
}
