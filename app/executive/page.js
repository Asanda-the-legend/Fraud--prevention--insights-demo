"use client";

import RoleGuard from "@/components/RoleGuard";

import ExecutiveMetrics from "@/components/Executive/ExecutiveMetrics";
import RiskMapView from "@/components/RiskMapView";
import GeoAlert from "@/components/GeoAlert";

export default function ExecutivePage() {
  return (
    <RoleGuard allowedRoles={["executive"]}>
      <div>
        <h1>Executive Dashboard</h1>
        <ExecutiveMetrics />
        <RiskMapView />
        <GeoAlert />
      </div>
    </RoleGuard>
  );
}
