import React from "react";

// Simple pole diagram using SVG
export default function PoleDiagram() {
  return (
    <svg width="160" height="320" viewBox="0 0 160 320" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-32 md:w-40">
      {/* Pole */}
      <rect x="70" y="40" width="20" height="220" rx="10" fill="#2563eb" />
      {/* Camera */}
      <rect x="60" y="20" width="40" height="24" rx="6" fill="#60a5fa" />
      <circle cx="80" cy="32" r="6" fill="#1e293b" />
      {/* Edge AI unit */}
      <rect x="60" y="80" width="40" height="24" rx="6" fill="#fbbf24" />
      {/* Connectivity */}
      <rect x="60" y="120" width="40" height="18" rx="5" fill="#38bdf8" />
      {/* Sensors */}
      <rect x="60" y="160" width="40" height="14" rx="4" fill="#a7f3d0" />
      {/* Alert transmitter */}
      <rect x="60" y="200" width="40" height="14" rx="4" fill="#f87171" />
      {/* Speaker/Light */}
      <circle cx="80" cy="250" r="10" fill="#facc15" />
      {/* Labels */}
      <text x="110" y="32" fontSize="10" fill="#2563eb">Camera</text>
      <text x="110" y="95" fontSize="10" fill="#fbbf24">Edge AI</text>
      <text x="110" y="132" fontSize="10" fill="#38bdf8">Connectivity</text>
      <text x="110" y="170" fontSize="10" fill="#059669">Sensors</text>
      <text x="110" y="210" fontSize="10" fill="#f87171">Alert Tx</text>
      <text x="110" y="255" fontSize="10" fill="#facc15">Speaker/Light</text>
    </svg>
  );
}
