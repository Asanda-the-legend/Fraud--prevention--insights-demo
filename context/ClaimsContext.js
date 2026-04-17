import { createContext, useContext, useState, useEffect } from "react";
import { supabaseBrowser } from "@/utils/supabaseBrowser";

const ClaimsContext = createContext();

export function ClaimsProvider({ children }) {
  const [claims, setClaims] = useState([]);

  useEffect(() => {
    const fetchClaims = async () => {
      const { data, error } = await supabase.from("claims").select("*");
      if (!error) setClaims(data || []);
    };
    fetchClaims();
  }, []);

  const addClaim = async (claim) => {
    const { data, error } = await supabase.from("claims").insert([claim]).select();
    if (!error && data) {
      setClaims((prev) => [...prev, ...data]);
    }
  };

  return (
    <ClaimsContext.Provider value={{ claims, addClaim }}>
      {children}
    </ClaimsContext.Provider>
  );
}

export function useClaims() {
  return useContext(ClaimsContext);
}