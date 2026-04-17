"use client";

import { useAuth } from "@/context/AuthContext";

export default function ProfilePage() {
  const { session, loading } = useAuth();

  if (loading) {
    return (
      <div className="p-6">
        <h1 className="text-xl font-bold">Profile</h1>
        <p>Loading session...</p>
      </div>
    );
  }

  if (!session) {
    return (
      <div className="p-6">
        <h1 className="text-xl font-bold">Profile</h1>
        <p>You are not logged in.</p>
      </div>
    );
  }

  return (
    <div className="p-6">
      <h1 className="text-xl font-bold">Profile</h1>
      <p><strong>Email:</strong> {session.user.email}</p>
      <p><strong>User ID:</strong> {session.user.id}</p>
    </div>
  );
}