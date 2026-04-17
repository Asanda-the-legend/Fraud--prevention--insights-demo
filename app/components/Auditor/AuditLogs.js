"use client";
import { useEffect, useState } from "react";
import { supabaseBrowser } from "@/utils/supabaseBrowser";

export default function AuditLogs() {
  const [logs, setLogs] = useState([]);

  useEffect(() => {
    async function fetchLogs() {
      const { data, error } = await supabase
        .from("audit_logs")
        .select("id,action,timestamp,user_email");
      if (!error) setLogs(data || []);
    }
    fetchLogs();
  }, []);

  return (
    <section>
      <h2>Audit Trail</h2>
      <ul>
        {logs.map(l => (
          <li key={l.id}>
            {l.timestamp}: {l.user_email} — {l.action}
          </li>
        ))}
      </ul>
    </section>
  );
}