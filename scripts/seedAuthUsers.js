import { createClient } from "@supabase/supabase-js";

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL,
  process.env.SUPABASE_SERVICE_ROLE_KEY // service role key required
);

async function seedAuthUsers() {
  const users = [
    { email: "asandagidini@live.com", password: "#TeiteiG25", role: "admin" }, // you
    { email: "investigator@example.com", password: "password123", role: "investigator" },
    { email: "auditor@example.com", password: "password123", role: "auditor" },
    { email: "claims_agent@example.com", password: "password123", role: "claims_agent" },
    { email: "executive@example.com", password: "password123", role: "executive" },
    { email: "insurer@example.com", password: "password123", role: "insurer" },
    { email: "customer@example.com", password: "password123", role: "customer" },
  ];

  for (const u of users) {
    // Create user in Auth
    const { data: authUser, error } = await supabase.auth.admin.createUser({
      email: u.email,
      password: u.password,
      email_confirm: true,
    });

    if (error) {
      console.error(`Error creating ${u.email}:`, error.message);
      continue;
    }

    // Map into profiles table
    const { error: profileError } = await supabase
      .from("profiles")
      .insert({
        id: authUser.user.id, // link to auth.users.id
        email: u.email,
        role: u.role,
      })
      .select();

    if (profileError) {
      console.error(`Error inserting profile for ${u.email}:`, profileError.message);
    } else {
      console.log(`Seeded ${u.email} as ${u.role}`);
    }
  }
}

seedAuthUsers();