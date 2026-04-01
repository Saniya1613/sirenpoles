import React, { useState } from "react";

const locations = [
  {
    name: "Busy Street",
    description: "High-traffic urban area with shops and offices.",
    coverage: "Covers crosswalks, sidewalks, and bus stops.",
    coords: { top: "40%", left: "60%" },
  },
  {
    name: "Metro Station",
    description: "Major transit hub with large crowds.",
    coverage: "Monitors entrances, ticketing, and platforms.",
    coords: { top: "65%", left: "30%" },
  },
  {
    name: "University Campus",
    description: "Open campus with students and staff.",
    coverage: "Covers main walkways and gathering spots.",
    coords: { top: "25%", left: "50%" },
  },
  {
    name: "Stadium",
    description: "Large event venue with fluctuating crowds.",
    coverage: "Covers entrances, exits, and concourses.",
    coords: { top: "55%", left: "80%" },
  },
  {
    name: "Park",
    description: "Public green space for recreation.",
    coverage: "Monitors playgrounds, paths, and open areas.",
    coords: { top: "75%", left: "45%" },
  },
];

export default function MapPage() {
  const [selected, setSelected] = useState(null);
  return (
    <div className="max-w-4xl mx-auto py-12 px-4">
      <h1 className="text-3xl md:text-4xl font-bold text-civic-blue mb-8 text-center">City Deployment Map</h1>
      <div className="relative w-full h-96 bg-blue-50 rounded-lg overflow-hidden mb-8">
        {/* Placeholder map image */}
        <div className="absolute inset-0 bg-gradient-to-br from-civic-blue/10 to-civic-blue/5" />
        {locations.map((loc, i) => (
          <button
            key={loc.name}
            className="absolute z-10"
            style={{ top: loc.coords.top, left: loc.coords.left, transform: "translate(-50%, -50%)" }}
            onClick={() => setSelected(i)}
            aria-label={loc.name}
          >
            <span className="w-6 h-6 bg-civic-blue rounded-full border-4 border-white shadow-lg block hover:scale-110 transition-transform" />
          </button>
        ))}
        {/* Coverage zone highlight */}
        {selected !== null && (
          <div
            className="absolute z-0 rounded-full bg-civic-blue/20 border-2 border-civic-blue/40 animate-pulse"
            style={{
              top: locations[selected].coords.top,
              left: locations[selected].coords.left,
              width: 120,
              height: 120,
              transform: "translate(-50%, -50%)",
            }}
          />
        )}
      </div>
      {selected !== null && (
        <div className="bg-white rounded shadow p-6 max-w-md mx-auto text-center">
          <h2 className="text-xl font-bold text-civic-blue mb-2">{locations[selected].name}</h2>
          <p className="text-gray-700 mb-1">{locations[selected].description}</p>
          <p className="text-gray-600 text-sm">{locations[selected].coverage}</p>
          <button
            className="mt-4 px-4 py-2 rounded bg-civic-blue text-white font-semibold hover:bg-civic-accent transition"
            onClick={() => setSelected(null)}
          >
            Close
          </button>
        </div>
      )}
    </div>
  );
}
