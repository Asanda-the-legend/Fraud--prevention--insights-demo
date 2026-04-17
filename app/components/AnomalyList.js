"use client";

import { useEffect, useState } from "react";
import { supabaseBrowser } from "@/utils/supabaseBrowser";

export default function AnomalyList({ claimId }) {
  const [anomalies, setAnomalies] = useState([]);

  useEffect(() => {
    if (!claimId) return;

    const fetchAnomalies = async () => {
      const { data, error } = await supabase
        .from("anomalies")
        .select("*")
        .eq("claim_id", claimId)
        .order("detected_at", { ascending: false });

      if (!error) setAnomalies(data || []);
    };

    fetchAnomalies();
  }, [claimId]);

  return (
    <div className="p-4 bg-yellow-50 rounded">
      <h3 className="font-bold mb-2">Anomalies</h3>

      {anomalies.length === 0 && (
        <p className="text-gray-600">No anomalies detected.</p>
      )}

      <ul className="space-y-3">
        {anomalies.map((a) => (
          <li key={a.id} className="p-3 bg-white rounded shadow-sm">
            <strong>{a.anomaly_type}</strong> <span>(score: {a.score})</span>

            <div className="text-sm text-gray-700 mt-1">
              Details: {typeof a.details === "object"
                ? JSON.stringify(a.details)
                : a.details}
            </div>

            <div className="text-xs text-gray-500 mt-1">
              Detected: {new Date(a.detected_at).toLocaleString()}
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}