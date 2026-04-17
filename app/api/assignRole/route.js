// app/api/assignRole/route.js
import { supabaseServerAdmin } from "../../../utils/supabaseServerAdmin";

/**
 * API route to assign a role to a user
 * Expects JSON body: { userId: string, role: string }
 */
export async function POST(request) {
  try {
    const { userId, role } = await request.json();

    if (!userId || !role) {
      return new Response(
        JSON.stringify({ error: "userId and role are required" }),
        { status: 400 }
      );
    }

    const supabase = supabaseServerAdmin();

    // Update the user's role in the profiles table
    const { error } = await supabase
      .from("profiles")
      .update({ role })
      .eq("id", userId);

    if (error) {
      return new Response(JSON.stringify({ error: error.message }), {
        status: 500,
      });
    }

    return new Response(
      JSON.stringify({ success: true, userId, role }),
      { status: 200 }
    );
  } catch (err) {
    return new Response(
      JSON.stringify({ error: "Invalid request body" }),
      { status: 400 }
    );
  }
}