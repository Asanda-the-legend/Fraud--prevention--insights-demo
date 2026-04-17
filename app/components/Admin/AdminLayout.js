"use client";

import RoleGuard from "@/components/RoleGuard";

export default function AdminLayout({ children }) {
  return (
    <RoleGuard>
      <div className="min-h-screen bg-gray-50 p-6">
        <header className="mb-6 border-b pb-4">
          <h1 className="text-2xl font-bold">Admin Dashboard</h1>
          <p className="text-sm text-gray-600">
            Secure area — only users with role <code>admin</code> or <code>super_admin</code> can view this content.
          </p>
        </header>

        <main>{children}</main>
      </div>
    </RoleGuard>
  );
}