import React from "react";

export default function AITechPage() {
  return (
    <div className="max-w-4xl mx-auto py-12 px-4">
      <h1 className="text-3xl md:text-4xl font-bold text-civic-blue mb-8 text-center">AI Technology</h1>
      <div className="grid gap-8 md:grid-cols-2">
        <div>
          <h2 className="text-xl font-semibold text-civic-blue mb-2">Computer Vision</h2>
          <p className="text-gray-700 mb-4">AI models process video feeds to detect objects, behaviors, and crowd patterns in real time.</p>
          <h2 className="text-xl font-semibold text-civic-blue mb-2">Behavioral Anomaly Detection</h2>
          <p className="text-gray-700 mb-4">Machine learning identifies unusual or risky behavior, such as aggression or sudden crowd movement.</p>
        </div>
        <div>
          <h2 className="text-xl font-semibold text-civic-blue mb-2">Weapon Detection Models</h2>
          <p className="text-gray-700 mb-4">Specialized models recognize potential weapons, enabling early intervention before escalation.</p>
          <h2 className="text-xl font-semibold text-civic-blue mb-2">Crowd Monitoring</h2>
          <p className="text-gray-700 mb-4">AI tracks crowd density and flow, alerting authorities to abnormal gatherings or dispersals.</p>
        </div>
      </div>
      <div className="mt-8 text-center text-civic-blue font-semibold">
        Most processing happens <span className="bg-civic-blue text-white px-2 py-1 rounded">on-edge</span> to reduce latency and protect privacy.
      </div>
    </div>
  );
}
