"use client";

import RoleRouter from "@/components/RoleRouter";
import RoleGuard from "@/components/RoleGuard";
import AdminUsers from "@/components/Admin/AdminUsers";
import AssetLookup from "@/components/AssetLookup";
import IMEILookup from "@/components/IMEILookup";

export default function AdminDashboardPage() {
  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Admin Dashboard</h1>

      {/* Role-based routing */}
      <RoleRouter />

      {/* Guarded content */}
      <RoleGuard>
        <div className="space-y-6">
          {/* Dashboard essentials */}
          <AdminUsers />
          <AssetLookup />
          <IMEILookup />
        </div>
      </RoleGuard>
    </div>
  );
}