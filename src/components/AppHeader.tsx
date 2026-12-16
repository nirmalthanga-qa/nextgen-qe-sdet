"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";
import {
  BookOpen,
  GraduationCap,
  Home,
  LogOut,
  Map as MapIcon,
  Menu,
  MessageSquareText,
  ShieldCheck,
  X,
} from "lucide-react";
import type { AuthUser } from "@/lib/auth";
import { BrandLogo } from "@/components/BrandLogo";
import { HeaderSearch } from "@/components/HeaderSearch";
import { ThemeToggle } from "@/components/ThemeToggle";

interface AppHeaderProps {
  user: AuthUser | null;
}

export function AppHeader({ user }: AppHeaderProps) {
  const pathname = usePathname();
  const router = useRouter();
  const [menuOpen, setMenuOpen] = useState(false);

  async function handleLogout() {
    setMenuOpen(false);
    await fetch("/api/auth/logout", { method: "POST" });
    router.refresh();
  }

  const navLinks = [
    {
      href: "/",
      label: "Home",
      icon: Home,
      match: pathname === "/",
    },
    {
      href: "/roadmap",
      label: "Learn",
      icon: MapIcon,
      match: pathname === "/roadmap" || pathname.startsWith("/tracks"),
    },
    {
      href: "/curriculum",
      label: "Curriculum",
      icon: GraduationCap,
      match: pathname.startsWith("/curriculum"),
    },
    {
      href: "/revision",
      label: "Revision Hub",
      icon: BookOpen,
      match: pathname.startsWith("/revision"),
    },
    {
      href: "/interview-questions",
      label: "Interview Q&A",
      icon: MessageSquareText,
      match: pathname.startsWith("/interview-questions"),
    },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/95 backdrop-blur-md dark:border-slate-800/80 dark:bg-slate-950/95">
      <div className="flex h-[70px] w-full items-center justify-between gap-4 px-4 sm:h-[72px] sm:px-6 lg:px-8 xl:px-10">
        {/* Left Cluster (DataCamp-style): Brand Logo + Left-Aligned Nav Links */}
        <div className="flex items-center gap-5 lg:gap-7">
          <Link
            href="/"
            onClick={() => setMenuOpen(false)}
            className="flex shrink-0 items-center gap-2.5 text-slate-900 dark:text-white"
          >
            <BrandLogo className="h-9 w-9" />
            <span className="text-lg font-bold tracking-tight text-slate-900 sm:text-xl dark:text-white">
              NextGen{" "}
              <span className="bg-gradient-to-r from-indigo-600 to-emerald-600 bg-clip-text text-transparent dark:from-indigo-400 dark:to-emerald-400">
                QE
              </span>
            </span>
          </Link>

          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-1 md:flex"
          >
            {navLinks.map((link) => {
              const Icon = link.icon;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-[15px] font-medium whitespace-nowrap transition lg:text-base ${
                    link.match
                      ? "bg-indigo-50 text-indigo-700 dark:bg-indigo-950/70 dark:text-indigo-300"
                      : "text-slate-700 hover:bg-indigo-50/60 hover:text-indigo-700 dark:text-slate-300 dark:hover:bg-indigo-950/40 dark:hover:text-indigo-300"
                  }`}
                >
                  <Icon
                    className="h-4 w-4 lg:h-[18px] lg:w-[18px]"
                    aria-hidden="true"
                  />
                  {link.label}
                </Link>
              );
            })}

            {user?.role === "ADMIN" && (
              <Link
                href="/admin"
                className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-[15px] font-medium whitespace-nowrap transition lg:text-base ${
                  pathname.startsWith("/admin")
                    ? "bg-emerald-50 text-emerald-800 dark:bg-emerald-950/70 dark:text-emerald-300"
                    : "text-emerald-700 hover:bg-emerald-50 dark:text-emerald-400 dark:hover:bg-emerald-950/50"
                }`}
              >
                <ShieldCheck
                  className="h-4 w-4 lg:h-[18px] lg:w-[18px]"
                  aria-hidden="true"
                />
                Admin CMS
              </Link>
            )}
          </nav>
        </div>

        {/* Right Cluster: Header Search + Theme Toggle + Account + Mobile Navicon */}
        <div className="flex flex-1 items-center justify-end gap-2.5 sm:gap-3">
          <div className="hidden sm:block sm:flex-1 sm:max-w-xs lg:max-w-sm">
            <HeaderSearch />
          </div>

          <ThemeToggle />

          {user ? (
            <div className="hidden items-center gap-2 sm:flex">
              <span className="hidden rounded-full border border-slate-200 bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700 xl:inline-flex dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200">
                {user.name} · {user.role}
              </span>
              <button
                type="button"
                onClick={handleLogout}
                aria-label="Sign out"
                className="inline-flex h-10 shrink-0 items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3.5 text-[15px] font-medium text-slate-700 transition hover:bg-slate-100 lg:text-base dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
              >
                <LogOut className="h-4 w-4" aria-hidden="true" />
                <span>Sign out</span>
              </button>
            </div>
          ) : (
            <Link
              href="/login"
              className="hidden h-10 shrink-0 items-center rounded-lg bg-indigo-600 px-4 text-[15px] font-semibold text-white transition hover:bg-indigo-700 sm:inline-flex lg:text-base dark:bg-indigo-500 dark:hover:bg-indigo-400"
            >
              Sign in
            </Link>
          )}

          {/* Mobile Navicon */}
          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-indigo-600 to-emerald-600 text-white shadow-xs transition hover:opacity-90 md:hidden dark:from-indigo-500 dark:to-emerald-500"
          >
            {menuOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Expandable Mobile Drawer */}
      {menuOpen && (
        <nav
          id="mobile-nav-drawer"
          aria-label="Mobile menu"
          className="border-t border-slate-200 bg-white px-4 py-3 md:hidden dark:border-slate-800 dark:bg-slate-950"
        >
          <div className="mb-3 sm:hidden">
            <HeaderSearch />
          </div>
          <div className="space-y-1">
            {navLinks.map((link) => {
              const Icon = link.icon;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className={`flex items-center gap-2.5 rounded-xl px-3 py-2.5 text-base font-medium ${
                    link.match
                      ? "bg-indigo-50 text-indigo-700 dark:bg-indigo-950/70 dark:text-indigo-300"
                      : "text-slate-700 hover:bg-indigo-50/60 hover:text-indigo-700 dark:text-slate-200 dark:hover:bg-indigo-950/40 dark:hover:text-indigo-300"
                  }`}
                >
                  <Icon className="h-4 w-4" aria-hidden="true" />
                  {link.label}
                </Link>
              );
            })}

            {user?.role === "ADMIN" && (
              <Link
                href="/admin"
                onClick={() => setMenuOpen(false)}
                className="flex items-center gap-2.5 rounded-xl px-3 py-2.5 text-sm font-semibold text-emerald-700 hover:bg-emerald-50 dark:text-emerald-400 dark:hover:bg-emerald-950/50"
              >
                <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                Admin CMS
              </Link>
            )}
          </div>

          <div className="mt-3 border-t border-slate-200 pt-3 sm:hidden dark:border-slate-800">
            {user ? (
              <button
                type="button"
                onClick={handleLogout}
                className="flex w-full items-center justify-center gap-2 rounded-xl border border-slate-300 px-3 py-2 text-sm font-semibold text-slate-700 dark:border-slate-700 dark:text-slate-200"
              >
                <LogOut className="h-4 w-4" aria-hidden="true" />
                Sign out ({user.name})
              </button>
            ) : (
              <Link
                href="/login"
                onClick={() => setMenuOpen(false)}
                className="flex w-full items-center justify-center rounded-xl bg-indigo-600 px-3 py-2.5 text-sm font-semibold text-white dark:bg-indigo-500"
              >
                Sign in
              </Link>
            )}
          </div>
        </nav>
      )}
    </header>
  );
}
