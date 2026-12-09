import Link from "next/link";
import { CheckCircle2, ExternalLink } from "lucide-react";

export default function PlaygroundPopupPage() {
  return (
    <main className="mx-auto max-w-2xl px-4 py-12 sm:px-6">
      <div className="rounded-2xl border border-emerald-200 bg-white p-6 shadow-sm sm:p-8 dark:border-emerald-900 dark:bg-slate-900">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-100 px-3 py-1 text-xs font-bold text-emerald-900 dark:bg-emerald-950 dark:text-emerald-300">
          <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
          New Tab Target Verified
        </span>
        <h1 className="mt-4 text-2xl font-extrabold text-slate-900 dark:text-white">
          Playground Child Window Loaded
        </h1>
        <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
          Awesome! Your Playwright test successfully opened and switched focus
          to a newly spawned browser tab using{" "}
          <code>Promise.all([context.waitForEvent(&apos;page&apos;), ...])</code>.
        </p>

        <div className="mt-5 flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-semibold text-emerald-800 dark:border-slate-800 dark:bg-slate-950 dark:text-emerald-300">
          <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>Popup Status: Ready for Multi-Tab Assertions</span>
        </div>

        <div className="mt-6">
          <Link
            href="/playground"
            className="inline-flex items-center rounded-xl bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-700 dark:bg-indigo-500"
          >
            Return to Playground
          </Link>
        </div>
      </div>
    </main>
  );
}
