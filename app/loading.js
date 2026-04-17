"use client";

export default function LoadingPage() {
  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-50 text-gray-700">
      <div className="text-center">
        <div className="animate-spin rounded-full h-12 w-12 border-t-4 border-blue-600 mx-auto mb-4"></div>
        <p className="text-lg font-medium">Loading, please wait...</p>
      </div>
    </div>
  );
}