"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Package,
  Settings,
  HelpCircle,
  Plus,
  Home,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { useIsMobile } from "@/hooks/use-is-mobile"; // <-- your hook

export function MobileNav() {
  const pathname = usePathname();
  const isMobile = useIsMobile();

  const navItems = [
    // { to: "/", icon: Home, label: "Home" },
    { to: "/dashboard", icon: LayoutDashboard, label: "Dashboard" },
    { to: "/products", icon: Package, label: "Products" },
    { to: "/settings", icon: Settings, label: "Settings" },
    { to: "/tutorial", icon: HelpCircle, label: "Tutorial" },
  ];

  const isActive = (path: string) => {
    if (path === "/") return pathname === "/";
    return pathname?.startsWith(path);
  };

  if (isMobile) {
    return (
      <>
        {/* FAB for quick add - positioned fixed */}
        <div className="fixed right-4 bottom-20 z-50">
          <Button
            size="icon"
            className="bg-primary h-14 w-14 rounded-full shadow-lg transition-all duration-200"
            asChild
          >
            <Link href="/products/new">
              <Plus className="h-6 w-6" />
              <span className="sr-only">Add Product</span>
            </Link>
          </Button>
        </div>

        {/* Bottom Navigation */}
        <nav className="bg-card border-border fixed right-0 bottom-0 left-0 z-40 border-t border-dashed">
          <div className="grid h-16 grid-cols-4">
            {navItems.map((item) => {
              const Icon = item.icon;
              const active = isActive(item.to);

              return (
                <Link
                  key={item.to}
                  href={item.to}
                  className={cn(
                    "flex flex-col items-center justify-center gap-1 text-xs transition-colors",
                    active
                      ? "text-primary bg-primary/5"
                      : "text-muted-foreground hover:text-foreground",
                  )}
                >
                  <Icon className={cn("h-5 w-5", active && "text-primary")} />
                  <span className={cn("font-medium", active && "text-primary")}>
                    {item.label}
                  </span>
                </Link>
              );
            })}
          </div>
        </nav>
      </>
    );
  }

  // Desktop navigation
  return (
    <nav className="md:bg-card/95 md:border-border hidden md:fixed md:top-4 md:right-4 md:left-4 md:z-40 md:flex md:items-center md:gap-6 md:rounded-xl md:border md:px-6 md:py-3 md:shadow-md md:backdrop-blur-sm">
      <div className="flex items-center gap-2">
        <div className="bg-primary flex h-8 w-8 items-center justify-center rounded-lg">
          <span className="text-sm font-bold text-white">K</span>
        </div>
        <span className="text-lg font-bold">Kost</span>
      </div>

      <div className="ml-auto flex items-center gap-4">
        {navItems.map((item) => {
          const Icon = item.icon;
          const active = isActive(item.to);

          return (
            <Link
              href={item.to}
              key={item.to}
              className={cn(
                "flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                active
                  ? "text-primary bg-primary/10"
                  : "text-muted-foreground hover:text-foreground hover:bg-muted/50",
              )}
            >
              <Icon className="h-4 w-4" />
              {item.label}
            </Link>
          );
        })}

        <Button size="sm" className="bg-primary ml-2" asChild>
          <Link href={"/products/new"}>
            <Plus className="mr-1 h-4 w-4" />
            Add Product
          </Link>
        </Button>
      </div>
    </nav>
  );
}
