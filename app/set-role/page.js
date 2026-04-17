"use client";
import { useState } from "react";
import { supabaseBrowser } from "@/utils/supabaseBrowser";

export default function SetRolePage() {
  const [role, setRole] = useState("");
  const [message, setMessage] = useState("");

  async function handleSetRole() {
    setMessage("");

    // Get current session
    const {
      data: { session },
    } = await supabase.auth.getSession();

    if (!session) {
      setMessage("No active session. Please log in first.");
      return;
    }

    const userId = session.user.id;

    // Update the role in profiles table
    const { error } = await supabase
      .from("profiles")
      .update({ role })
      .eq("id", userId);

    if (error) {
      setMessage(`Error: ${error.message}`);
    } else {
      setMessage(`Role updated to ${role} for user ${userId}`);
    }
  }

  return (
    <div className="flex items-center justify-center h-screen bg-gray-100">
      <div className="bg-white p-6 rounded shadow-md w-96">
        <h1 className="text-xl font-bold mb-4">Set Role</h1>

        <select
          className="w-full p-2 border rounded mb-3"
          value={role}
          onChange={(e) => setRole(e.target.value)}
        >
          <option value="">Select a role</option>
          <option value="admin">Admin</option>
          <option value="auditor">Auditor</option>
          <option value="executive">Executive</option>
          <option value="investigator">Investigator</option>
          <option value="insurer">Insurer</option>
          <option value="claims_agent">Claims Agent</option>
        </select>

        <button
          onClick={handleSetRole}
          className="w-full bg-blue-600 text-white p-2 rounded"
        >
          Update Role
        </button>

        {message && <p className="mt-3 text-sm text-gray-700">{message}</p>}
      </div>
    </div>
  );
}