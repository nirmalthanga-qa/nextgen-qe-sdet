"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  BookOpen,
  Compass,
  Home,
  MessageSquareText,
  ShieldCheck,
  User,
} from "lucide-react";
import type { AuthUser } from "@/lib/auth";

interface MobileBottomNavProps {
  user: AuthUser | null;
}

export function MobileBottomNav({ user }: MobileBottomNavProps) {
  const pathname = usePathname();

  const items = [
    { href: "/", label: "Home", icon: Home, active: pathname === "/" },
    {
      href: "/roadmap",
      label: "Roadmap",
      icon: Compass,
      active: pathname === "/roadmap" || pathname.startsWith("/tracks"),
    },
    {
      href: "/revision",
      label: "Revise",
      icon: BookOpen,
      active: pathname.startsWith("/revision"),
    },
    {
      href: "/interview-questions",
      label: "Interview",
      icon: MessageSquareText,
      active: pathname.startsWith("/interview-questions"),
    },
    user?.role === "ADMIN"
      ? {
          href: "/admin",
          label: "Admin",
          icon: ShieldCheck,
          active: pathname.startsWith("/admin"),
        }
      : {
          href: "/login",
          label: user ? "Profile" : "Sign in",
          icon: User,
          active: pathname === "/login" || pathname === "/register",
        },
  ];

  return (
    <nav
      aria-label="Mobile navigation"
      className="fixed inset-x-0 bottom-0 z-40 border-t border-slate-200 bg-white/95 backdrop-blur-md md:hidden dark:border-slate-800 dark:bg-slate-950/95"
    >
      <ul className="grid grid-cols-5">
        {items.map((item) => {
          const Icon = item.icon;
          return (
            <li key={item.label}>
              <Link
                href={item.href}
                className={`flex flex-col items-center justify-center gap-1 py-2.5 text-xs font-medium transition ${
                  item.active
                    ? "text-indigo-600 dark:text-indigo-400"
                    : "text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"
                }`}
              >
                <Icon className="h-5 w-5" aria-hidden="true" />
                <span>{item.label}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
