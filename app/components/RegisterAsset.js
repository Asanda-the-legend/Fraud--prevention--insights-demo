"use client";

import { useState } from "react";

export default function RegisterAsset() {
  const [identifier, setIdentifier] = useState("");
  const [assetType, setAssetType] = useState("");
  const [description, setDescription] = useState("");
  const [status, setStatus] = useState("");
  const [locationPreview, setLocationPreview] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleRegister() {
    if (!identifier.trim()) {
      setStatus("❌ Missing asset identifier");
      return;
    }

    setLoading(true);
    setStatus("");

    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        const lat = pos.coords.latitude;
        const lon = pos.coords.longitude;

        try {
          const geoRes = await fetch(
            `https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lon}`
          );
          const geoData = await geoRes.json();
          const location = geoData.display_name || "Unknown location";

          setLocationPreview(location);

          const payload = {
            imei: identifier,
            latitude: lat,
            longitude: lon,
            location,
            assetType,
            description,
          };

          const res = await fetch("/api/register", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(payload),
          });

          const result = await res.json();

          setStatus(
            res.ok
              ? "✅ Asset registered successfully"
              : `❌ Server error: ${result.error}`
          );
        } catch (err) {
          setStatus("❌ Network error");
        } finally {
          setLoading(false);
        }
      },
      () => {
        setStatus("❌ Location access denied");
        setLoading(false);
      }
    );
  }

  return (
    <div className="p-6 max-w-lg mx-auto bg-white rounded shadow space-y-4">
      <h2 className="text-xl font-bold">📋 Register Asset</h2>

      <input
        type="text"
        placeholder="IMEI / UUID / Serial"
        value={identifier}
        onChange={(e) => setIdentifier(e.target.value)}
        className="w-full p-3 border rounded"
      />

      <input
        type="text"
        placeholder="Asset Type"
        value={assetType}
        onChange={(e) => setAssetType(e.target.value)}
        className="w-full p-3 border rounded"
      />

      <input
        type="text"
        placeholder="Description"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        className="w-full p-3 border rounded"
      />

      <button
        onClick={handleRegister}
        disabled={loading}
        className="w-full p-3 bg-blue-600 text-white rounded font-bold disabled:opacity-50"
      >
        {loading ? "Registering..." : "Register Asset"}
      </button>

      {status && <p className="font-semibold">{status}</p>}

      {locationPreview && (
        <p className="text-gray-700">📍 Location: {locationPreview}</p>
      )}
    </div>
  );
}