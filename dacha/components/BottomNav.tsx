"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, Search, Building2, Menu } from "lucide-react";

const navItems = [
  { href: "/", label: "Bosh sahifa", icon: Home },
  { href: "/search", label: "Izlash", icon: Search },
  { href: "/listings", label: "Dachalar", icon: Building2 },
  { href: "/menu", label: "Menyu", icon: Menu },
];

export default function BottomNav() {
  const pathname = usePathname();

  return (
    <nav className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[480px] bg-white border-t border-gray-200 z-50">
      <div className="flex items-center justify-around py-2">
        {navItems.map(({ href, label, icon: Icon }) => {
          const active = pathname === href;
          return (
            <Link
              key={href}
              href={href}
              className="flex flex-col items-center gap-0.5 px-4 py-1"
            >
              <Icon
                size={22}
                className={active ? "text-green-600" : "text-gray-400"}
                strokeWidth={active ? 2.5 : 1.8}
              />
              <span
                className={`text-[10px] font-medium ${
                  active ? "text-green-600" : "text-gray-400"
                }`}
              >
                {label}
              </span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
