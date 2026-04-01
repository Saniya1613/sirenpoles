import React from "react";
import DashboardDemo from "../components/DashboardDemo";

export default function DashboardPage() {
  return (
    <div className="max-w-6xl mx-auto py-12 px-4">
      <h1 className="text-3xl md:text-4xl font-bold text-civic-blue mb-8 text-center">Simulated Command Dashboard</h1>
      <DashboardDemo />
      <p className="mt-8 text-gray-600 text-center max-w-2xl mx-auto">
        This is a simulation to demonstrate how authorities might receive and respond to alerts from SirenPoles in real time.
      </p>
    </div>
  );
}
