// context/AuditTrailContext.js
import { createContext, useContext, useState, useEffect } from "react";
import { supabaseBrowser } from "@/utils/supabaseBrowser";

const AuditTrailContext = createContext();

export function AuditTrailProvider({ children }) {
  const [logs, setLogs] = useState([]);

  useEffect(() => {
    const fetchLogs = async () => {
      const { data, error } = await supabase.from("audit_logs").select("*");
      if (!error) setLogs(data || []);
    };
    fetchLogs();
  }, []);

  // Adapted to your schema: id (uuid), action (text), imei (text),
  // performed_by (uuid), timestamp (timestamptz), user_id (uuid)
  const addLog = async ({ action, imei, performedBy, userId }) => {
    const { data, error } = await supabase.from("audit_logs").insert([
      {
        action,
        imei,
        performed_by: performedBy,
        user_id: userId,
        timestamp: new Date().toISOString(),
      },
    ]);
    if (!error && data) setLogs((prev) => [...prev, ...data]);
  };

  return (
    <AuditTrailContext.Provider value={{ logs, addLog }}>
      {children}
    </AuditTrailContext.Provider>
  );
}

export function useAuditTrail() {
  return useContext(AuditTrailContext);
}