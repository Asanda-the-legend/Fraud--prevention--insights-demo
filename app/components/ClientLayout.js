"use client";

import { AuthProvider } from "../../context/AuthContext";
import NavBar from "./NavBar";
import WelcomeBanner from "./WelcomeBanner";

export default function ClientLayout({ children }) {
  return (
    <AuthProvider>
      <div className="min-h-screen flex flex-col">
        <NavBar />
        <WelcomeBanner />
        <main className="flex-1 p-6">{children}</main>
      </div>
    </AuthProvider>
  );
}