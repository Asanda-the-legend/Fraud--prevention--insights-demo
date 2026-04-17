"use client";

import { useState, useCallback } from "react";
import DemoMapView from "./DemoMapView";

export default function DemoScenarioController() {
  const [claims, setClaims] = useState([
    {
      id: 1,
      device: "IMEI123",
      riskScore: 50,
      status: "Pending",
      lat: -26.2041,
      lng: 28.0473,
    },
  ]);

  const triggerStolenPhoneScenario = useCallback(() => {
    setClaims((prev) => [
      ...prev,
      {
        id: crypto.randomUUID(),
        device: "IMEI789",
        riskScore: 95,
        status: "Stolen",
        lat: -26.3,
        lng: 28.1,
      },
    ]);
  }, []);

  const triggerHotspotScenario = useCallback(() => {
    const hotspotClaims = [
      {
        id: crypto.randomUUID(),
        device: "IMEI555",
        riskScore: 80,
        status: "Investigating",
        lat: -33.9249,
        lng: 18.4241,
      },
      {
        id: crypto.randomUUID(),
        device: "IMEI556",
        riskScore: 85,
        status: "Investigating",
        lat: -33.925,
        lng: 18.4242,
      },
      {
        id: crypto.randomUUID(),
        device: "IMEI557",
        riskScore: 90,
        status: "Investigating",
        lat: -33.9251,
        lng: 18.4243,
      },
    ];

    setClaims((prev) => [...prev, ...hotspotClaims]);
  }, []);

  const triggerGeofenceBreach = useCallback(() => {
    setClaims((prev) => [
      ...prev,
      {
        id: crypto.randomUUID(),
        device: "IMEI999",
        riskScore: 70,
        status: "Breach",
        lat: -26.4,
        lng: 28.2,
      },
    ]);
  }, []);

  return (
    <div>
      <div className="flex space-x-4 mb-4">
        <button
          onClick={triggerStolenPhoneScenario}
          className="bg-red-600 text-white px-4 py-2 rounded"
        >
          Trigger Stolen Phone
        </button>

        <button
          onClick={triggerHotspotScenario}
          className="bg-orange-600 text-white px-4 py-2 rounded"
        >
          Trigger Hotspot
        </button>

        <button
          onClick={triggerGeofenceBreach}
          className="bg-yellow-600 text-black px-4 py-2 rounded"
        >
          Trigger Geofence Breach
        </button>
      </div>

      <DemoMapView claims={claims} />
    </div>
  );
}