import { supabaseServer } from "../src/lib/supabaseServer.js"; // ✅ secure server client

async function seed() {
  try {
    const { error } = await supabaseServer.from("profiles").insert([
      { email: "admin@example.com", role: "admin" },
      { email: "superadmin@example.com", role: "super_admin" },
    ]);

    if (error) {
      console.error("Seed error:", error.message);
    } else {
      console.log("Seed data inserted successfully");
    }
  } catch (err) {
    console.error("Unexpected seed error:", err);
  }
}

seed();