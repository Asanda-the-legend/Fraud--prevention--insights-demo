"use client";

import { useState } from "react";

export default function AssetLookup({ onResult }) {
  const [identifier, setIdentifier] = useState("");
  const [status, setStatus] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleLookup() {
    if (!identifier.trim()) {
      setStatus("❌ Missing asset identifier");
      return;
    }

    setLoading(true);
    setStatus("");

    try {
      const res = await fetch(
        `/api/lookup?identifier=${encodeURIComponent(identifier)}`
      );

      if (!res.ok) {
        throw new Error("Network response was not ok");
      }

      const data = await res.json();
      const assetObj = data?.asset || null;

      setStatus(assetObj ? "✅ Asset found" : "❌ Asset not found");
      if (onResult) onResult(assetObj);
    } catch (err) {
      console.error("🔥 Lookup failed:", err.message);
      setStatus("❌ Network error");
      if (onResult) onResult(null);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="p-6 max-w-lg mx-auto bg-white rounded shadow">
      <h2 className="text-xl font-bold mb-4">🔎 Lookup Asset</h2>

      <input
        type="text"
        placeholder="IMEI / UUID / Serial"
        value={identifier}
        onChange={(e) => setIdentifier(e.target.value)}
        className="w-full border p-2 rounded mb-4"
      />

      <button
        onClick={handleLookup}
        disabled={loading}
        className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 disabled:opacity-50"
      >
        {loading ? "Looking up..." : "Lookup Asset"}
      </button>

      {status && <p className="mt-4 font-medium">{status}</p>}
    </div>
  );
}