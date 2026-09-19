import Hero from "@/components/Hero";
import WhyInstaleanesPlateform from "@/components/WhyInstaleanesPlateform";
import InstalanesTms from "@/components/InstalanesTms";
import BigChallengeSection from "@/components/SolvingBigProblem";
import IndustryUpdates from "@/components/IndustryUpdates";
import CapabilitiesSection from "@/components/CapabilitiesEnablers";
import Features from "@/components/Features";
import CtaSection from "@/components/CtaSection";

export default function Home() {
  return (
    <>
      <Hero />
      <InstalanesTms />
      <WhyInstaleanesPlateform />
      <BigChallengeSection />
      <IndustryUpdates />
      <CapabilitiesSection />
      <Features />
      <CtaSection />
    </>
  );
}
