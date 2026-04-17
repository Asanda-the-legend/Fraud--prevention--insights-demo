"use client";

import RoleGuard from "@/components/RoleGuard";

import AuditLogs from "@/components/Auditor/AuditLogs";
import AuditTrailTable from "@/components/AuditTrailTable";
import RiskScore from "@/components/RiskScore";

export default function AuditorPage() {
  return (
    <RoleGuard allowedRoles={["auditor"]}>
      <div>
        <h1>Auditor Dashboard</h1>
        <AuditLogs />
        <AuditTrailTable />
        <RiskScore />
      </div>
    </RoleGuard>
  );
}
