"use client";

import { useEffect, useState } from "react";
import { supabaseBrowser } from "@/utils/supabaseBrowser";
import type { User } from "@supabase/supabase-js";

export default function DebugJWTPage() {
  // ✅ Explicitly type state as User | null
  const [user, setUser] = useState<User | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchUser = async () => {
      const { data, error } = await supabaseBrowser.auth.getUser();
      if (error) {
        setError(error.message);
      } else {
        setUser(data.user);
      }
    };
    fetchUser();
  }, []);

  return (
    <div className="p-6">
      <h1 className="text-xl font-bold">Debug JWT</h1>
      {error && <p className="text-red-500">Error: {error}</p>}
      {user ? (
        <pre className="bg-gray-100 p-4 rounded">
          {JSON.stringify(user, null, 2)}
        </pre>
      ) : (
        <p>No user found</p>
      )}
    </div>
  );
}