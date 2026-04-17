// app/utils/assignRole.js

/**
 * Client-side helper to call the /api/assignRole endpoint
 * @param {string} userId - The user's ID
 * @param {string} role - The role to assign (e.g. "admin", "user")
 * @returns {Promise<object>} - JSON response from the API
 */
export async function assignRole(userId, role) {
  try {
    const response = await fetch("/api/assignRole", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ userId, role }),
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.error || "Failed to assign role");
    }

    return await response.json();
  } catch (err) {
    console.error("Error assigning role:", err);
    return { error: err.message };
  }
}