"use client";
import { useEffect, useState } from "react";
import { supabaseBrowser } from "@/utils/supabaseBrowser";

export default function ExecutiveMetrics() {
  const [metrics, setMetrics] = useState({ claims: 0, fraud: 0 });

  useEffect(() => {
    async function fetchMetrics() {
      const { count: claimsCount } = await supabase
        .from("claims")
        .select("*", { count: "exact", head: true });
      const { count: fraudCount } = await supabase
        .from("cases")
        .select("*", { count: "exact", head: true })
        .eq("type", "fraud");
      setMetrics({ claims: claimsCount || 0, fraud: fraudCount || 0 });
    }
    fetchMetrics();
  }, []);

  return (
    <section>
      <h2>Executive Metrics</h2>
      <p>Total Claims: {metrics.claims}</p>
      <p>Fraud Cases: {metrics.fraud}</p>
    </section>
  );
}