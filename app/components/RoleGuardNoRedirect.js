"use client";

import { useAuth } from "@/context/AuthContext";

export default function RoleGuardNoRedirect({
  children,
  allowedRoles = [],
}) {
  const { user, role, loading } = useAuth();

  if (loading || role === undefined) {
    return <p>🔄 Checking access...</p>;
  }

  if (!user) {
    return (
      <div className="bg-red-200 p-4 text-black">
        <p>⚠️ No user session found. Please log in.</p>
      </div>
    );
  }

  if (!allowedRoles.includes(role)) {
    return (
      <div className="bg-yellow-200 p-4 text-black">
        <p>⚠️ Access restricted. Your role <strong>{role}</strong> is not allowed here.</p>
      </div>
    );
  }

  return <>{children}</>;
}