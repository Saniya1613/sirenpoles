import React from "react";
import Stepper from "../components/Stepper";
import FlowDiagram from "../components/FlowDiagram";

export default function HowItWorksPage() {
  return (
    <div className="max-w-5xl mx-auto py-12 px-4">
      <h1 className="text-3xl md:text-4xl font-bold text-civic-blue mb-8 text-center">How SirenPoles Work</h1>
      <Stepper />
      <div className="mt-12">
        <FlowDiagram />
      </div>
    </div>
  );
}
