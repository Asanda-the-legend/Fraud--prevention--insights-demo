"use client";

import { useAuth } from "../../context/AuthContext";

const SUPER_ADMIN_ID = "ca5c0ac8-d773-451f-b1b6-b4af7e8c7ec3";

export default function WelcomeBanner() {
  const { user, role } = useAuth();

  if (!user) {
    return (
      <div className="bg-gray-200 p-4 rounded mb-4">
        <h2 className="text-lg font-bold">Welcome Guest</h2>
        <p>Please log in to access your dashboard.</p>
      </div>
    );
  }

  if (user.id === SUPER_ADMIN_ID) {
    return (
      <div className="bg-purple-600 text-white p-4 rounded mb-4">
        <h2 className="text-lg font-bold">Welcome Super Admin</h2>
        <p>You have full access to all dashboards and features.</p>
      </div>
    );
  }

  const formattedRole = role
    ? role.charAt(0).toUpperCase() + role.slice(1)
    : "User";

  return (
    <div className="bg-blue-600 text-white p-4 rounded mb-4">
      <h2 className="text-lg font-bold">Welcome {formattedRole}</h2>
      <p>You are logged in as a {role || "user"}. Navigate using the menu above.</p>
    </div>
  );
}