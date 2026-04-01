import React from "react";

export default function PrivacyPage() {
  return (
    <div className="max-w-3xl mx-auto py-12 px-4">
      <h1 className="text-3xl md:text-4xl font-bold text-civic-blue mb-8 text-center">Privacy & Ethics</h1>
      <div className="bg-white rounded shadow p-6">
        <ul className="list-disc pl-6 text-lg text-gray-800 space-y-3">
          <li>No facial recognition storage</li>
          <li>No personal identity tracking</li>
          <li>Data processed locally whenever possible</li>
          <li>Alerts generated only when unusual risk patterns appear</li>
        </ul>
        <div className="mt-6 text-civic-blue font-semibold text-center">
          SirenPoles is <span className="bg-civic-blue text-white px-2 py-1 rounded">privacy-first safety technology</span>.
        </div>
      </div>
      <p className="mt-8 text-gray-600 text-center max-w-xl mx-auto">
        Our commitment: Protecting public safety <span className="font-bold">and</span> civil liberties. No personal data is stored or shared. Only risk-based alerts are sent to authorities.
      </p>
    </div>
  );
}
