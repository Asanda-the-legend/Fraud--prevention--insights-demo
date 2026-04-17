import { createClient, SupabaseClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

// ✅ Singleton browser client
let client: SupabaseClient | null = null;

export const supabaseBrowser: SupabaseClient = (() => {
  if (!client) {
    client = createClient(supabaseUrl, supabaseAnonKey, {
      auth: {
        autoRefreshToken: true,   // keeps tokens fresh automatically
        persistSession: true,     // ensures cookies + localStorage are written
        detectSessionInUrl: true, // handles OAuth/magic link redirects
      },
    });
  }
  return client;
})();