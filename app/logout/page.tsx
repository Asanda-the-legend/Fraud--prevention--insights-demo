"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { supabaseBrowser } from "@/utils/supabaseBrowser";

export default function LogoutPage() {
  const router = useRouter();

  useEffect(() => {
    const doLogout = async () => {
      const { error } = await supabaseBrowser.auth.signOut();

      if (error) {
        console.error("❌ Logout failed:", error.message);
      }

      // ✅ Redirect to login after logout
      router.push("/login");
    };

    doLogout();
  }, [router]);

  return (
    <div className="flex items-center justify-center min-h-screen">
      <p className="text-lg font-medium">Logging you out...</p>
    </div>
  );
}