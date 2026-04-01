import React from "react";
import PoleDiagram from "../components/PoleDiagram";

export default function HardwarePage() {
  return (
    <div className="max-w-5xl mx-auto py-12 px-4">
      <h1 className="text-3xl md:text-4xl font-bold text-civic-blue mb-8 text-center">Hardware Architecture</h1>
      <div className="mb-10 flex flex-col md:flex-row gap-8 items-center">
        <PoleDiagram />
        <div className="flex-1">
          <ul className="list-disc pl-6 text-lg text-gray-800">
            <li>AI-enabled surveillance camera</li>
            <li>Edge AI processing unit</li>
            <li>Connectivity module (5G / LTE / fiber)</li>
            <li>Environmental sensors (optional)</li>
            <li>Secure alert transmitter</li>
            <li>Optional speaker or indicator light</li>
          </ul>
        </div>
      </div>
      <p className="text-gray-700 text-lg max-w-2xl mx-auto">
        Each SirenPole processes data locally, using edge AI to analyze video and sensor input in real time. Only when a risk is detected is a secure, privacy-preserving alert sent to authorities—ensuring fast response and minimal data transmission.
      </p>
    </div>
  );
}
