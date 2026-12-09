import { BookMarked } from "lucide-react";
import type { VocabEntry } from "@/lib/glossary";

export function LessonVocabulary({ entries }: { entries: VocabEntry[] }) {
  if (entries.length === 0) return null;

  return (
    <section
      aria-labelledby="lesson-vocab-heading"
      className="mt-8 rounded-2xl border border-indigo-200/80 bg-indigo-50/40 p-5 sm:p-6 dark:border-indigo-900/70 dark:bg-indigo-950/25"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <BookMarked
            className="h-5 w-5 text-indigo-700 dark:text-indigo-300"
            aria-hidden="true"
          />
          <h2
            id="lesson-vocab-heading"
            className="text-base font-bold text-slate-900 sm:text-lg dark:text-white"
          >
            Key Terms &amp; Fresher-Friendly Vocabulary
          </h2>
        </div>
        <span className="rounded-full bg-indigo-100 px-2.5 py-0.5 text-xs font-semibold text-indigo-900 dark:bg-indigo-950 dark:text-indigo-200">
          {entries.length} {entries.length === 1 ? "Term" : "Terms"} Explained
        </span>
      </div>

      <p className="mt-1.5 text-xs leading-relaxed text-slate-600 sm:text-sm dark:text-slate-300">
        New to any technical jargon mentioned in this lesson? Here is every key
        term explained in plain English.
      </p>

      <ul className="mt-4 grid gap-3 sm:grid-cols-2">
        {entries.map((item) => (
          <li
            key={item.term}
            className="rounded-xl border border-slate-200 bg-white p-3.5 shadow-2xs dark:border-slate-800 dark:bg-slate-900"
          >
            <div className="flex flex-wrap items-center justify-between gap-1.5">
              <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                {item.term}
              </h3>
              <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-semibold text-slate-700 dark:bg-slate-800 dark:text-slate-200">
                {item.domain}
              </span>
            </div>
            <p className="mt-1.5 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
              {item.meaning}
              {item.analogy && (
                <span className="mt-1 block font-medium text-emerald-800 dark:text-emerald-300">
                  Analogy: {item.analogy}
                </span>
              )}
            </p>
          </li>
        ))}
      </ul>
    </section>
  );
}
