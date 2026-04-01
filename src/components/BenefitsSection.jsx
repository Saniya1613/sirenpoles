import React from "react";

const benefits = [
  "Early detection of danger",
  "Silent alerts to authorities",
  "Reduced panic in crowded areas",
  "Smart city integration"
];

export default function BenefitsSection() {
  return (
    <section className="max-w-4xl mx-auto py-12 px-4">
      <h2 className="text-2xl md:text-3xl font-bold text-civic-blue mb-4">Key Benefits</h2>
      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        {benefits.map((b, i) => (
          <li key={i} className="flex items-center gap-3 bg-white rounded shadow-sm p-4 border border-blue-50">
            <span className="inline-block w-3 h-3 bg-civic-blue rounded-full" />
            <span className="text-gray-800 text-lg">{b}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
