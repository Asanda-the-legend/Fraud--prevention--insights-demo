"use client";

import { useState } from "react";
import { supabaseBrowser } from "@/utils/supabaseBrowser";

export default function IMEILookup() {
  const [imei, setImei] = useState("");
  const [result, setResult] = useState(null);
  const [status, setStatus] = useState("");

  async function handleLookup(e) {
    e.preventDefault();
    setStatus("Looking up...");
    setResult(null);

    try {
      const { data, error } = await supabaseBrowser
        .from("devices")
        .select("*")
        .eq("imei", imei);

      if (error) {
        setStatus(`❌ Error: ${error.message}`);
      } else if (data && data.length > 0) {
        setResult(data[0]);
        setStatus("✅ Device found");
      } else {
        setStatus("No device found for this IMEI");
      }
    } catch (err) {
      setStatus(`❌ Network error: ${err.message}`);
    }
  }

  return (
    <div className="p-4 border rounded">
      <h2 className="text-xl font-semibold mb-2">🔍 IMEI Lookup</h2>
      <form onSubmit={handleLookup} className="flex gap-2 mb-4">
        <input
          type="text"
          placeholder="Enter IMEI"
          value={imei}
          onChange={(e) => setImei(e.target.value)}
          className="border p-2 flex-1 rounded"
        />
        <button
          type="submit"
          className="bg-blue-600 text-white px-4 py-2 rounded"
        >
          Lookup
        </button>
      </form>

      {status && <p className="mb-2">{status}</p>}

      {result && (
        <div className="border p-2 rounded bg-gray-50">
          <p><strong>IMEI:</strong> {result.imei}</p>
          <p><strong>Type:</strong> {result.type}</p>
          <p><strong>Model:</strong> {result.model}</p>
          <p><strong>Location:</strong> {result.location}</p>
        </div>
      )}
    </div>
  );
}