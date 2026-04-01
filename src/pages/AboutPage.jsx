import React from "react";

export default function AboutPage() {
  return (
    <div className="max-w-3xl mx-auto py-12 px-4">
      <h1 className="text-3xl md:text-4xl font-bold text-civic-blue mb-8 text-center">About the Project</h1>
      <div className="bg-white rounded shadow p-6 text-lg text-gray-800">
        <p className="mb-4">
          <span className="font-semibold text-civic-blue">SirenPoles</span> is a civic safety concept exploring how intelligent infrastructure could help cities respond faster to danger while maintaining public calm.
        </p>
        <p className="mb-4">
          This project is not a commercial product, but a public innovation initiative—designed to inspire new approaches to urban safety, privacy, and resilience.
        </p>
        <p>
          We believe in technology for the public good, and welcome collaboration with cities, researchers, and civic organizations.
        </p>
      </div>
    </div>
  );
}
