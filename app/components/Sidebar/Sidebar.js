"use client";

import Link from "next/link";
import { navConfig } from "./navConfig";

export default function Sidebar({ role }) {
  const links = navConfig[role] || [];

  return (
    <aside className="w-64 bg-gray-900 text-white h-screen p-6">
      <h2 className="text-xl font-bold mb-6 capitalize">
        {role ? `${role} Panel` : "Panel"}
      </h2>

      <nav className="flex flex-col gap-3">
        {links.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="hover:bg-gray-700 px-3 py-2 rounded transition"
          >
            {item.label}
          </Link>
        ))}
      </nav>
    </aside>
  );
}