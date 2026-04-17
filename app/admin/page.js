"use client";

import AdminUsers from "@/components/Admin/AdminUsers";
import RoleRouter from "@/components/RoleRouter";
import RegisterAsset from "@/components/RegisterAsset";
import IMEILookup from "@/components/IMEILookup";
import AssetLookup from "@/components/AssetLookup";
import EvidencePackUI from "@/components/EvidencePackUI";
import RoleGuard from "@/components/RoleGuard"; // ✅ simplified guard

export default function AdminPage() {
  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Admin Dashboard</h1>

      {/* Role-based routing */}
      <RoleRouter />

      {/* Guarded content */}
      <RoleGuard>
        <div className="space-y-6">
          {/* User management */}
          <AdminUsers />

          {/* Asset registration */}
          <RegisterAsset />

          {/* IMEI lookup */}
          <IMEILookup />

          {/* Asset lookup */}
          <AssetLookup />

          {/* Evidence pack UI */}
          <EvidencePackUI />
        </div>
      </RoleGuard>
    </div>
  );
}