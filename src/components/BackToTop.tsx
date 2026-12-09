"use client";

import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";

export function BackToTop() {
  const [visible, setVisible] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    function onScroll() {
      const scrollY = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      setVisible(scrollY > 280);
      setProgress(
        docHeight > 0 ? Math.min(100, Math.round((scrollY / docHeight) * 100)) : 0
      );
    }

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  function scrollToTop() {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion ? "auto" : "smooth",
    });
  }

  return (
    <button
      type="button"
      onClick={scrollToTop}
      aria-label="Back to top"
      title={`Back to top (${progress}%)`}
      className={`fixed right-4 bottom-20 z-40 inline-flex items-center gap-1.5 rounded-full border border-indigo-700 bg-indigo-700 px-3.5 py-2.5 text-xs font-semibold text-white shadow-lg transition-all duration-200 hover:bg-indigo-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500 md:right-6 md:bottom-6 dark:border-indigo-500 dark:bg-indigo-600 dark:hover:bg-indigo-500 ${
        visible
          ? "translate-y-0 opacity-100"
          : "pointer-events-none translate-y-3 opacity-0"
      }`}
      tabIndex={visible ? 0 : -1}
      aria-hidden={!visible}
    >
      <ArrowUp className="h-4 w-4" aria-hidden="true" />
      <span className="hidden sm:inline">Top</span>
      <span className="font-mono text-[10px] opacity-90">{progress}%</span>
    </button>
  );
}
