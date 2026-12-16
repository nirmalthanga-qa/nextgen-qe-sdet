"use client";

import { usePathname, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { Loader2 } from "lucide-react";

export function NavigationLoader() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [navigating, setNavigating] = useState(false);

  // Stop loading indicator whenever route navigation completes
  useEffect(() => {
    setNavigating(false);
  }, [pathname, searchParams]);

  // Start loading indicator immediately on internal link clicks
  useEffect(() => {
    let fallbackTimer: ReturnType<typeof setTimeout> | null = null;

    function handleClick(event: MouseEvent) {
      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      ) {
        return;
      }

      const target = event.target as HTMLElement | null;
      const anchor = target?.closest("a[href]") as HTMLAnchorElement | null;
      if (!anchor) return;
      if (anchor.target && anchor.target !== "_self") return;
      if (anchor.hasAttribute("download")) return;

      const href = anchor.getAttribute("href");
      if (!href || href.startsWith("#") || href.startsWith("mailto:") || href.startsWith("tel:")) {
        return;
      }

      try {
        const nextUrl = new URL(anchor.href, window.location.href);
        if (nextUrl.origin !== window.location.origin) return;
        if (
          nextUrl.pathname === window.location.pathname &&
          nextUrl.search === window.location.search
        ) {
          return;
        }
        setNavigating(true);
        if (fallbackTimer) clearTimeout(fallbackTimer);
        fallbackTimer = setTimeout(() => setNavigating(false), 8000);
      } catch {
        // Ignore malformed URLs
      }
    }

    document.addEventListener("click", handleClick, true);
    return () => {
      document.removeEventListener("click", handleClick, true);
      if (fallbackTimer) clearTimeout(fallbackTimer);
    };
  }, []);

  if (!navigating) return null;

  return (
    <>
      {/* Top animated progress bar */}
      <div
        role="status"
        aria-live="polite"
        aria-label="Loading page"
        className="pointer-events-none fixed inset-x-0 top-0 z-50 h-1 overflow-hidden bg-indigo-100/80 dark:bg-indigo-950/80"
      >
        <div className="h-full w-2/3 animate-pulse rounded-r-full bg-gradient-to-r from-indigo-600 via-emerald-500 to-indigo-600" />
      </div>

      {/* Floating subtle loading pill */}
      <div className="pointer-events-none fixed right-4 bottom-20 z-50 inline-flex items-center gap-2 rounded-full border border-indigo-200 bg-white/95 px-3.5 py-1.5 text-xs font-semibold text-indigo-700 shadow-lg backdrop-blur md:bottom-6 dark:border-indigo-800 dark:bg-slate-900/95 dark:text-indigo-300">
        <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
        Loading…
      </div>
    </>
  );
}
