"use client";

import { useEffect, useState } from "react";
import { supabaseBrowser } from "@/utils/supabaseBrowser";

export default function RiskScore({ claimId }) {
  const [score, setScore] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!claimId) return;

    const fetchScore = async () => {
      const { data, error } = await supabase
        .from("risk_scores")
        .select("risk_score")
        .eq("claim_id", claimId)
        .order("generated_at", { ascending: false })
        .limit(1);

      if (!error && data?.length > 0) {
        setScore(data[0].risk_score);
      }

      setLoading(false);
    };

    fetchScore();
  }, [claimId]);

  if (loading) {
    return <p className="text-gray-500">Loading risk score...</p>;
  }

  if (score === null) {
    return <p className="text-gray-500">No risk score available yet.</p>;
  }

  const riskColor =
    score >= 0.7 ? "bg-red-600" : score >= 0.4 ? "bg-yellow-500" : "bg-green-600";

  return (
    <div className="p-4 bg-white rounded shadow">
      <h3 className="font-bold mb-2">Risk Score</h3>

      <div className="flex items-center space-x-4">
        <div className={`h-4 w-32 rounded ${riskColor}`} />
        <span>{(score * 100).toFixed(0)}%</span>
      </div>
    </div>
  );
}