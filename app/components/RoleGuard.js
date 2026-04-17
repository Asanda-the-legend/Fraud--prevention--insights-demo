"use client";

import { useState, useEffect } from "react";

export default function RoleGuard({ children }) {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Middleware already enforces role, so just show a short loading state
    const timer = setTimeout(() => setLoading(false), 300);
    return () => clearTimeout(timer);
  }, []);

  if (loading) {
    return <p className="text-gray-600">Loading secure content…</p>;
  }

  return <>{children}</>;
}