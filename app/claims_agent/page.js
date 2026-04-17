"use client";

import RoleGuard from "@/components/RoleGuard";

import ClaimsQueue from "@/components/ClaimsAgent/ClaimsQueue";
import LoadingSpinner from "@/components/LoadingSpinner";
import MapView from "@/components/MapView";

export default function ClaimsAgentPage() {
  return (
    <RoleGuard allowedRoles={["claims_agent"]}>
      <div>
        <h1>Claims Agent Dashboard</h1>
        <ClaimsQueue />
        <LoadingSpinner />
        <MapView />
      </div>
    </RoleGuard>
  );
}
