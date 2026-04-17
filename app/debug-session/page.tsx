"use client";

import { useEffect, useState } from "react";
import { supabaseBrowser } from "@/utils/supabaseBrowser";

export default function DebugSessionPage() {
  const [session, setSession] = useState<any>(null);

  useEffect(() => {
    async function load() {
      const { data } = await supabaseBrowser.auth.getSession();
      setSession(data.session);
    }
    load();
  }, []);

  return (
    <div className="p-6">
      <h1 className="text-xl font-bold mb-4">Debug Session</h1>
      <pre>{JSON.stringify(session, null, 2)}</pre>
    </div>
  );
}