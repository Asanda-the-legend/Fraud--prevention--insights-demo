"use client";

import Link from "next/link";

export default function UnauthorizedPage() {
  console.log("🚨 UnauthorizedPage rendered");

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-yellow-100 text-black p-8">
      <h1 className="text-2xl font-bold mb-4">⚠️ Access Restricted</h1>
      <p className="mb-2">
        You do not have permission to view this page.
      </p>
      <p className="mb-6">
        Please contact your administrator if you believe this is a mistake.
      </p>
      <Link
        href="/"
        className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
      >
        Return to Home
      </Link>
    </div>
  );
}