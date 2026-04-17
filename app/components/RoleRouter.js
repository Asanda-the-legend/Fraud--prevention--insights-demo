"use client";

"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";

export default function RoleRouter({ children }) {
  const { session, role, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (loading) return; // ✅ wait until auth state resolves

    if (!session) {
      router.push("/login");
      return;
    }

    if (role === "admin") {
      router.push("/admin");
    } else if (role === "investigator") {
      router.push("/investigator");
    } else if (role === "customer") {
      router.push("/customer");
    } else {
      router.push("/unauthorized");
    }
  }, [session, role, loading, router]);

  if (loading) {
    return (
      <div className="p-6">
        <p>Loading authentication...</p>
      </div>
    );
  }

  return <>{children}</>;
}
