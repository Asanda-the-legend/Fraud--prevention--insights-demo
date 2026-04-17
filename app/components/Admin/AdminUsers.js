"use client";

import { useEffect, useState } from "react";
import { supabaseBrowser } from "@/utils/supabaseBrowser";

export default function AdminUsers() {
  const [users, setUsers] = useState([]);
  const [errorMsg, setErrorMsg] = useState(null);

  useEffect(() => {
    async function fetchUsers() {
      try {
        const { data, error } = await supabaseBrowser
          .from("profiles")
          .select("id,email,role");

        if (error) {
          console.error("Error fetching users:", error.message);
          setErrorMsg(error.message);
        } else {
          setUsers(data || []);
        }
      } catch (err) {
        console.error("Unexpected error fetching users:", err);
        setErrorMsg("Unexpected error: " + err.message);
      }
    }

    fetchUsers();
  }, []);

  return (
    <div className="mt-6">
      <h2 className="text-lg font-semibold mb-2">Users</h2>
      {errorMsg && (
        <p className="text-red-500 text-sm mb-2">
          Failed to load users: {errorMsg}
        </p>
      )}
      <ul className="space-y-1">
        {users.map((u) => (
          <li key={u.id} className="text-sm text-gray-700">
            {u.email} — <span className="font-mono">{u.role}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}