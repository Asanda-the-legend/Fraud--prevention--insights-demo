"use client";
import { useEffect, useState } from "react";
import { supabaseBrowser } from "@/utils/supabaseBrowser";

export default function InvestigatorCases() {
  const [cases, setCases] = useState([]);

  useEffect(() => {
    async function fetchCases() {
      const { data, error } = await supabase
        .from("cases")
        .select("id,title,status,location");
      if (!error) setCases(data || []);
    }
    fetchCases();
  }, []);

  return (
    <section>
      <h2>Open Investigations</h2>
      <ul>
        {cases.map(c => (
          <li key={c.id}>
            {c.title} — {c.status} — {c.location}
          </li>
        ))}
      </ul>
    </section>
  );
}