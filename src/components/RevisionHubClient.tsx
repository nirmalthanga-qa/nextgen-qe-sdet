"use client";

import { useMemo, useState } from "react";
import {
  Bot,
  ChevronLeft,
  ChevronRight,
  Eye,
  EyeOff,
  Layers,
  Search,
  ShieldCheck,
  Shuffle,
  Table2,
  X,
} from "lucide-react";

export interface RevisionCardItem {
  id: string;
  section: string;
  concept: string;
  definition: string;
  example: string;
  orderIndex: number;
}

interface RevisionHubClientProps {
  items: RevisionCardItem[];
  sections: string[];
  initialQuery: string;
  initialSection: string;
}

function isAiEvalRevisionSection(section: string): boolean {
  const match = section.match(/^(\d+)\./);
  if (match) {
    return Number(match[1]) >= 19;
  }
  return /CT-AI|Python for AI|DeepEval|Promptfoo/i.test(section);
}

export function RevisionHubClient({
  items,
  sections,
  initialQuery,
  initialSection,
}: RevisionHubClientProps) {
  const [activePath, setActivePath] = useState<"traditional" | "ai-eval">(
    initialSection && isAiEvalRevisionSection(initialSection)
      ? "ai-eval"
      : "traditional"
  );
  const [query, setQuery] = useState(initialQuery);
  const [activeSection, setActiveSection] = useState(initialSection);
  const [viewMode, setViewMode] = useState<"table" | "flashcard">("table");
  const [cardIndex, setCardIndex] = useState(0);
  const [revealed, setRevealed] = useState(false);
  const [shuffledOrder, setShuffledOrder] = useState<string[] | null>(null);

  const traditionalItems = useMemo(
    () => items.filter((i) => !isAiEvalRevisionSection(i.section)),
    [items]
  );
  const aiEvalItems = useMemo(
    () => items.filter((i) => isAiEvalRevisionSection(i.section)),
    [items]
  );

  const pathItems = activePath === "traditional" ? traditionalItems : aiEvalItems;
  const pathSections = useMemo(
    () =>
      sections.filter((s) =>
        activePath === "traditional"
          ? !isAiEvalRevisionSection(s)
          : isAiEvalRevisionSection(s)
      ),
    [sections, activePath]
  );

  const filteredItems = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = pathItems.filter((item) => {
      if (activeSection && item.section !== activeSection) return false;
      if (!q) return true;
      return (
        item.concept.toLowerCase().includes(q) ||
        item.definition.toLowerCase().includes(q) ||
        item.example.toLowerCase().includes(q) ||
        item.section.toLowerCase().includes(q)
      );
    });

    if (shuffledOrder && viewMode === "flashcard") {
      const rank = new Map(shuffledOrder.map((id, i) => [id, i]));
      return [...list].sort(
        (a, b) => (rank.get(a.id) ?? 9999) - (rank.get(b.id) ?? 9999)
      );
    }

    return list;
  }, [pathItems, query, activeSection, shuffledOrder, viewMode]);

  const groupedBySection = useMemo(() => {
    const map = new Map<string, RevisionCardItem[]>();
    for (const item of filteredItems) {
      const group = map.get(item.section);
      if (group) {
        group.push(item);
      } else {
        map.set(item.section, [item]);
      }
    }
    return Array.from(map.entries());
  }, [filteredItems]);

  const sectionCounts = useMemo(() => {
    const counts = new Map<string, number>();
    for (const item of items) {
      counts.set(item.section, (counts.get(item.section) ?? 0) + 1);
    }
    return counts;
  }, [items]);

  const safeCardIndex =
    filteredItems.length > 0 ? Math.min(cardIndex, filteredItems.length - 1) : 0;
  const activeCard = filteredItems[safeCardIndex] ?? null;

  function handleSectionChange(section: string) {
    setActiveSection(section);
    setCardIndex(0);
    setRevealed(false);
    setShuffledOrder(null);
  }

  function handleQueryChange(next: string) {
    setQuery(next);
    setCardIndex(0);
    setRevealed(false);
  }

  function handleShuffle() {
    const ids = filteredItems.map((i) => i.id);
    for (let i = ids.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      [ids[i], ids[j]] = [ids[j], ids[i]];
    }
    setShuffledOrder(ids);
    setCardIndex(0);
    setRevealed(false);
  }

  function moveCard(delta: number) {
    if (filteredItems.length === 0) return;
    setCardIndex(
      (prev) => (prev + delta + filteredItems.length) % filteredItems.length
    );
    setRevealed(false);
  }

  return (
    <div className="space-y-6">
      {/* 2-Path Revision Switcher: Traditional QE vs AI Evaluation */}
      <div
        role="tablist"
        aria-label="Choose revision path"
        onKeyDown={(e) => {
          if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
            e.preventDefault();
            setActivePath((prev) => (prev === "traditional" ? "ai-eval" : "traditional"));
            setActiveSection("");
            setCardIndex(0);
            setRevealed(false);
            setShuffledOrder(null);
          }
        }}
        className="grid gap-3 md:grid-cols-2"
      >
        <button
          type="button"
          role="tab"
          aria-selected={activePath === "traditional"}
          onClick={() => {
            setActivePath("traditional");
            setActiveSection("");
            setCardIndex(0);
            setRevealed(false);
            setShuffledOrder(null);
          }}
          className={`flex items-center justify-between gap-3 rounded-2xl border-2 px-5 py-4 text-left transition ${
            activePath === "traditional"
              ? "border-indigo-600 bg-indigo-50/70 shadow-xs dark:border-indigo-500 dark:bg-indigo-950/40"
              : "border-slate-200 bg-white hover:border-indigo-300 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-indigo-700"
          }`}
        >
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-indigo-600 text-white dark:bg-indigo-500">
              <ShieldCheck className="h-5 w-5" aria-hidden="true" />
            </span>
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-indigo-700 dark:text-indigo-300">
                Phase 01 · Revision
              </p>
              <p className="text-sm font-extrabold text-slate-900 sm:text-base dark:text-white">
                Traditional Quality Engineering
              </p>
            </div>
          </div>
          <span className="rounded-full bg-indigo-100 px-2.5 py-1 text-xs font-bold text-indigo-800 dark:bg-indigo-950 dark:text-indigo-200">
            {traditionalItems.length}
          </span>
        </button>

        <button
          type="button"
          role="tab"
          aria-selected={activePath === "ai-eval"}
          onClick={() => {
            setActivePath("ai-eval");
            setActiveSection("");
            setCardIndex(0);
            setRevealed(false);
            setShuffledOrder(null);
          }}
          className={`flex items-center justify-between gap-3 rounded-2xl border-2 px-5 py-4 text-left transition ${
            activePath === "ai-eval"
              ? "border-emerald-600 bg-emerald-50/70 shadow-xs dark:border-emerald-500 dark:bg-emerald-950/40"
              : "border-slate-200 bg-white hover:border-emerald-300 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-emerald-700"
          }`}
        >
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-700 text-white dark:bg-emerald-600">
              <Bot className="h-5 w-5" aria-hidden="true" />
            </span>
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-300">
                Phase 02 · Revision
              </p>
              <p className="text-sm font-extrabold text-slate-900 sm:text-base dark:text-white">
                AI Evaluation &amp; Agentic Quality
              </p>
            </div>
          </div>
          <span className="rounded-full bg-emerald-100 px-2.5 py-1 text-xs font-bold text-emerald-800 dark:bg-emerald-950 dark:text-emerald-200">
            {aiEvalItems.length}
          </span>
        </button>
      </div>

      {/* Controls Bar */}
      <section
        aria-label="Revision guide filters"
        className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5 dark:border-slate-800 dark:bg-slate-900"
      >
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          {/* Search input */}
          <div className="relative flex-1">
            <label htmlFor="revision-search" className="sr-only">
              Filter revision concepts
            </label>
            <Search
              className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400"
              aria-hidden="true"
            />
            <input
              id="revision-search"
              type="search"
              value={query}
              onChange={(e) => handleQueryChange(e.target.value)}
              placeholder="Filter concepts, definitions, or examples..."
              className="w-full rounded-xl border border-slate-300 bg-slate-50 py-2.5 pr-9 pl-10 text-sm text-slate-900 placeholder:text-slate-500 focus:border-indigo-500 focus:bg-white dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100 dark:placeholder:text-slate-400 dark:focus:border-indigo-400 dark:focus:bg-slate-900"
            />
            {query && (
              <button
                type="button"
                onClick={() => handleQueryChange("")}
                aria-label="Clear filter"
                className="absolute top-1/2 right-2.5 -translate-y-1/2 rounded p-1 text-slate-500 hover:bg-slate-200 dark:text-slate-400 dark:hover:bg-slate-800"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            )}
          </div>

          {/* Mode toggle */}
          <div
            role="group"
            aria-label="View mode"
            className="inline-flex rounded-xl border border-slate-200 bg-slate-100 p-1 dark:border-slate-800 dark:bg-slate-950"
          >
            <button
              type="button"
              aria-pressed={viewMode === "table"}
              onClick={() => setViewMode("table")}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                viewMode === "table"
                  ? "bg-white text-indigo-700 shadow-sm dark:bg-slate-800 dark:text-indigo-300"
                  : "text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"
              }`}
            >
              <Table2 className="h-3.5 w-3.5" aria-hidden="true" />
              Study Table
            </button>
            <button
              type="button"
              aria-pressed={viewMode === "flashcard"}
              onClick={() => {
                setViewMode("flashcard");
                setCardIndex(0);
                setRevealed(false);
              }}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                viewMode === "flashcard"
                  ? "bg-white text-indigo-700 shadow-sm dark:bg-slate-800 dark:text-indigo-300"
                  : "text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"
              }`}
            >
              <Layers className="h-3.5 w-3.5" aria-hidden="true" />
              Flashcards
            </button>
          </div>
        </div>

        {/* 16 Section Filter Chips */}
        <div
          role="group"
          aria-label="Filter by section"
          className="mt-4 flex gap-2 overflow-x-auto pb-1 sm:flex-wrap sm:overflow-visible"
        >
          <button
            type="button"
            aria-pressed={activeSection === ""}
            onClick={() => handleSectionChange("")}
            className={`shrink-0 rounded-full border px-3 py-1 text-xs font-semibold transition ${
              activeSection === ""
                ? "border-indigo-600 bg-indigo-600 text-white dark:border-indigo-400 dark:bg-indigo-500"
                : "border-slate-200 bg-slate-50 text-slate-700 hover:border-indigo-300 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
            }`}
          >
            All Sections ({pathItems.length})
          </button>

          {pathSections.map((section) => {
            const active = activeSection === section;
            const shortLabel = section.replace(/^\d+\.\s*/, "");
            return (
              <button
                key={section}
                type="button"
                aria-pressed={active}
                onClick={() => handleSectionChange(active ? "" : section)}
                className={`shrink-0 rounded-full border px-3 py-1 text-xs font-medium transition ${
                  active
                    ? "border-indigo-600 bg-indigo-600 text-white dark:border-indigo-400 dark:bg-indigo-500"
                    : "border-slate-200 bg-slate-50 text-slate-700 hover:border-indigo-300 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                }`}
              >
                {shortLabel} ({sectionCounts.get(section) ?? 0})
              </button>
            );
          })}
        </div>

        <p
          aria-live="polite"
          className="mt-3 text-xs font-medium text-slate-500 dark:text-slate-400"
        >
          Showing <strong className="text-slate-900 dark:text-white">{filteredItems.length}</strong> of{" "}
          {pathItems.length} concepts
          {activeSection ? ` in ${activeSection}` : ""}.
        </p>
      </section>

      {/* Empty State */}
      {filteredItems.length === 0 ? (
        <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center dark:border-slate-800 dark:bg-slate-900">
          <p className="text-base font-semibold text-slate-900 dark:text-white">
            No matching concepts found
          </p>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
            Try clearing your search or switching back to All Sections.
          </p>
          <button
            type="button"
            onClick={() => {
              handleQueryChange("");
              handleSectionChange("");
            }}
            className="mt-4 rounded-xl bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-700 dark:bg-indigo-500"
          >
            Reset filters
          </button>
        </div>
      ) : viewMode === "flashcard" && activeCard ? (
        /* Interview Flashcard Mode */
        <section
          aria-label="Interview flashcard deck"
          className="mx-auto max-w-2xl space-y-4"
        >
          <div className="flex items-center justify-between text-xs font-semibold text-slate-600 dark:text-slate-300">
            <span>
              Card {safeCardIndex + 1} of {filteredItems.length}
            </span>
            <button
              type="button"
              onClick={handleShuffle}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
            >
              <Shuffle className="h-3.5 w-3.5" aria-hidden="true" />
              Shuffle Deck
            </button>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8 dark:border-slate-800 dark:bg-slate-900">
            <span className="inline-block rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300">
              {activeCard.section}
            </span>

            <h2 className="mt-4 text-2xl font-bold text-slate-900 sm:text-3xl dark:text-white">
              {activeCard.concept}
            </h2>

            {revealed ? (
              <div className="mt-6 space-y-4 border-t border-slate-200 pt-5 dark:border-slate-800">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    Simple Definition
                  </p>
                  <p className="mt-1 text-base leading-relaxed text-slate-800 dark:text-slate-100">
                    {activeCard.definition}
                  </p>
                </div>
                <div className="rounded-xl border border-emerald-200 bg-emerald-50/70 p-4 dark:border-emerald-900/70 dark:bg-emerald-950/40">
                  <p className="text-xs font-semibold uppercase tracking-wider text-emerald-800 dark:text-emerald-300">
                    Real-World Example
                  </p>
                  <p className="mt-1 text-sm leading-relaxed text-emerald-950 dark:text-emerald-100">
                    {activeCard.example}
                  </p>
                </div>
              </div>
            ) : (
              <p className="mt-6 rounded-xl border border-dashed border-slate-300 bg-slate-50 p-6 text-center text-sm text-slate-600 dark:border-slate-700 dark:bg-slate-950/60 dark:text-slate-300">
                Test yourself mentally, then reveal the definition &amp;
                interview example below.
              </p>
            )}

            <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => moveCard(-1)}
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
              >
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                Previous
              </button>

              <button
                type="button"
                onClick={() => setRevealed((v) => !v)}
                className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-indigo-700 dark:bg-indigo-500 dark:hover:bg-indigo-400"
              >
                {revealed ? (
                  <>
                    <EyeOff className="h-4 w-4" aria-hidden="true" />
                    Hide Answer
                  </>
                ) : (
                  <>
                    <Eye className="h-4 w-4" aria-hidden="true" />
                    Reveal Answer
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={() => moveCard(1)}
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
              >
                Next
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </section>
      ) : (
        /* Study Table View (Responsive: table on md+, stacked cards on mobile) */
        <div className="space-y-8">
          {groupedBySection.map(([sectionName, groupItems]) => (
            <section
              key={sectionName}
              aria-labelledby={`sec-${sectionName}`}
              className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900"
            >
              <div className="flex items-center justify-between border-b border-slate-200 bg-slate-50 px-4 py-3 sm:px-6 dark:border-slate-800 dark:bg-slate-950/60">
                <h2
                  id={`sec-${sectionName}`}
                  className="text-base font-bold text-slate-900 dark:text-white"
                >
                  {sectionName}
                </h2>
                <span className="rounded-full bg-indigo-100 px-2.5 py-0.5 text-xs font-semibold text-indigo-800 dark:bg-indigo-950 dark:text-indigo-300">
                  {groupItems.length}
                </span>
              </div>

              {/* Desktop Table */}
              <div className="hidden overflow-x-auto md:block">
                <table className="w-full text-left text-sm">
                  <thead className="border-b border-slate-200 bg-slate-50/70 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-400">
                    <tr>
                      <th scope="col" className="w-1/4 px-6 py-3">
                        Concept
                      </th>
                      <th scope="col" className="w-2/5 px-6 py-3">
                        Simple Definition
                      </th>
                      <th scope="col" className="w-[35%] px-6 py-3">
                        Example
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                    {groupItems.map((item) => (
                      <tr
                        key={item.id}
                        className="align-top transition hover:bg-slate-50/80 dark:hover:bg-slate-800/40"
                      >
                        <th
                          scope="row"
                          className="px-6 py-4 font-semibold text-slate-900 dark:text-white"
                        >
                          {item.concept}
                        </th>
                        <td className="px-6 py-4 leading-relaxed text-slate-700 dark:text-slate-300">
                          {item.definition}
                        </td>
                        <td className="px-6 py-4 leading-relaxed text-slate-600 dark:text-slate-300">
                          {item.example}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Mobile Stacked Cards */}
              <ul className="divide-y divide-slate-200 md:hidden dark:divide-slate-800">
                {groupItems.map((item) => (
                  <li key={item.id} className="space-y-2 p-4">
                    <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                      {item.concept}
                    </h3>
                    <p className="text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                      {item.definition}
                    </p>
                    <p className="rounded-lg bg-slate-50 p-2.5 text-xs leading-relaxed text-slate-600 dark:bg-slate-950/70 dark:text-slate-300">
                      <span className="font-semibold text-emerald-700 dark:text-emerald-400">
                        Example:{" "}
                      </span>
                      {item.example}
                    </p>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      )}
    </div>
  );
}
