import React from "react";
import HeroSection from "../components/HeroSection";
import ProblemSection from "../components/ProblemSection";
import IdeaSection from "../components/IdeaSection";
import BenefitsSection from "../components/BenefitsSection";

export default function Home() {
  return (
    <>
      <HeroSection />
      <ProblemSection />
      <IdeaSection />
      <BenefitsSection />
    </>
  );
}
