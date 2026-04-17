"use client";

import RoleGuard from "@/components/RoleGuard";
import CustomerDashboard from "@/components/Customer/CustomerDashboard";
import SirenTest from "@/components/SirenTest";
import DemoMapView from "@/components/DemoMapView"; // ✅ corrected import

export default function CustomerPage() {
  return (
    <RoleGuard allowedRoles={["customer"]}>
      <div className="p-6">
        <h1 className="text-2xl font-bold mb-4">Customer Dashboard</h1>
        <CustomerDashboard />
        <div className="mt-6">
          <SirenTest />
        </div>
        <div className="mt-6">
          <DemoMapView /> {/* ✅ correct component */}
        </div>
      </div>
    </RoleGuard>
  );
}