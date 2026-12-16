"use client";

import Link from "next/link";
import { useState } from "react";
import { CheckCircle2, ChevronDown, ChevronUp, ListTree } from "lucide-react";

interface DrawerLesson {
  id: string;
  slug: string;
  title: string;
  orderIndex: number;
}

interface DrawerSection {
  id: string;
  badge: string;
  title: string;
  lessons: DrawerLesson[];
}

interface MobileLessonDrawerProps {
  trackSlug: string;
  trackTitle: string;
  currentLessonId: string;
  completedIds: string[];
  lessons: DrawerLesson[];
  sections: DrawerSection[] | null;
}

export function MobileLessonDrawer({
  trackSlug,
  trackTitle,
  currentLessonId,
  completedIds,
  lessons,
  sections,
}: MobileLessonDrawerProps) {
  const [open, setOpen] = useState(false);
  const completedSet = new Set(completedIds);

  return (
    <div className="mb-4 rounded-2xl border border-slate-200 bg-white shadow-xs lg:hidden dark:border-slate-800 dark:bg-slate-900">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-controls="mobile-track-chapters"
        className="flex w-full items-center justify-between gap-3 px-4 py-3 text-left text-sm font-bold text-slate-900 dark:text-white"
      >
        <span className="inline-flex items-center gap-2 truncate">
          <ListTree className="h-4 w-4 shrink-0 text-indigo-600 dark:text-indigo-400" aria-hidden="true" />
          <span className="truncate">Track Chapters · {trackTitle}</span>
        </span>
        {open ? (
          <ChevronUp className="h-4 w-4 shrink-0 text-slate-500" aria-hidden="true" />
        ) : (
          <ChevronDown className="h-4 w-4 shrink-0 text-slate-500" aria-hidden="true" />
        )}
      </button>

      {open && (
        <div
          id="mobile-track-chapters"
          className="max-h-[60vh] overflow-y-auto border-t border-slate-200 p-3 dark:border-slate-800"
        >
          {sections ? (
            <div className="space-y-4">
              {sections.map((sec) => (
                <div key={sec.id}>
                  <p className="mb-1.5 flex items-center gap-1.5 px-2 text-[11px] font-bold uppercase tracking-wider text-slate-600 dark:text-slate-400">
                    <span className="rounded bg-indigo-100 px-1.5 py-0.5 font-mono text-[10px] text-indigo-800 dark:bg-indigo-950 dark:text-indigo-300">
                      {sec.badge}
                    </span>
                    <span className="truncate">{sec.title}</span>
                  </p>
                  <ol className="space-y-1">
                    {sec.lessons.map((item) => {
                      const isCurrent = item.id === currentLessonId;
                      const isDone = completedSet.has(item.id);
                      return (
                        <li key={item.id}>
                          <Link
                            href={`/tracks/${trackSlug}/${item.slug}`}
                            onClick={() => setOpen(false)}
                            aria-current={isCurrent ? "page" : undefined}
                            className={`flex items-center gap-2 rounded-lg px-2.5 py-2 text-xs font-medium transition ${
                              isCurrent
                                ? "bg-indigo-50 text-indigo-800 dark:bg-indigo-950/70 dark:text-indigo-200"
                                : "text-slate-700 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
                            }`}
                          >
                            <CheckCircle2
                              className={`h-3.5 w-3.5 shrink-0 ${
                                isDone
                                  ? "text-emerald-600 dark:text-emerald-400"
                                  : "text-slate-300 dark:text-slate-600"
                              }`}
                              aria-hidden="true"
                            />
                            <span className="leading-snug">{item.title}</span>
                          </Link>
                        </li>
                      );
                    })}
                  </ol>
                </div>
              ))}
            </div>
          ) : (
            <ol className="space-y-1">
              {lessons.map((item) => {
                const isCurrent = item.id === currentLessonId;
                const isDone = completedSet.has(item.id);
                return (
                  <li key={item.id}>
                    <Link
                      href={`/tracks/${trackSlug}/${item.slug}`}
                      onClick={() => setOpen(false)}
                      aria-current={isCurrent ? "page" : undefined}
                      className={`flex items-center gap-2 rounded-lg px-2.5 py-2 text-xs font-medium transition ${
                        isCurrent
                          ? "bg-indigo-50 text-indigo-800 dark:bg-indigo-950/70 dark:text-indigo-200"
                          : "text-slate-700 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
                      }`}
                    >
                      <CheckCircle2
                        className={`h-3.5 w-3.5 shrink-0 ${
                          isDone
                            ? "text-emerald-600 dark:text-emerald-400"
                            : "text-slate-300 dark:text-slate-600"
                        }`}
                        aria-hidden="true"
                      />
                      <span className="leading-snug">{item.title}</span>
                    </Link>
                  </li>
                );
              })}
            </ol>
          )}
        </div>
      )}
    </div>
  );
}
