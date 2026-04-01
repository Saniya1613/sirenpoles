import React, { useState } from "react";

const mockAlerts = [
  {
    id: 1,
    time: "14:03",
    location: "Metro Entrance",
    type: "Suspicious object detected",
    risk: "Medium",
  },
  {
    id: 2,
    time: "14:12",
    location: "Public Square",
    type: "Aggressive behavior detected",
    risk: "High",
  },
  {
    id: 3,
    time: "14:18",
    location: "Park Gate",
    type: "Potential weapon detected",
    risk: "Critical",
  },
];

const riskColors = {
  Low: "bg-green-100 text-green-700",
  Medium: "bg-yellow-100 text-yellow-700",
  High: "bg-orange-100 text-orange-700",
  Critical: "bg-red-100 text-red-700",
};

export default function DashboardDemo() {
  const [alerts] = useState(mockAlerts);

  return (
    <div className="grid md:grid-cols-3 gap-8">
      {/* Live Camera Feed Placeholder */}
      <div className="bg-gray-100 rounded-lg shadow p-4 flex flex-col items-center">
        <div className="w-full h-40 bg-gray-300 rounded mb-2 flex items-center justify-center text-gray-500 text-lg">
          Live Camera Feed
        </div>
        <div className="text-gray-600 text-sm">(Simulated)</div>
      </div>
      {/* Alert Notification Panel */}
      <div className="bg-white rounded-lg shadow p-4 col-span-2">
        <h2 className="text-xl font-semibold text-civic-blue mb-4">Alert Notifications</h2>
        <ul className="space-y-4">
          {alerts.map(alert => (
            <li key={alert.id} className="flex items-center gap-4 border-b pb-2">
              <span className={`px-3 py-1 rounded text-xs font-bold ${riskColors[alert.risk]}`}>{alert.risk}</span>
              <span className="font-medium text-gray-800">{alert.type}</span>
              <span className="text-gray-500 text-sm ml-auto">{alert.location} • {alert.time}</span>
            </li>
          ))}
        </ul>
      </div>
      {/* Detected Incidents List */}
      <div className="bg-white rounded-lg shadow p-4 md:col-span-3 mt-8">
        <h2 className="text-lg font-semibold text-civic-blue mb-2">Detected Incidents Timeline</h2>
        <ol className="relative border-l-2 border-civic-blue ml-4">
          {alerts.map((alert, idx) => (
            <li key={alert.id} className="mb-6 ml-6">
              <span className={`absolute -left-4 flex items-center justify-center w-7 h-7 rounded-full font-bold text-sm border-4 border-white shadow ${riskColors[alert.risk]}`}>
                {idx + 1}
              </span>
              <div className="text-gray-800 font-medium">{alert.type}</div>
              <div className="text-gray-500 text-sm">{alert.location} • {alert.time}</div>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}
