"use client";

import { getUserRole, logout } from "@/actions/authActions";

export default async function Header() {
  const { user, role } = await getUserRole();

  if (!user) {
    return (
      <header style={{ background: "#333", color: "#fff", padding: "1rem" }}>
        <h1>Dashboard</h1>
        <p>Not logged in</p>
      </header>
    );
  }

  return (
    <header
      style={{
        background: "#333",
        color: "#fff",
        padding: "1rem",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
      }}
    >
      {/* Left side: App title */}
      <div>
        <h1 style={{ margin: 0 }}>Enterprise Dashboard</h1>
        <small>{role.toUpperCase()} Panel</small>
      </div>

      {/* Center: Notifications placeholder */}
      <div>
        <button
          style={{
            background: "transparent",
            border: "1px solid #fff",
            color: "#fff",
            padding: "0.5rem 1rem",
            cursor: "pointer",
          }}
        >
          🔔 Notifications
        </button>
      </div>

      {/* Right side: User info + logout */}
      <div style={{ textAlign: "right" }}>
        <p style={{ margin: 0 }}>{user.email}</p>
        <button
          onClick={async () => await logout()}
          style={{
            background: "#ff4d4d",
            border: "none",
            color: "#fff",
            padding: "0.5rem 1rem",
            cursor: "pointer",
            marginTop: "0.5rem",
          }}
        >
          Logout
        </button>
      </div>
    </header>
  );
}