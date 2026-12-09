"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";
import {
  BookOpen,
  FileCode2,
  FlaskConical,
  Home,
  LogOut,
  Map as MapIcon,
  Menu,
  MessageSquareText,
  ShieldCheck,
  Sparkles,
  X,
} from "lucide-react";
import type { AuthUser } from "@/lib/auth";
import { BrandLogo } from "@/components/BrandLogo";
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
      external: false,
    },
    {
      href: "/roadmap",
      label: "Roadmap",
      icon: MapIcon,
      match: pathname === "/roadmap" || pathname.startsWith("/tracks"),
      external: false,
    },
    {
      href: "/revision",
      label: "Revision Hub",
      icon: BookOpen,
      match: pathname.startsWith("/revision"),
      external: false,
    },
    {
      href: "/interview-questions",
      label: "Interview Q&A",
      icon: MessageSquareText,
      match: pathname.startsWith("/interview-questions"),
      external: false,
    },
    {
      href: "/ai-lab",
      label: "AI Lab",
      icon: Sparkles,
      match: pathname.startsWith("/ai-lab"),
      external: false,
    },
    {
      href: "/playground",
      label: "Playground",
      icon: FlaskConical,
      match: pathname.startsWith("/playground"),
      external: false,
    },
    {
      href: "/api/docs",
      label: "API Docs",
      icon: FileCode2,
      match: false,
      external: true,
    },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/90 backdrop-blur-md dark:border-slate-800/80 dark:bg-slate-950/90">
      <div className="mx-auto flex h-[70px] w-full max-w-[1600px] items-center justify-between gap-4 px-4 sm:h-[72px] sm:px-6 lg:px-10 xl:px-12">
        <Link
          href="/"
          onClick={() => setMenuOpen(false)}
          className="flex items-center gap-2.5 text-slate-900 dark:text-white"
        >
          <BrandLogo className="h-9 w-9" />
          <span className="text-lg font-bold tracking-tight text-slate-900 sm:text-xl dark:text-white">
            NextGen{" "}
            <span className="bg-gradient-to-r from-indigo-600 to-emerald-600 bg-clip-text text-transparent dark:from-indigo-400 dark:to-emerald-400">
              QE
            </span>
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-1.5 md:flex"
        >
          {navLinks.map((link) => {
            const Icon = link.icon;
            return link.external ? (
              <a
                key={link.href}
                href={link.href}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg px-2.5 py-2 text-[15px] font-medium text-slate-700 transition hover:bg-slate-100 hover:text-slate-900 lg:px-3 lg:text-base dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white"
              >
                <Icon className="h-4 w-4 lg:h-[18px] lg:w-[18px]" aria-hidden="true" />
                {link.label}
              </a>
            ) : (
              <Link
                key={link.href}
                href={link.href}
                className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-2 text-[15px] font-medium transition lg:px-3 lg:text-base ${
                  link.match
                    ? "bg-indigo-50 text-indigo-700 dark:bg-indigo-950/70 dark:text-indigo-300"
                    : "text-slate-600 hover:bg-indigo-50/60 hover:text-indigo-700 dark:text-slate-300 dark:hover:bg-indigo-950/40 dark:hover:text-indigo-300"
                }`}
              >
                <Icon className="h-4 w-4 lg:h-[18px] lg:w-[18px]" aria-hidden="true" />
                {link.label}
              </Link>
            );
          })}

          {user?.role === "ADMIN" && (
            <Link
              href="/admin"
              className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-[15px] font-medium transition lg:text-base ${
                pathname.startsWith("/admin")
                  ? "bg-emerald-50 text-emerald-800 dark:bg-emerald-950/70 dark:text-emerald-300"
                  : "text-emerald-700 hover:bg-emerald-50 dark:text-emerald-400 dark:hover:bg-emerald-950/50"
              }`}
            >
              <ShieldCheck className="h-4 w-4 lg:h-[18px] lg:w-[18px]" aria-hidden="true" />
              Admin CMS
            </Link>
          )}
        </nav>

        {/* Right Controls: Theme Toggle, Account, Mobile Navicon */}
        <div className="flex items-center gap-2.5">
          <ThemeToggle />

          {user ? (
            <div className="hidden items-center gap-2 sm:flex">
              <span className="rounded-full border border-slate-200 bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700 lg:text-sm dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200">
                {user.name} · {user.role}
              </span>
              <button
                type="button"
                onClick={handleLogout}
                aria-label="Sign out"
                className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3.5 text-[15px] font-medium text-slate-700 transition hover:bg-slate-100 lg:text-base dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
              >
                <LogOut className="h-4 w-4" aria-hidden="true" />
                <span>Sign out</span>
              </button>
            </div>
          ) : (
            <Link
              href="/login"
              className="hidden h-10 items-center rounded-lg bg-indigo-600 px-4 text-[15px] font-semibold text-white transition hover:bg-indigo-700 sm:inline-flex lg:text-base dark:bg-indigo-500 dark:hover:bg-indigo-400"
            >
              Sign in
            </Link>
          )}

          {/* Mobile Navicon (Hamburger Menu Button) */}
          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-indigo-600 to-emerald-600 text-white shadow-xs transition hover:opacity-90 md:hidden dark:from-indigo-500 dark:to-emerald-500"
          >
            {menuOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Expandable Mobile Navicon Drawer */}
      {menuOpen && (
        <nav
          id="mobile-nav-drawer"
          aria-label="Mobile menu"
          className="border-t border-slate-200 bg-white px-4 py-3 md:hidden dark:border-slate-800 dark:bg-slate-950"
        >
          <div className="space-y-1">
            {navLinks.map((link) => {
              const Icon = link.icon;
              return link.external ? (
                <a
                  key={link.href}
                  href={link.href}
                  target="_blank"
                  rel="noreferrer"
                  onClick={() => setMenuOpen(false)}
                  className="flex items-center gap-2.5 rounded-xl px-3 py-2.5 text-base font-medium text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800"
                >
                  <Icon className="h-4 w-4" aria-hidden="true" />
                  {link.label}
                </a>
              ) : (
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

          <div className="mt-3 border-t border-slate-200 pt-3 dark:border-slate-800">
            {user ? (
              <div className="flex items-center justify-between gap-2 px-1">
                <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                  {user.name} ({user.role})
                </span>
                <button
                  type="button"
                  onClick={handleLogout}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
                >
                  <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
                  Sign out
                </button>
              </div>
            ) : (
              <Link
                href="/login"
                onClick={() => setMenuOpen(false)}
                className="flex w-full items-center justify-center rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-indigo-700 dark:bg-indigo-500"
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
