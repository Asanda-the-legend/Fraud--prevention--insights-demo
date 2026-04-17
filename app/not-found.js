"use client";

import Link from "next/link";

export default function NotFoundPage() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100 text-gray-800 p-8">
      <h1 className="text-3xl font-bold mb-4">🚫 Page Not Found</h1>
      <p className="mb-2">
        Sorry, the page you’re looking for doesn’t exist.
      </p>
      <p className="mb-6">
        It may have been moved or deleted. Please check the URL and try again.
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