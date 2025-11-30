"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const navItems = [
  { href: "/", label: "Dashboard", icon: "📊" },
  { href: "/users", label: "Users", icon: "👥" },
  { href: "/posts", label: "Posts", icon: "📝" },
  { href: "/products", label: "Products", icon: "🛍️" },
  { href: "/orders", label: "Orders", icon: "📦" },
  { href: "/api/openapi", label: "API Docs", icon: "📚" },
];

export function Navigation() {
  const pathname = usePathname();

  return (
    <nav className="bg-gray-900 text-white w-64 min-h-screen p-4">
      <div className="mb-8">
        <h1 className="text-xl font-bold">🚀 Elysia + Next.js</h1>
        <p className="text-gray-400 text-sm">Demo Application</p>
      </div>

      <ul className="space-y-2">
        {navItems.map((item) => {
          const isActive = pathname === item.href;
          const isExternal = item.href.startsWith("/api");

          return (
            <li key={item.href}>
              <Link
                href={item.href}
                target={isExternal ? "_blank" : undefined}
                className={`flex items-center gap-3 px-4 py-2 rounded-lg transition-colors ${
                  isActive
                    ? "bg-blue-600 text-white"
                    : "hover:bg-gray-800 text-gray-300"
                }`}
              >
                <span>{item.icon}</span>
                <span>{item.label}</span>
                {isExternal && <span className="text-xs">↗</span>}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
