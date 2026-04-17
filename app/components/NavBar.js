"use client";
import Link from "next/link";

export default function NavBar() {
  return (
    <nav className="bg-gray-800 text-white p-4 flex flex-wrap gap-6 items-center">
      {/* ✅ Role-aware navigation links */}
      <Link href="/admin" className="hover:text-yellow-300">Admin</Link>
      <Link href="/auditor" className="hover:text-yellow-300">Auditor</Link>
      <Link href="/executive" className="hover:text-yellow-300">Executive</Link>
      <Link href="/investigator" className="hover:text-yellow-300">Investigator</Link>
      <Link href="/insurer" className="hover:text-yellow-300">Insurer</Link>
      <Link href="/claims-agent" className="hover:text-yellow-300">Claims Agent</Link>

      {/* ✅ Auth actions */}
      <div className="ml-auto flex gap-4">
        <Link href="/login" className="hover:text-green-300">Login</Link>
        <Link href="/register" className="hover:text-green-300">Register</Link>
      </div>
    </nav>
  );
}
