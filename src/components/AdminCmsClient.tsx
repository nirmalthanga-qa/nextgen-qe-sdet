"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useMemo, useState, type FormEvent } from "react";
import {
  AlertCircle,
  BookOpen,
  CheckCircle2,
  ExternalLink,
  Eye,
  EyeOff,
  Layers,
  Loader2,
  Pencil,
  Plus,
  Search,
  ShieldCheck,
  Trash2,
  Users,
} from "lucide-react";

export interface AdminLesson {
  id: string;
  trackId: string;
  slug: string;
  title: string;
  contentMd: string;
  codeSnippet: string | null;
  orderIndex: number;
  isPublished: boolean;
}

export interface AdminTrack {
  id: string;
  slug: string;
  title: string;
  description: string;
  orderIndex: number;
  isPublished: boolean;
  lessons: AdminLesson[];
}

export interface AdminRevisionItem {
  id: string;
  section: string;
  concept: string;
  definition: string;
  example: string;
  orderIndex: number;
}

export interface AdminInterviewQuestion {
  id: string;
  category: string;
  difficulty: "FOUNDATIONAL" | "SENIOR" | "LEAD";
  question: string;
  answerMd: string;
  followUpTip: string | null;
  codeExample: string | null;
  orderIndex: number;
}

interface AdminCmsClientProps {
  adminName: string;
  metrics: {
    users: number;
    tracks: number;
    lessons: number;
    revisionItems: number;
    quizzes: number;
  };
  initialTracks: AdminTrack[];
  initialRevisionItems: AdminRevisionItem[];
  initialInterviewQuestions: AdminInterviewQuestion[];
}

function toKebabCase(input: string): string {
  return input
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export function AdminCmsClient({
  adminName,
  metrics,
  initialTracks,
  initialRevisionItems,
  initialInterviewQuestions,
}: AdminCmsClientProps) {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<
    "tracks" | "lessons" | "revision" | "interview"
  >("tracks");
  const [tracks, setTracks] = useState<AdminTrack[]>(initialTracks);
  const [revisionItems, setRevisionItems] =
    useState<AdminRevisionItem[]>(initialRevisionItems);
  const [interviewQuestions, setInterviewQuestions] = useState<
    AdminInterviewQuestion[]
  >(initialInterviewQuestions);
  const [banner, setBanner] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);
  const [busy, setBusy] = useState(false);

  // Track form state
  const [editingTrackId, setEditingTrackId] = useState<string | null>(null);
  const [trackTitle, setTrackTitle] = useState("");
  const [trackSlug, setTrackSlug] = useState("");
  const [trackDesc, setTrackDesc] = useState("");
  const [trackOrder, setTrackOrder] = useState(initialTracks.length + 1);
  const [trackPublished, setTrackPublished] = useState(true);

  // Lesson form state
  const [editingLessonId, setEditingLessonId] = useState<string | null>(null);
  const [lessonTrackId, setLessonTrackId] = useState(
    initialTracks[0]?.id ?? ""
  );
  const [lessonTitle, setLessonTitle] = useState("");
  const [lessonSlug, setLessonSlug] = useState("");
  const [lessonOrder, setLessonOrder] = useState(1);
  const [lessonPublished, setLessonPublished] = useState(true);
  const [lessonContent, setLessonContent] = useState("");
  const [lessonCode, setLessonCode] = useState("");

  // Revision form state
  const sections = useMemo(
    () => Array.from(new Set(revisionItems.map((i) => i.section))),
    [revisionItems]
  );
  const [editingRevisionId, setEditingRevisionId] = useState<string | null>(
    null
  );
  const [revSection, setRevSection] = useState(sections[0] ?? "");
  const [revConcept, setRevConcept] = useState("");
  const [revDefinition, setRevDefinition] = useState("");
  const [revExample, setRevExample] = useState("");
  const [revSearch, setRevSearch] = useState("");

  // Interview question form state
  const iqCategories = useMemo(
    () => Array.from(new Set(interviewQuestions.map((i) => i.category))),
    [interviewQuestions]
  );
  const [editingIqId, setEditingIqId] = useState<string | null>(null);
  const [iqCategory, setIqCategory] = useState(
    initialInterviewQuestions[0]?.category ?? "QA Foundations & ISTQB"
  );
  const [iqDifficulty, setIqDifficulty] = useState<
    "FOUNDATIONAL" | "SENIOR" | "LEAD"
  >("SENIOR");
  const [iqQuestion, setIqQuestion] = useState("");
  const [iqAnswer, setIqAnswer] = useState("");
  const [iqFollowUp, setIqFollowUp] = useState("");
  const [iqCode, setIqCode] = useState("");
  const [iqSearch, setIqSearch] = useState("");

  const filteredInterview = useMemo(() => {
    const q = iqSearch.trim().toLowerCase();
    if (!q) return interviewQuestions;
    return interviewQuestions.filter(
      (i) =>
        i.question.toLowerCase().includes(q) ||
        i.category.toLowerCase().includes(q)
    );
  }, [interviewQuestions, iqSearch]);

  const allLessons = useMemo(
    () =>
      tracks.flatMap((t) =>
        t.lessons.map((l) => ({
          ...l,
          trackTitle: t.title,
          trackSlug: t.slug,
        }))
      ),
    [tracks]
  );

  const filteredRevision = useMemo(() => {
    const q = revSearch.trim().toLowerCase();
    if (!q) return revisionItems.slice(0, 30);
    return revisionItems
      .filter(
        (i) =>
          i.concept.toLowerCase().includes(q) ||
          i.section.toLowerCase().includes(q) ||
          i.definition.toLowerCase().includes(q)
      )
      .slice(0, 40);
  }, [revisionItems, revSearch]);

  function resetTrackForm() {
    setEditingTrackId(null);
    setTrackTitle("");
    setTrackSlug("");
    setTrackDesc("");
    setTrackOrder(tracks.length + 1);
    setTrackPublished(true);
  }

  function resetLessonForm() {
    setEditingLessonId(null);
    setLessonTitle("");
    setLessonSlug("");
    setLessonOrder(1);
    setLessonPublished(true);
    setLessonContent("");
    setLessonCode("");
  }

  function resetRevisionForm() {
    setEditingRevisionId(null);
    setRevConcept("");
    setRevDefinition("");
    setRevExample("");
  }

  function resetIqForm() {
    setEditingIqId(null);
    setIqQuestion("");
    setIqAnswer("");
    setIqFollowUp("");
    setIqCode("");
    setIqDifficulty("SENIOR");
  }

  async function handleIqSubmit(e: FormEvent) {
    e.preventDefault();
    setBanner(null);
    setBusy(true);
    try {
      const payload = {
        category: iqCategory,
        difficulty: iqDifficulty,
        question: iqQuestion,
        answerMd: iqAnswer,
        followUpTip: iqFollowUp.trim() || null,
        codeExample: iqCode.trim() || null,
      };
      const url = editingIqId
        ? `/api/admin/interview-questions/${editingIqId}`
        : "/api/admin/interview-questions";
      const method = editingIqId ? "PATCH" : "POST";

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok) {
        setBanner({
          type: "error",
          text: data.error ?? "Failed to save interview question.",
        });
        return;
      }

      const saved: AdminInterviewQuestion = data.question;
      if (editingIqId) {
        setInterviewQuestions((prev) =>
          prev.map((q) => (q.id === saved.id ? saved : q))
        );
        setBanner({ type: "success", text: "Updated interview question." });
      } else {
        setInterviewQuestions((prev) => [saved, ...prev]);
        setBanner({ type: "success", text: "Added new interview question." });
      }
      resetIqForm();
      router.refresh();
    } finally {
      setBusy(false);
    }
  }

  async function deleteIqItem(item: AdminInterviewQuestion) {
    if (!window.confirm(`Delete interview question "${item.question}"?`)) return;
    setBanner(null);
    const res = await fetch(`/api/admin/interview-questions/${item.id}`, {
      method: "DELETE",
    });
    if (res.ok) {
      setInterviewQuestions((prev) => prev.filter((q) => q.id !== item.id));
      setBanner({ type: "success", text: "Deleted interview question." });
      router.refresh();
    }
  }

  async function handleTrackSubmit(e: FormEvent) {
    e.preventDefault();
    setBanner(null);
    setBusy(true);

    try {
      const payload = {
        title: trackTitle,
        slug: trackSlug || toKebabCase(trackTitle),
        description: trackDesc,
        orderIndex: Number(trackOrder),
        isPublished: trackPublished,
      };

      const url = editingTrackId
        ? `/api/admin/tracks/${editingTrackId}`
        : "/api/admin/tracks";
      const method = editingTrackId ? "PATCH" : "POST";

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();

      if (!res.ok) {
        setBanner({ type: "error", text: data.error ?? "Failed to save track." });
        return;
      }

      if (editingTrackId) {
        setTracks((prev) =>
          prev
            .map((t) =>
              t.id === editingTrackId ? { ...t, ...data.track } : t
            )
            .sort((a, b) => a.orderIndex - b.orderIndex)
        );
        setBanner({ type: "success", text: `Updated track "${data.track.title}".` });
      } else {
        setTracks((prev) =>
          [...prev, { ...data.track, lessons: [] }].sort(
            (a, b) => a.orderIndex - b.orderIndex
          )
        );
        setBanner({ type: "success", text: `Created track "${data.track.title}".` });
      }

      resetTrackForm();
      router.refresh();
    } finally {
      setBusy(false);
    }
  }

  async function toggleTrackPublished(track: AdminTrack) {
    setBanner(null);
    const res = await fetch(`/api/admin/tracks/${track.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ isPublished: !track.isPublished }),
    });
    const data = await res.json();
    if (res.ok) {
      setTracks((prev) =>
        prev.map((t) => (t.id === track.id ? { ...t, ...data.track } : t))
      );
      setBanner({
        type: "success",
        text: `Track "${track.title}" is now ${data.track.isPublished ? "Published" : "Draft"}.`,
      });
      router.refresh();
    } else {
      setBanner({ type: "error", text: data.error ?? "Failed to update track." });
    }
  }

  async function deleteTrack(track: AdminTrack) {
    if (
      !window.confirm(
        `Delete track "${track.title}" and all ${track.lessons.length} of its lessons?`
      )
    ) {
      return;
    }
    setBanner(null);
    const res = await fetch(`/api/admin/tracks/${track.id}`, {
      method: "DELETE",
    });
    if (res.ok) {
      setTracks((prev) => prev.filter((t) => t.id !== track.id));
      setBanner({ type: "success", text: `Deleted track "${track.title}".` });
      router.refresh();
    } else {
      const data = await res.json();
      setBanner({ type: "error", text: data.error ?? "Failed to delete track." });
    }
  }

  async function handleLessonSubmit(e: FormEvent) {
    e.preventDefault();
    setBanner(null);
    setBusy(true);

    try {
      const payload = {
        trackId: lessonTrackId,
        title: lessonTitle,
        slug: lessonSlug || toKebabCase(lessonTitle),
        contentMd: lessonContent,
        codeSnippet: lessonCode.trim() || null,
        orderIndex: Number(lessonOrder),
        isPublished: lessonPublished,
      };

      const url = editingLessonId
        ? `/api/admin/lessons/${editingLessonId}`
        : "/api/admin/lessons";
      const method = editingLessonId ? "PATCH" : "POST";

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();

      if (!res.ok) {
        setBanner({ type: "error", text: data.error ?? "Failed to save lesson." });
        return;
      }

      const saved: AdminLesson = data.lesson;
      setTracks((prev) =>
        prev.map((track) => {
          const without = track.lessons.filter((l) => l.id !== saved.id);
          if (track.id !== saved.trackId) {
            return { ...track, lessons: without };
          }
          return {
            ...track,
            lessons: [...without, saved].sort(
              (a, b) => a.orderIndex - b.orderIndex
            ),
          };
        })
      );

      setBanner({
        type: "success",
        text: editingLessonId
          ? `Updated lesson "${saved.title}".`
          : `Created lesson "${saved.title}".`,
      });
      resetLessonForm();
      router.refresh();
    } finally {
      setBusy(false);
    }
  }

  async function toggleLessonPublished(lesson: AdminLesson) {
    setBanner(null);
    const res = await fetch(`/api/admin/lessons/${lesson.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ isPublished: !lesson.isPublished }),
    });
    const data = await res.json();
    if (res.ok) {
      const updated: AdminLesson = data.lesson;
      setTracks((prev) =>
        prev.map((t) =>
          t.id === updated.trackId
            ? {
                ...t,
                lessons: t.lessons.map((l) =>
                  l.id === updated.id ? updated : l
                ),
              }
            : t
        )
      );
      setBanner({
        type: "success",
        text: `Lesson "${updated.title}" is now ${updated.isPublished ? "Published" : "Draft"}.`,
      });
      router.refresh();
    }
  }

  async function deleteLesson(lesson: AdminLesson) {
    if (!window.confirm(`Delete lesson "${lesson.title}"?`)) return;
    setBanner(null);
    const res = await fetch(`/api/admin/lessons/${lesson.id}`, {
      method: "DELETE",
    });
    if (res.ok) {
      setTracks((prev) =>
        prev.map((t) => ({
          ...t,
          lessons: t.lessons.filter((l) => l.id !== lesson.id),
        }))
      );
      setBanner({ type: "success", text: `Deleted lesson "${lesson.title}".` });
      router.refresh();
    }
  }

  async function handleRevisionSubmit(e: FormEvent) {
    e.preventDefault();
    setBanner(null);
    setBusy(true);

    try {
      const payload = {
        section: revSection,
        concept: revConcept,
        definition: revDefinition,
        example: revExample,
      };
      const url = editingRevisionId
        ? `/api/admin/revision-items/${editingRevisionId}`
        : "/api/admin/revision-items";
      const method = editingRevisionId ? "PATCH" : "POST";

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();

      if (!res.ok) {
        setBanner({
          type: "error",
          text: data.error ?? "Failed to save revision concept.",
        });
        return;
      }

      const saved: AdminRevisionItem = data.item;
      if (editingRevisionId) {
        setRevisionItems((prev) =>
          prev.map((i) => (i.id === saved.id ? saved : i))
        );
        setBanner({ type: "success", text: `Updated concept "${saved.concept}".` });
      } else {
        setRevisionItems((prev) => [saved, ...prev]);
        setBanner({ type: "success", text: `Added concept "${saved.concept}".` });
      }

      resetRevisionForm();
      router.refresh();
    } finally {
      setBusy(false);
    }
  }

  async function deleteRevisionItem(item: AdminRevisionItem) {
    if (!window.confirm(`Delete revision concept "${item.concept}"?`)) return;
    setBanner(null);
    const res = await fetch(`/api/admin/revision-items/${item.id}`, {
      method: "DELETE",
    });
    if (res.ok) {
      setRevisionItems((prev) => prev.filter((i) => i.id !== item.id));
      setBanner({ type: "success", text: `Deleted concept "${item.concept}".` });
      router.refresh();
    }
  }

  const metricCards = [
    { label: "Tracks", value: tracks.length, icon: Layers },
    { label: "Lessons", value: allLessons.length, icon: BookOpen },
    { label: "Revision Concepts", value: revisionItems.length, icon: Search },
    { label: "Users", value: metrics.users, icon: Users },
  ];

  return (
    <div className="space-y-8">
      {/* Header & Swagger Link */}
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-800 dark:border-emerald-800 dark:bg-emerald-950/70 dark:text-emerald-300">
            <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
            Admin CMS · Signed in as {adminName}
          </div>
          <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">
            Content Management Dashboard
          </h1>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
            Create, edit, publish, or remove Tracks, Lessons, and Revision Guide
            concepts directly in PostgreSQL.
          </p>
        </div>

        <a
          href="/api/docs"
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-800 transition hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:bg-slate-800"
        >
          Open Swagger API Docs
          <ExternalLink className="h-4 w-4" aria-hidden="true" />
        </a>
      </header>

      {/* Metrics Row */}
      <dl className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {metricCards.map((card) => {
          const Icon = card.icon;
          return (
            <div
              key={card.label}
              className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900"
            >
              <dt className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                <Icon className="h-4 w-4 text-indigo-600 dark:text-indigo-400" aria-hidden="true" />
                {card.label}
              </dt>
              <dd className="mt-2 text-2xl font-extrabold text-slate-900 dark:text-white">
                {card.value}
              </dd>
            </div>
          );
        })}
      </dl>

      {/* Live Status Banner */}
      {banner && (
        <div
          role={banner.type === "error" ? "alert" : "status"}
          className={`flex items-center gap-2 rounded-xl border p-3.5 text-sm font-medium ${
            banner.type === "success"
              ? "border-emerald-200 bg-emerald-50 text-emerald-900 dark:border-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-200"
              : "border-red-200 bg-red-50 text-red-900 dark:border-red-800 dark:bg-red-950/60 dark:text-red-200"
          }`}
        >
          {banner.type === "success" ? (
            <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
          ) : (
            <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
          )}
          <span>{banner.text}</span>
        </div>
      )}

      {/* CMS Tabs */}
      <div
        role="tablist"
        aria-label="Admin CMS sections"
        className="flex flex-wrap gap-2 border-b border-slate-200 pb-3 dark:border-slate-800"
      >
        {(
          [
            { id: "tracks", label: `Tracks (${tracks.length})` },
            { id: "lessons", label: `Lessons (${allLessons.length})` },
            {
              id: "revision",
              label: `Revision Guide (${revisionItems.length})`,
            },
            {
              id: "interview",
              label: `Interview Q&A (${interviewQuestions.length})`,
            },
          ] as const
        ).map((tab) => {
          const selected = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={selected}
              onClick={() => setActiveTab(tab.id)}
              className={`rounded-xl px-4 py-2 text-sm font-semibold transition ${
                selected
                  ? "bg-indigo-600 text-white dark:bg-indigo-500"
                  : "bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800"
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* TAB 1: TRACKS */}
      {activeTab === "tracks" && (
        <div className="grid gap-6 lg:grid-cols-[380px_minmax(0,1fr)]">
          <form
            onSubmit={handleTrackSubmit}
            className="space-y-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900"
          >
            <h2 className="flex items-center gap-2 text-base font-bold text-slate-900 dark:text-white">
              <Plus className="h-4 w-4 text-indigo-600 dark:text-indigo-400" aria-hidden="true" />
              {editingTrackId ? "Edit Track" : "Create New Track"}
            </h2>

            <div>
              <label htmlFor="track-title" className="block text-xs font-semibold text-slate-700 dark:text-slate-200">
                Track Title
              </label>
              <input
                id="track-title"
                required
                minLength={3}
                value={trackTitle}
                onChange={(e) => {
                  setTrackTitle(e.target.value);
                  if (!editingTrackId) setTrackSlug(toKebabCase(e.target.value));
                }}
                placeholder="Mobile & PWA Testing"
                className="mt-1 w-full rounded-xl border border-slate-300 bg-slate-50 px-3 py-2 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
              />
            </div>

            <div className="grid grid-cols-3 gap-3">
              <div className="col-span-2">
                <label htmlFor="track-slug" className="block text-xs font-semibold text-slate-700 dark:text-slate-200">
                  Slug (URL)
                </label>
                <input
                  id="track-slug"
                  required
                  value={trackSlug}
                  onChange={(e) => setTrackSlug(e.target.value)}
                  placeholder="mobile-pwa-testing"
                  className="mt-1 w-full rounded-xl border border-slate-300 bg-slate-50 px-3 py-2 font-mono text-xs text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
                />
              </div>
              <div>
                <label htmlFor="track-order" className="block text-xs font-semibold text-slate-700 dark:text-slate-200">
                  Order
                </label>
                <input
                  id="track-order"
                  type="number"
                  min={0}
                  value={trackOrder}
                  onChange={(e) => setTrackOrder(Number(e.target.value))}
                  className="mt-1 w-full rounded-xl border border-slate-300 bg-slate-50 px-3 py-2 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
                />
              </div>
            </div>

            <div>
              <label htmlFor="track-desc" className="block text-xs font-semibold text-slate-700 dark:text-slate-200">
                Description
              </label>
              <textarea
                id="track-desc"
                required
                minLength={10}
                rows={3}
                value={trackDesc}
                onChange={(e) => setTrackDesc(e.target.value)}
                placeholder="What learners will master in this track..."
                className="mt-1 w-full rounded-xl border border-slate-300 bg-slate-50 px-3 py-2 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
              />
            </div>

            <label className="flex items-center gap-2 text-sm text-slate-700 dark:text-slate-200">
              <input
                type="checkbox"
                checked={trackPublished}
                onChange={(e) => setTrackPublished(e.target.checked)}
                className="h-4 w-4 accent-indigo-600"
              />
              Published (visible on public Roadmap)
            </label>

            <div className="flex items-center gap-2 pt-1">
              <button
                type="submit"
                disabled={busy}
                className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-700 disabled:opacity-60 dark:bg-indigo-500"
              >
                {busy && <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />}
                {editingTrackId ? "Save Track" : "Create Track"}
              </button>
              {editingTrackId && (
                <button
                  type="button"
                  onClick={resetTrackForm}
                  className="rounded-xl border border-slate-300 px-3 py-2 text-sm font-medium text-slate-700 dark:border-slate-700 dark:text-slate-200"
                >
                  Cancel
                </button>
              )}
            </div>
          </form>

          <div className="space-y-3">
            {tracks.map((track) => (
              <div
                key={track.id}
                className="flex flex-col justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-4 sm:flex-row sm:items-center dark:border-slate-800 dark:bg-slate-900"
              >
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded bg-slate-100 px-2 py-0.5 font-mono text-xs font-bold text-slate-800 dark:bg-slate-800 dark:text-slate-200">
                      0{track.orderIndex}
                    </span>
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                        track.isPublished
                          ? "bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300"
                          : "bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300"
                      }`}
                    >
                      {track.isPublished ? "Published" : "Draft"}
                    </span>
                    <span className="text-xs text-slate-500 dark:text-slate-400">
                      {track.lessons.length} lessons
                    </span>
                  </div>
                  <p className="mt-1.5 text-base font-bold text-slate-900 dark:text-white">
                    {track.title}
                  </p>
                  <p className="font-mono text-xs text-slate-500 dark:text-slate-400">
                    /tracks/{track.slug}
                  </p>
                </div>

                <div className="flex shrink-0 flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => toggleTrackPublished(track)}
                    className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
                  >
                    {track.isPublished ? (
                      <>
                        <EyeOff className="h-3.5 w-3.5" aria-hidden="true" />
                        Unpublish
                      </>
                    ) : (
                      <>
                        <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                        Publish
                      </>
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setEditingTrackId(track.id);
                      setTrackTitle(track.title);
                      setTrackSlug(track.slug);
                      setTrackDesc(track.description);
                      setTrackOrder(track.orderIndex);
                      setTrackPublished(track.isPublished);
                    }}
                    aria-label={`Edit ${track.title}`}
                    className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs font-semibold text-indigo-700 hover:bg-indigo-50 dark:border-slate-700 dark:text-indigo-300 dark:hover:bg-indigo-950/50"
                  >
                    <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
                    Edit
                  </button>
                  <button
                    type="button"
                    onClick={() => deleteTrack(track)}
                    aria-label={`Delete ${track.title}`}
                    className="inline-flex items-center gap-1 rounded-lg border border-red-200 px-2.5 py-1.5 text-xs font-semibold text-red-700 hover:bg-red-50 dark:border-red-900 dark:text-red-300 dark:hover:bg-red-950/50"
                  >
                    <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 2: LESSONS */}
      {activeTab === "lessons" && (
        <div className="grid gap-6 lg:grid-cols-[420px_minmax(0,1fr)]">
          <form
            onSubmit={handleLessonSubmit}
            className="space-y-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900"
          >
            <h2 className="flex items-center gap-2 text-base font-bold text-slate-900 dark:text-white">
              <Plus className="h-4 w-4 text-indigo-600 dark:text-indigo-400" aria-hidden="true" />
              {editingLessonId ? "Edit Lesson" : "Create New Lesson"}
            </h2>

            <div>
              <label htmlFor="lesson-track" className="block text-xs font-semibold text-slate-700 dark:text-slate-200">
                Parent Track
              </label>
              <select
                id="lesson-track"
                required
                value={lessonTrackId}
                onChange={(e) => setLessonTrackId(e.target.value)}
                className="mt-1 w-full rounded-xl border border-slate-300 bg-slate-50 px-3 py-2 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
              >
                {tracks.map((t) => (
                  <option key={t.id} value={t.id}>
                    Track 0{t.orderIndex}: {t.title}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="lesson-title" className="block text-xs font-semibold text-slate-700 dark:text-slate-200">
                Lesson Title
              </label>
              <input
                id="lesson-title"
                required
                minLength={3}
                value={lessonTitle}
                onChange={(e) => {
                  setLessonTitle(e.target.value);
                  if (!editingLessonId) setLessonSlug(toKebabCase(e.target.value));
                }}
                placeholder="API Chaining with APIRequestContext"
                className="mt-1 w-full rounded-xl border border-slate-300 bg-slate-50 px-3 py-2 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
              />
            </div>

            <div className="grid grid-cols-3 gap-3">
              <div className="col-span-2">
                <label htmlFor="lesson-slug" className="block text-xs font-semibold text-slate-700 dark:text-slate-200">
                  Slug
                </label>
                <input
                  id="lesson-slug"
                  required
                  value={lessonSlug}
                  onChange={(e) => setLessonSlug(e.target.value)}
                  placeholder="api-chaining"
                  className="mt-1 w-full rounded-xl border border-slate-300 bg-slate-50 px-3 py-2 font-mono text-xs text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
                />
              </div>
              <div>
                <label htmlFor="lesson-order" className="block text-xs font-semibold text-slate-700 dark:text-slate-200">
                  Order
                </label>
                <input
                  id="lesson-order"
                  type="number"
                  min={1}
                  value={lessonOrder}
                  onChange={(e) => setLessonOrder(Number(e.target.value))}
                  className="mt-1 w-full rounded-xl border border-slate-300 bg-slate-50 px-3 py-2 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
                />
              </div>
            </div>

            <div>
              <label htmlFor="lesson-content" className="block text-xs font-semibold text-slate-700 dark:text-slate-200">
                Lesson Content (Markdown)
              </label>
              <textarea
                id="lesson-content"
                required
                minLength={10}
                rows={5}
                value={lessonContent}
                onChange={(e) => setLessonContent(e.target.value)}
                placeholder="## Key Concepts&#10;- Point 1&#10;- Point 2"
                className="mt-1 w-full rounded-xl border border-slate-300 bg-slate-50 px-3 py-2 font-mono text-xs text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
              />
            </div>

            <div>
              <label htmlFor="lesson-code" className="block text-xs font-semibold text-slate-700 dark:text-slate-200">
                Code Snippet (Optional)
              </label>
              <textarea
                id="lesson-code"
                rows={4}
                value={lessonCode}
                onChange={(e) => setLessonCode(e.target.value)}
                placeholder="test('creates order via API', async ({ request }) => { ... });"
                className="mt-1 w-full rounded-xl border border-slate-300 bg-slate-50 px-3 py-2 font-mono text-xs text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
              />
            </div>

            <label className="flex items-center gap-2 text-sm text-slate-700 dark:text-slate-200">
              <input
                type="checkbox"
                checked={lessonPublished}
                onChange={(e) => setLessonPublished(e.target.checked)}
                className="h-4 w-4 accent-indigo-600"
              />
              Published
            </label>

            <div className="flex items-center gap-2 pt-1">
              <button
                type="submit"
                disabled={busy}
                className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-700 disabled:opacity-60 dark:bg-indigo-500"
              >
                {busy && <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />}
                {editingLessonId ? "Save Lesson" : "Create Lesson"}
              </button>
              {editingLessonId && (
                <button
                  type="button"
                  onClick={resetLessonForm}
                  className="rounded-xl border border-slate-300 px-3 py-2 text-sm font-medium text-slate-700 dark:border-slate-700 dark:text-slate-200"
                >
                  Cancel
                </button>
              )}
            </div>
          </form>

          <div className="space-y-3">
            {allLessons.map((lesson) => (
              <div
                key={lesson.id}
                className="flex flex-col justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-4 sm:flex-row sm:items-center dark:border-slate-800 dark:bg-slate-900"
              >
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded bg-indigo-50 px-2 py-0.5 text-xs font-semibold text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300">
                      {lesson.trackTitle}
                    </span>
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                        lesson.isPublished
                          ? "bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300"
                          : "bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300"
                      }`}
                    >
                      {lesson.isPublished ? "Published" : "Draft"}
                    </span>
                  </div>
                  <p className="mt-1.5 text-base font-bold text-slate-900 dark:text-white">
                    {lesson.title}
                  </p>
                  <Link
                    href={`/tracks/${lesson.trackSlug}/${lesson.slug}`}
                    className="font-mono text-xs text-indigo-600 hover:underline dark:text-indigo-400"
                  >
                    /tracks/{lesson.trackSlug}/{lesson.slug} →
                  </Link>
                </div>

                <div className="flex shrink-0 flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => toggleLessonPublished(lesson)}
                    className="rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
                  >
                    {lesson.isPublished ? "Unpublish" : "Publish"}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setEditingLessonId(lesson.id);
                      setLessonTrackId(lesson.trackId);
                      setLessonTitle(lesson.title);
                      setLessonSlug(lesson.slug);
                      setLessonOrder(lesson.orderIndex);
                      setLessonPublished(lesson.isPublished);
                      setLessonContent(lesson.contentMd);
                      setLessonCode(lesson.codeSnippet ?? "");
                    }}
                    className="rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs font-semibold text-indigo-700 hover:bg-indigo-50 dark:border-slate-700 dark:text-indigo-300 dark:hover:bg-indigo-950/80"
                  >
                    Edit
                  </button>
                  <button
                    type="button"
                    onClick={() => deleteLesson(lesson)}
                    className="rounded-lg border border-red-200 px-2.5 py-1.5 text-xs font-semibold text-red-700 hover:bg-red-50 dark:border-red-900 dark:text-red-300 dark:hover:bg-red-950/60"
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 3: REVISION GUIDE */}
      {activeTab === "revision" && (
        <div className="grid gap-6 lg:grid-cols-[400px_minmax(0,1fr)]">
          <form
            onSubmit={handleRevisionSubmit}
            className="space-y-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900"
          >
            <h2 className="flex items-center gap-2 text-base font-bold text-slate-900 dark:text-white">
              <Plus className="h-4 w-4 text-indigo-600 dark:text-indigo-400" aria-hidden="true" />
              {editingRevisionId ? "Edit Revision Concept" : "Add Revision Concept"}
            </h2>

            <div>
              <label htmlFor="rev-section" className="block text-xs font-semibold text-slate-700 dark:text-slate-200">
                Section
              </label>
              <input
                id="rev-section"
                list="revision-sections-list"
                required
                value={revSection}
                onChange={(e) => setRevSection(e.target.value)}
                placeholder="9. Playwright Automation Concepts"
                className="mt-1 w-full rounded-xl border border-slate-300 bg-slate-50 px-3 py-2 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
              />
              <datalist id="revision-sections-list">
                {sections.map((sec) => (
                  <option key={sec} value={sec} />
                ))}
              </datalist>
            </div>

            <div>
              <label htmlFor="rev-concept" className="block text-xs font-semibold text-slate-700 dark:text-slate-200">
                Concept
              </label>
              <input
                id="rev-concept"
                required
                minLength={2}
                value={revConcept}
                onChange={(e) => setRevConcept(e.target.value)}
                placeholder="Visual Regression Testing"
                className="mt-1 w-full rounded-xl border border-slate-300 bg-slate-50 px-3 py-2 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
              />
            </div>

            <div>
              <label htmlFor="rev-definition" className="block text-xs font-semibold text-slate-700 dark:text-slate-200">
                Simple Definition
              </label>
              <textarea
                id="rev-definition"
                required
                minLength={5}
                rows={3}
                value={revDefinition}
                onChange={(e) => setRevDefinition(e.target.value)}
                className="mt-1 w-full rounded-xl border border-slate-300 bg-slate-50 px-3 py-2 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
              />
            </div>

            <div>
              <label htmlFor="rev-example" className="block text-xs font-semibold text-slate-700 dark:text-slate-200">
                Example
              </label>
              <textarea
                id="rev-example"
                required
                minLength={5}
                rows={3}
                value={revExample}
                onChange={(e) => setRevExample(e.target.value)}
                className="mt-1 w-full rounded-xl border border-slate-300 bg-slate-50 px-3 py-2 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
              />
            </div>

            <div className="flex items-center gap-2 pt-1">
              <button
                type="submit"
                disabled={busy}
                className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-700 disabled:opacity-60 dark:bg-indigo-500"
              >
                {busy && <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />}
                {editingRevisionId ? "Save Concept" : "Add Concept"}
              </button>
              {editingRevisionId && (
                <button
                  type="button"
                  onClick={resetRevisionForm}
                  className="rounded-xl border border-slate-300 px-3 py-2 text-sm font-medium text-slate-700 dark:border-slate-700 dark:text-slate-200"
                >
                  Cancel
                </button>
              )}
            </div>
          </form>

          <div className="space-y-3">
            <div>
              <label htmlFor="admin-rev-search" className="sr-only">
                Search revision items to edit
              </label>
              <input
                id="admin-rev-search"
                type="search"
                value={revSearch}
                onChange={(e) => setRevSearch(e.target.value)}
                placeholder={`Filter ${revisionItems.length} revision concepts...`}
                className="w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
              />
            </div>

            {filteredRevision.map((item) => (
              <div
                key={item.id}
                className="flex flex-col justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-4 sm:flex-row sm:items-start dark:border-slate-800 dark:bg-slate-900"
              >
                <div className="min-w-0">
                  <span className="inline-block rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-semibold text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                    {item.section}
                  </span>
                  <p className="mt-1.5 text-sm font-bold text-slate-900 dark:text-white">
                    {item.concept}
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                    {item.definition}
                  </p>
                </div>

                <div className="flex shrink-0 items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setEditingRevisionId(item.id);
                      setRevSection(item.section);
                      setRevConcept(item.concept);
                      setRevDefinition(item.definition);
                      setRevExample(item.example);
                    }}
                    className="rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs font-semibold text-indigo-700 hover:bg-indigo-50 dark:border-slate-700 dark:text-indigo-300 dark:hover:bg-indigo-950/80"
                  >
                    Edit
                  </button>
                  <button
                    type="button"
                    onClick={() => deleteRevisionItem(item)}
                    className="rounded-lg border border-red-200 px-2.5 py-1.5 text-xs font-semibold text-red-700 hover:bg-red-50 dark:border-red-900 dark:text-red-300 dark:hover:bg-red-950/60"
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 4: INTERVIEW Q&A */}
      {activeTab === "interview" && (
        <div className="grid gap-6 lg:grid-cols-[420px_minmax(0,1fr)]">
          <form
            onSubmit={handleIqSubmit}
            className="space-y-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900"
          >
            <h2 className="flex items-center gap-2 text-base font-bold text-slate-900 dark:text-white">
              <Plus className="h-4 w-4 text-indigo-600 dark:text-indigo-400" aria-hidden="true" />
              {editingIqId ? "Edit Interview Question" : "Add Interview Question"}
            </h2>

            <div className="grid grid-cols-3 gap-3">
              <div className="col-span-2">
                <label htmlFor="iq-category" className="block text-xs font-semibold text-slate-700 dark:text-slate-200">
                  Category
                </label>
                <input
                  id="iq-category"
                  list="iq-categories-list"
                  required
                  value={iqCategory}
                  onChange={(e) => setIqCategory(e.target.value)}
                  className="mt-1 w-full rounded-xl border border-slate-300 bg-slate-50 px-3 py-2 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
                />
                <datalist id="iq-categories-list">
                  {iqCategories.map((c) => (
                    <option key={c} value={c} />
                  ))}
                </datalist>
              </div>

              <div>
                <label htmlFor="iq-difficulty" className="block text-xs font-semibold text-slate-700 dark:text-slate-200">
                  Level
                </label>
                <select
                  id="iq-difficulty"
                  value={iqDifficulty}
                  onChange={(e) =>
                    setIqDifficulty(
                      e.target.value as "FOUNDATIONAL" | "SENIOR" | "LEAD"
                    )
                  }
                  className="mt-1 w-full rounded-xl border border-slate-300 bg-slate-50 px-2.5 py-2 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
                >
                  <option value="FOUNDATIONAL">Foundational</option>
                  <option value="SENIOR">Senior</option>
                  <option value="LEAD">Lead</option>
                </select>
              </div>
            </div>

            <div>
              <label htmlFor="iq-question" className="block text-xs font-semibold text-slate-700 dark:text-slate-200">
                Question
              </label>
              <textarea
                id="iq-question"
                required
                minLength={10}
                rows={2}
                value={iqQuestion}
                onChange={(e) => setIqQuestion(e.target.value)}
                placeholder="How does SAFe PI Planning relate to team-level Scrum?"
                className="mt-1 w-full rounded-xl border border-slate-300 bg-slate-50 px-3 py-2 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
              />
            </div>

            <div>
              <label htmlFor="iq-answer" className="block text-xs font-semibold text-slate-700 dark:text-slate-200">
                Model Answer (Markdown supported)
              </label>
              <textarea
                id="iq-answer"
                required
                minLength={10}
                rows={5}
                value={iqAnswer}
                onChange={(e) => setIqAnswer(e.target.value)}
                className="mt-1 w-full rounded-xl border border-slate-300 bg-slate-50 px-3 py-2 font-mono text-xs text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
              />
            </div>

            <div>
              <label htmlFor="iq-tip" className="block text-xs font-semibold text-slate-700 dark:text-slate-200">
                Interviewer Follow-Up Tip (Optional)
              </label>
              <textarea
                id="iq-tip"
                rows={2}
                value={iqFollowUp}
                onChange={(e) => setIqFollowUp(e.target.value)}
                className="mt-1 w-full rounded-xl border border-slate-300 bg-slate-50 px-3 py-2 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
              />
            </div>

            <div>
              <label htmlFor="iq-code" className="block text-xs font-semibold text-slate-700 dark:text-slate-200">
                Code / Query Example (Optional)
              </label>
              <textarea
                id="iq-code"
                rows={3}
                value={iqCode}
                onChange={(e) => setIqCode(e.target.value)}
                className="mt-1 w-full rounded-xl border border-slate-300 bg-slate-50 px-3 py-2 font-mono text-xs text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
              />
            </div>

            <div className="flex items-center gap-2 pt-1">
              <button
                type="submit"
                disabled={busy}
                className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-700 disabled:opacity-60 dark:bg-indigo-500"
              >
                {busy && <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />}
                {editingIqId ? "Save Question" : "Add Question"}
              </button>
              {editingIqId && (
                <button
                  type="button"
                  onClick={resetIqForm}
                  className="rounded-xl border border-slate-300 px-3 py-2 text-sm font-medium text-slate-700 dark:border-slate-700 dark:text-slate-200"
                >
                  Cancel
                </button>
              )}
            </div>
          </form>

          <div className="space-y-3">
            <div>
              <label htmlFor="admin-iq-search" className="sr-only">
                Search interview questions
              </label>
              <input
                id="admin-iq-search"
                type="search"
                value={iqSearch}
                onChange={(e) => setIqSearch(e.target.value)}
                placeholder={`Filter ${interviewQuestions.length} interview questions...`}
                className="w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
              />
            </div>

            {filteredInterview.map((item) => (
              <div
                key={item.id}
                className="flex flex-col justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-4 sm:flex-row sm:items-start dark:border-slate-800 dark:bg-slate-900"
              >
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-semibold text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                      {item.category}
                    </span>
                    <span className="rounded-full bg-indigo-50 px-2 py-0.5 text-[11px] font-semibold text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300">
                      {item.difficulty}
                    </span>
                  </div>
                  <p className="mt-1.5 text-sm font-bold text-slate-900 dark:text-white">
                    {item.question}
                  </p>
                </div>

                <div className="flex shrink-0 items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setEditingIqId(item.id);
                      setIqCategory(item.category);
                      setIqDifficulty(item.difficulty);
                      setIqQuestion(item.question);
                      setIqAnswer(item.answerMd);
                      setIqFollowUp(item.followUpTip ?? "");
                      setIqCode(item.codeExample ?? "");
                    }}
                    className="rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs font-semibold text-indigo-700 hover:bg-indigo-50 dark:border-slate-700 dark:text-indigo-300 dark:hover:bg-indigo-950/80"
                  >
                    Edit
                  </button>
                  <button
                    type="button"
                    onClick={() => deleteIqItem(item)}
                    className="rounded-lg border border-red-200 px-2.5 py-1.5 text-xs font-semibold text-red-700 hover:bg-red-50 dark:border-red-900 dark:text-red-300 dark:hover:bg-red-950/60"
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
