import { supabaseServer } from "@/utils/supabaseServer";

export async function getUserRole() {
  const supabase = supabaseServer;

  const { data, error } = await supabase.auth.getUser();

  if (error || !data.user) {
    return null;
  }

  // Assuming you store role in user metadata
  return data.user.user_metadata?.role || "guest";
}