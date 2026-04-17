"use client";
import { useEffect, useState } from "react";
import { supabaseBrowser } from "@/utils/supabaseBrowser";

export default function ClaimsQueue() {
  const [claims, setClaims] = useState([]);

  useEffect(() => {
    async function fetchClaims() {
      const { data, error } = await supabase
        .from("claims")
        .select("id,customer_email,type,status");
      if (!error) setClaims(data || []);
    }
    fetchClaims();
  }, []);

  return (
    <section>
      <h2>Claims Queue</h2>
      <ul>
        {claims.map(claim => (
          <li key={claim.id}>
            {claim.customer_email} — {claim.type} — {claim.status}
          </li>
        ))}
      </ul>
    </section>
  );
}