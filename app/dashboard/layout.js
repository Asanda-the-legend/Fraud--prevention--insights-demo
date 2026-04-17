"use client";

import "./globals.css";
import { AuthProvider } from "@/context/AuthContext";
import Link from "next/link";

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <AuthProvider>
          <nav className="flex items-center justify-between bg-gray-800 p-4 text-white">
            <div className="flex gap-4">
              <Link href="/">Home</Link>
              <Link href="/login">Login</Link>
              <Link href="/register">Register</Link>
              <Link href="/profile">Profile</Link>
            </div>
            <div>
              <Link href="/logout">Logout</Link>
            </div>
          </nav>
          <main className="p-6">{children}</main>
        </AuthProvider>
      </body>
    </html>
  );
}
