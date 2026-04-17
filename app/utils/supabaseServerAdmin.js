import { createClient } from "@supabase/supabase-js";

/**
 * Admin-level Supabase client
 * Uses the service role key (never exposed to the browser)
 * Only call this inside API routes or server actions
 */
let client = null;

export function supabaseServerAdmin() {
  if (!client) {
    client = createClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL,
      process.env.SUPABASE_SERVICE_ROLE_KEY,
      {
        auth: {
          autoRefreshToken: false, // admin client doesn’t need auto-refresh
          persistSession: false,   // no session persistence for admin tasks
          detectSessionInUrl: false, // not relevant for server/admin
        },
      }
    );
  }
  return client;
}