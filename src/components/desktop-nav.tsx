"use client";

import { usePathname, useRouter } from "next/navigation";
import { cn } from "@/lib/utils";
import { useIsMobile } from "@/hooks/use-is-mobile";
const navItems = [
  { label: "Dashboard", href: "/" },
  { label: "Products", href: "/products" },
  { label: "Settings", href: "/settings" },
  { label: "Tutorial", href: "/tutorial" },
];

export function DesktopNav() {
  const isMobile = useIsMobile();
  const pathname = usePathname();
  const router = useRouter();

  if (isMobile) return null;

  return (
    <nav className="flex gap-6 border-b p-4">
      {navItems.map((item) => (
        <button
          key={item.href}
          onClick={() => router.push(item.href)}
          className={cn(
            "transition-colors",
            pathname === item.href
              ? "font-medium text-blue-600"
              : "text-gray-600 hover:text-gray-900 dark:text-gray-400 dark:hover:text-gray-200",
          )}
        >
          {item.label}
        </button>
      ))}
    </nav>
  );
}
