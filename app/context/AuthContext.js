"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { supabaseBrowser } from "@/utils/supabaseBrowser"; // ✅ import singleton

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [session, setSession] = useState(null);
  const [role, setRole] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // ✅ Get initial session
    supabaseBrowser.auth.getSession().then(({ data }) => {
      setSession(data.session);
      setLoading(false);
    });

    // ✅ Listen for auth changes
    const { data: listener } = supabaseBrowser.auth.onAuthStateChange(
      async (_event, newSession) => {
        setSession(newSession);

        if (newSession?.user) {
          // Fetch role from profiles table
          const { data: profile } = await supabaseBrowser
            .from("profiles")
            .select("role")
            .eq("id", newSession.user.id)
            .single();

          setRole(profile?.role || null);
        } else {
          setRole(null);
        }
      }
    );

    return () => {
      listener.subscription.unsubscribe();
    };
  }, []);

  const value = { session, role, loading };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  return useContext(AuthContext);
}