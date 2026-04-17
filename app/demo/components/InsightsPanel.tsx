"use client";

interface InsightsPanelProps {
  deviceLocation: { lat: number; lng: number };
  claimLocation: { lat: number; lng: number };
  distanceKm: number;
  movement: string;
}

export default function InsightsPanel({
  deviceLocation,
  claimLocation,
  distanceKm,
  movement,
}: InsightsPanelProps) {
  return (
    <div className="bg-[#111827] border border-[#1F2937] p-6 rounded-xl text-white space-y-4">
      <h2 className="text-2xl font-bold">Insights Panel</h2>
      <div className="space-y-2">
        <p className="text-sm text-gray-400">Device Location</p>
        <p className="text-xl font-semibold">{deviceLocation.lat}, {deviceLocation.lng}</p>

        <p className="text-sm text-gray-400">Claim Location</p>
        <p className="text-xl font-semibold">{claimLocation.lat}, {claimLocation.lng}</p>

        <p className="text-sm text-gray-400">Distance</p>
        <p className="text-xl font-semibold">{distanceKm} km</p>

        <p className="text-sm text-gray-400">Movement</p>
        <p className="text-xl font-semibold">{movement}</p>
      </div>
    </div>
  );
}
