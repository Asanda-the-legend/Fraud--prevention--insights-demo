import { createClient, SupabaseClient } from "@supabase/supabase-js";

// Server-side environment variables
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY!;

// ✅ Ensure singleton: prevents multiple clients in dev hot-reload
let client: SupabaseClient | null = null;

export const supabaseServer: SupabaseClient = (() => {
  if (!client) {
    client = createClient(supabaseUrl, supabaseServiceKey, {
      auth: {
        autoRefreshToken: false,   // server doesn’t need auto-refresh
        persistSession: false,     // no localStorage/cookies on server
        detectSessionInUrl: false, // not relevant for server
      },
    });
  }
  return client;
})();