"use client";

import React from "react";
import { generateEvidencePack } from "@/utils/evidencePack";

export default function EvidencePackUI({ role, claims, auditLogs, systemLogs }) {
  // ✅ Generate the evidence pack with safe defaults
  const pack = generateEvidencePack(role, claims, auditLogs, systemLogs);

  return (
    <div className="p-4 border rounded bg-white shadow-sm">
      <h2 className="text-lg font-semibold mb-2">Evidence Pack ({pack.role})</h2>
      <p className="text-xs text-gray-500 mb-4">Generated: {pack.timestamp}</p>

      {/* ✅ Handle empty claims gracefully */}
      {(!pack.claims || pack.claims.length === 0) && (
        <p className="text-sm text-gray-600">No claims available for {role}.</p>
      )}

      {/* ✅ Customer view */}
      {pack.role === "customer" && pack.claims.length > 0 && (
        <ul className="list-disc pl-6">
          {pack.devices.map((device, idx) => (
            <li key={idx}>Device: {device || "Unknown"}</li>
          ))}
        </ul>
      )}

      {/* ✅ Investigator view */}
      {pack.role === "investigator" && pack.claims.length > 0 && (
        <ul className="list-disc pl-6">
          {pack.riskScores.map((score, idx) => (
            <li key={idx}>Risk Score: {score ?? "N/A"}</li>
          ))}
          {pack.geolocation.map((geo, idx) => (
            <li key={idx}>Geolocation: {geo ?? "N/A"}</li>
          ))}
        </ul>
      )}

      {/* ✅ Admin view */}
      {pack.role === "admin" && (
        <div>
          <h3 className="font-semibold">Audit Logs</h3>
          {pack.auditLogs.length === 0 ? (
            <p className="text-sm text-gray-600">No audit logs available.</p>
          ) : (
            <ul className="list-disc pl-6">
              {pack.auditLogs.map((log, idx) => (
                <li key={idx}>{log}</li>
              ))}
            </ul>
          )}

          <h3 className="font-semibold mt-2">System Logs</h3>
          {pack.systemLogs.length === 0 ? (
            <p className="text-sm text-gray-600">No system logs available.</p>
          ) : (
            <ul className="list-disc pl-6">
              {pack.systemLogs.map((log, idx) => (
                <li key={idx}>{log}</li>
              ))}
            </ul>
          )}
        </div>
      )}
    </div>
  );
}
