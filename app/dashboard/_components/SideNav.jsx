// app/dashboard/_components/SideNav.jsx
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import clsx from "clsx";
import {
  LayoutDashboard,
  PlusCircle,
  Shield,
  Settings,
} from "lucide-react";

const menuItems = [
  {
    label: "Dashboard",
    href: "/dashboard",
    Icon: LayoutDashboard,
    variant: "primary", // special hover when inactive
  },
  {
    label: "Create New",
    href: "/dashboard/create-new",
    Icon: PlusCircle,
    variant: "default",
  },
  {
    label: "Upgrade",
    href: "/dashboard/upgrade",
    Icon: Shield,
    variant: "default",
  },
  {
    label: "Account",
    href: "/dashboard/account",
    Icon: Settings,
    variant: "default",
  },
];

export default function SideNav() {
  const pathname = usePathname();

  // Exact match OR starts with the href (handles nested routes)
  const isActive = (href) => {
    if (href === "/dashboard") return pathname === "/dashboard";
    return pathname.startsWith(href + "/") || pathname === href;
  };

  const baseLinkClasses =
    "flex items-center gap-3 px-4 py-2.5 text-base font-medium rounded-lg transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-500 focus-visible:ring-offset-2";

  return (
    <nav className="p-4 mt-6 space-y-2">
      {menuItems.map((item) => {
        const Icon = item.Icon;
        const active = isActive(item.href);

        // ---------- ACTIVE STYLE (same for ALL) ----------
        const activeStyle = "bg-purple-600 text-white shadow-lg font-semibold";

        // ---------- INACTIVE STYLE ----------
        const inactiveStyle =
          item.variant === "primary"
            ? "bg-purple-50 text-purple-700 hover:bg-purple-100 hover:text-purple-900"
            : "text-gray-700 hover:bg-gray-100 hover:text-gray-900";

        const linkClasses = clsx(baseLinkClasses, active ? activeStyle : inactiveStyle);

        // Icon color (white when active)
        const iconColor = clsx(
          "shrink-0 transition-colors duration-150",
          active ? "text-white" : "text-current"
        );

        return (
          <Link
            key={item.href}
            href={item.href}
            aria-current={active ? "page" : undefined}
            className={linkClasses}
          >
            <Icon size={20} strokeWidth={2} className={iconColor} aria-hidden="true" />
            <span>{item.label}</span>
          </Link>
        );
      })}
    </nav>
  );
}