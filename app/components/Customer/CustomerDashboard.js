"use client";
import { useEffect, useState } from "react";
import { supabaseBrowser } from "@/utils/supabaseBrowser";

export default function CustomerDashboard() {
  const [claims, setClaims] = useState([]);
  const [policies, setPolicies] = useState([]);

  useEffect(() => {
    async function fetchData() {
      // Fetch customer claims
      const { data: claimsData, error: claimsError } = await supabase
        .from("claims")
        .select("id,type,status,created_at")
        .order("created_at", { ascending: false });

      if (!claimsError) setClaims(claimsData || []);

      // Fetch customer policies
      const { data: policiesData, error: policiesError } = await supabase
        .from("policies")
        .select("id,status,premium,created_at")
        .order("created_at", { ascending: false });

      if (!policiesError) setPolicies(policiesData || []);
    }

    fetchData();
  }, []);

  return (
    <section>
      <h2>My Dashboard</h2>

      <div style={{ marginBottom: "2rem" }}>
        <h3>My Claims</h3>
        {claims.length === 0 ? (
          <p>No claims found.</p>
        ) : (
          <ul>
            {claims.map(c => (
              <li key={c.id}>
                {c.type} — {c.status} (submitted {new Date(c.created_at).toLocaleDateString()})
              </li>
            ))}
          </ul>
        )}
      </div>

      <div>
        <h3>My Policies</h3>
        {policies.length === 0 ? (
          <p>No policies found.</p>
        ) : (
          <ul>
            {policies.map(p => (
              <li key={p.id}>
                Status: {p.status} — Premium: {p.premium} (created {new Date(p.created_at).toLocaleDateString()})
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}