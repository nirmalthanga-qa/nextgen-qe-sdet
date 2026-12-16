import { Loader2 } from "lucide-react";

export default function Loading() {
  return (
    <div
      role="status"
      aria-live="polite"
      className="mx-auto flex min-h-[50vh] w-full max-w-[1520px] flex-col items-center justify-center gap-3 px-4 py-16 text-center"
    >
      <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-indigo-200 bg-indigo-50 text-indigo-600 shadow-xs dark:border-indigo-900/60 dark:bg-indigo-950/60 dark:text-indigo-300">
        <Loader2 className="h-6 w-6 animate-spin" aria-hidden="true" />
      </div>
      <p className="text-sm font-semibold text-slate-700 dark:text-slate-200">
        Loading NextGen QE content…
      </p>
    </div>
  );
}
