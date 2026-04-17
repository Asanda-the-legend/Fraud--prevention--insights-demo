"use client";
import { useEffect, useState } from "react";
import { supabaseBrowser } from "@/utils/supabaseBrowser";

export default function InsurerPolicies() {
  const [policies, setPolicies] = useState([]);

  useEffect(() => {
    async function fetchPolicies() {
      const { data, error } = await supabase
        .from("policies")
        .select("id,holder_email,status,premium");
      if (!error) setPolicies(data || []);
    }
    fetchPolicies();
  }, []);

  return (
    <section>
      <h2>Policy Overview</h2>
      <ul>
        {policies.map(p => (
          <li key={p.id}>
            {p.holder_email} — {p.status} — Premium: {p.premium}
          </li>
        ))}
      </ul>
    </section>
  );
}