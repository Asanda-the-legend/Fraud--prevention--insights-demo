"use client";

import RoleGuard from "@/components/RoleGuard";

import InsurerPolicies from "@/components/Insurer/InsurerPolicies";
import GoogleMapWithGeofence from "@/components/GoogleMapWithGeofence";
import GoogleMapView from "@/components/GoogleMapView";

export default function InsurerPage() {
  const defaultCenter = { lat: -26.2041, lng: 28.0473 }; // ✅ Johannesburg coords
  const defaultRadius = 1000; // meters

  return (
    <RoleGuard allowedRoles={["insurer"]}>
      <div>
        <h1>Insurer Dashboard</h1>
        <InsurerPolicies />
        <GoogleMapWithGeofence center={defaultCenter} radius={defaultRadius} />
        <GoogleMapView center={defaultCenter} />
      </div>
    </RoleGuard>
  );
}
