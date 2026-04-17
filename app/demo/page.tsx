"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import InsightsPanel from "./components/InsightsPanel";
import DecisionOutput from "./components/DecisionOutput";
import ConversionModal from "./components/ConversionModal";

const MapView = dynamic(() => import("./components/MapView"), { ssr: false });

export default function DemoPage() {
  const [imei, setImei] = useState("");
  const [deviceAddress, setDeviceAddress] = useState("");
  const [claimAddress, setClaimAddress] = useState("");
  const [verified, setVerified] = useState(false);
  const [decision, setDecision] = useState<string | null>(null);
  const [showModal, setShowModal] = useState(false);

  const handleVerify = () => {
    if (deviceAddress && claimAddress) {
      setDecision("Needs Investigation");
    } else {
      setDecision("High Risk - missing location data");
    }
    setVerified(true);
  };

  return (
    <div className="flex justify-center bg-[#0F1C2E] min-h-screen p-8">
      <div className="w-full max-w-3xl space-y-8">
        {!verified ? (
          <div className="bg-[#111827] border border-[#1F2937] p-8 rounded-xl space-y-6 text-white">
            <h1 className="text-3xl font-bold">Fraud Prevention Demo</h1>
            <div className="space-y-4">
              <input
                type="text"
                placeholder="Enter IMEI"
                value={imei}
                onChange={(e) => setImei(e.target.value)}
                className="w-full p-3 rounded bg-[#1A2F4A] text-white placeholder-gray-400"
              />
              <input
                type="text"
                placeholder="Enter Device Address"
                value={deviceAddress}
                onChange={(e) => setDeviceAddress(e.target.value)}
                className="w-full p-3 rounded bg-[#1A2F4A] text-white placeholder-gray-400"
              />
              <input
                type="text"
                placeholder="Enter Claim Address"
                value={claimAddress}
                onChange={(e) => setClaimAddress(e.target.value)}
                className="w-full p-3 rounded bg-[#1A2F4A] text-white placeholder-gray-400"
              />
            </div>
            <button
              onClick={handleVerify}
              className="bg-[#1E90FF] text-white py-3 px-6 rounded-lg font-bold hover:bg-blue-600 transition"
            >
              Verify Claim
            </button>
          </div>
        ) : (
          <div className="space-y-8">
            {deviceAddress && claimAddress && (
              <div className="bg-[#111827] border border-[#1F2937] p-6 rounded-xl">
                <MapView deviceAddress={deviceAddress} claimAddress={claimAddress} />
              </div>
            )}

            {decision && (
              <InsightsPanel
                deviceLocation={{ lat: 0, lng: 0 }}
                claimLocation={{ lat: 0, lng: 0 }}
                distanceKm={0}
                movement="Static"
              />
            )}

            {decision && <DecisionOutput decision={decision} />}

            <div className="flex justify-center">
              <button
                onClick={() => setShowModal(true)}
                className="bg-[#1E90FF] text-white py-3 px-6 rounded-lg font-bold hover:bg-blue-600 transition"
              >
                Request Pilot Deployment
              </button>
            </div>

            {showModal && <ConversionModal onClose={() => setShowModal(false)} />}
          </div>
        )}
      </div>
    </div>
  );
}
