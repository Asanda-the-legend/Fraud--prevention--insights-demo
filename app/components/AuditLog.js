"use client";

import { useEffect, useState } from "react";

export default function AuditLog() {
  const [logs, setLogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchLogs() {
      try {
        const res = await fetch("/api/audit");

        if (!res.ok) {
          throw new Error("Failed to fetch audit logs");
        }

        const data = await res.json();
        setLogs(data.logs || []);
      } catch (err) {
        console.error("Audit log fetch failed:", err);
        setError("Unable to load audit logs");
      } finally {
        setLoading(false);
      }
    }

    fetchLogs();
  }, []);

  return (
    <div className="mt-8 p-6 border rounded bg-white shadow">
      <h3 className="text-xl font-bold mb-4">📜 Audit Trail</h3>

      {loading && <p>Loading logs...</p>}
      {error && <p className="text-red-600">{error}</p>}

      {!loading && !error && logs.length === 0 && (
        <p className="text-gray-600">No audit logs yet</p>
      )}

      {!loading && logs.length > 0 && (
        <div className="overflow-x-auto">
          <table className="w-full border-collapse">
            <thead>
              <tr className="bg-gray-100 border-b">
                <th className="text-left p-2">Identifier</th>
                <th className="text-left p-2">Action</th>
                <th className="text-left p-2">Timestamp</th>
              </tr>
            </thead>
            <tbody>
              {logs.map((log) => (
                <tr key={log.id} className="border-b hover:bg-gray-50">
                  <td className="p-2">{log.identifier}</td>
                  <td className="p-2">{log.action}</td>
                  <td className="p-2">
                    {new Date(log.created_at).toLocaleString()}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}