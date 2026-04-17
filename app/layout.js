"use client";

import "./globals.css";
import Link from "next/link";
import { AuthProvider } from "@/context/AuthContext";

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-[#0A1A2F] text-white">
        <AuthProvider>
          {/* Global navigation */}
          <nav className="p-4 bg-[#1A2F4A] flex gap-6 text-lg font-semibold">
            <Link href="/">Home</Link>
            <Link href="/demo">Demo</Link>
            <Link href="/admin">Admin</Link>
            <Link href="/dashboard">Dashboard</Link>
          </nav>

          {/* Main content */}
          <main className="p-6">{children}</main>
        </AuthProvider>
      </body>
    </html>
  );
}
