"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import {
  CheckCircle2,
  Circle,
  HelpCircle,
  Loader2,
  XCircle,
} from "lucide-react";

export interface LessonQuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface LessonQuiz {
  id: string;
  title: string;
  questions: LessonQuizQuestion[];
}

interface LessonActionsProps {
  lessonId: string;
  isSignedIn: boolean;
  initialCompleted: boolean;
  initialQuizScore: number | null;
  quizzes: LessonQuiz[];
}

export function LessonActions({
  lessonId,
  isSignedIn,
  initialCompleted,
  initialQuizScore,
  quizzes,
}: LessonActionsProps) {
  const router = useRouter();
  const [completed, setCompleted] = useState(initialCompleted);
  const [savingCompletion, setSavingCompletion] = useState(false);

  const [selectedAnswers, setSelectedAnswers] = useState<
    Record<string, number>
  >({});
  const [submittedQuizId, setSubmittedQuizId] = useState<string | null>(null);
  const [savedScore, setSavedScore] = useState<number | null>(initialQuizScore);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  async function toggleCompleted() {
    if (!isSignedIn) return;
    setSavingCompletion(true);
    setStatusMessage(null);

    const next = !completed;
    try {
      const res = await fetch("/api/progress", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ lessonId, completed: next }),
      });

      if (res.ok) {
        setCompleted(next);
        setStatusMessage(
          next ? "Lesson marked complete!" : "Lesson marked incomplete."
        );
        router.refresh();
      }
    } finally {
      setSavingCompletion(false);
    }
  }

  async function handleQuizSubmit(quiz: LessonQuiz) {
    const total = quiz.questions.length;
    if (total === 0) return;

    const correctCount = quiz.questions.filter(
      (q) => selectedAnswers[q.id] === q.correctIndex
    ).length;
    const score = Math.round((correctCount / total) * 100);

    setSubmittedQuizId(quiz.id);
    setSavedScore(score);

    if (isSignedIn) {
      await fetch("/api/progress", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          lessonId,
          quizScore: score,
          ...(score >= 80 ? { completed: true } : {}),
        }),
      });
      if (score >= 80) {
        setCompleted(true);
      }
      router.refresh();
    }
  }

  return (
    <div className="mt-8 space-y-8">
      {/* Completion Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-slate-50 p-4 sm:p-5 dark:border-slate-800 dark:bg-slate-900/80">
        <div>
          <p className="text-sm font-semibold text-slate-900 dark:text-white">
            Lesson Progress
          </p>
          <p className="mt-0.5 text-xs text-slate-600 dark:text-slate-300">
            {isSignedIn
              ? completed
                ? "You have completed this lesson."
                : "Mark this lesson complete once you've practiced the concept."
              : "Sign in to save lesson completion and quiz scores to your account."}
          </p>
          {statusMessage && (
            <p
              aria-live="polite"
              className="mt-1 text-xs font-medium text-emerald-700 dark:text-emerald-400"
            >
              {statusMessage}
            </p>
          )}
        </div>

        {isSignedIn ? (
          <button
            type="button"
            onClick={toggleCompleted}
            disabled={savingCompletion}
            aria-pressed={completed}
            className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition disabled:opacity-60 ${
              completed
                ? "border border-emerald-300 bg-emerald-50 text-emerald-800 hover:bg-emerald-100 dark:border-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300 dark:hover:bg-emerald-950"
                : "bg-indigo-600 text-white hover:bg-indigo-700 dark:bg-indigo-500 dark:hover:bg-indigo-400"
            }`}
          >
            {savingCompletion ? (
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
            ) : completed ? (
              <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Circle className="h-4 w-4" aria-hidden="true" />
            )}
            {completed ? "Completed" : "Mark Lesson Complete"}
          </button>
        ) : (
          <Link
            href="/login"
            className="inline-flex items-center rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-700 dark:bg-indigo-500 dark:hover:bg-indigo-400"
          >
            Sign in to track progress
          </Link>
        )}
      </div>

      {/* Interactive Quizzes */}
      {quizzes.map((quiz) => {
        const isSubmitted = submittedQuizId === quiz.id;
        const allAnswered = quiz.questions.every(
          (q) => selectedAnswers[q.id] !== undefined
        );

        return (
          <section
            key={quiz.id}
            aria-labelledby={`quiz-heading-${quiz.id}`}
            className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6 dark:border-slate-800 dark:bg-slate-900"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <HelpCircle
                  className="h-5 w-5 text-indigo-600 dark:text-indigo-400"
                  aria-hidden="true"
                />
                <h2
                  id={`quiz-heading-${quiz.id}`}
                  className="text-lg font-bold text-slate-900 dark:text-white"
                >
                  Knowledge Check: {quiz.title}
                </h2>
              </div>
              {savedScore !== null && (
                <span className="rounded-full border border-emerald-200 bg-emerald-50 px-3 py-0.5 text-xs font-semibold text-emerald-800 dark:border-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300">
                  Best / Last Score: {savedScore}%
                </span>
              )}
            </div>

            <div className="mt-5 space-y-6">
              {quiz.questions.map((question, qIndex) => {
                const chosen = selectedAnswers[question.id];
                const isCorrect = chosen === question.correctIndex;

                return (
                  <fieldset
                    key={question.id}
                    className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-950/60"
                  >
                    <legend className="px-1 text-sm font-semibold text-slate-900 dark:text-slate-100">
                      {qIndex + 1}. {question.question}
                    </legend>

                    <div className="mt-3 space-y-2">
                      {question.options.map((option, optIndex) => {
                        const checked = chosen === optIndex;
                        const inputId = `q-${question.id}-opt-${optIndex}`;

                        return (
                          <label
                            key={inputId}
                            htmlFor={inputId}
                            className={`flex cursor-pointer items-center gap-3 rounded-lg border px-3 py-2.5 text-sm transition ${
                              checked
                                ? "border-indigo-500 bg-indigo-50/80 text-indigo-950 dark:border-indigo-400 dark:bg-indigo-950/50 dark:text-indigo-100"
                                : "border-slate-200 bg-white text-slate-700 hover:border-slate-300 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-slate-700"
                            }`}
                          >
                            <input
                              id={inputId}
                              type="radio"
                              name={`question-${question.id}`}
                              checked={checked}
                              onChange={() => {
                                setSelectedAnswers((prev) => ({
                                  ...prev,
                                  [question.id]: optIndex,
                                }));
                                if (isSubmitted) setSubmittedQuizId(null);
                              }}
                              className="h-4 w-4 accent-indigo-600"
                            />
                            <span>{option}</span>
                          </label>
                        );
                      })}
                    </div>

                    {isSubmitted && (
                      <div
                        className={`mt-3 flex items-start gap-2 rounded-lg p-3 text-xs leading-relaxed ${
                          isCorrect
                            ? "bg-emerald-50 text-emerald-900 dark:bg-emerald-950/60 dark:text-emerald-200"
                            : "bg-red-50 text-red-900 dark:bg-red-950/60 dark:text-red-200"
                        }`}
                      >
                        {isCorrect ? (
                          <CheckCircle2
                            className="mt-0.5 h-4 w-4 shrink-0"
                            aria-hidden="true"
                          />
                        ) : (
                          <XCircle
                            className="mt-0.5 h-4 w-4 shrink-0"
                            aria-hidden="true"
                          />
                        )}
                        <div>
                          <p className="font-semibold">
                            {isCorrect
                              ? "Correct!"
                              : `Not quite — correct answer: "${question.options[question.correctIndex]}"`}
                          </p>
                          <p className="mt-0.5">{question.explanation}</p>
                        </div>
                      </div>
                    )}
                  </fieldset>
                );
              })}
            </div>

            <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
              <button
                type="button"
                disabled={!allAnswered}
                onClick={() => handleQuizSubmit(quiz)}
                className="rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-50 dark:bg-indigo-500 dark:hover:bg-indigo-400"
              >
                Check Answers
              </button>
              {!allAnswered && (
                <span className="text-xs text-slate-500 dark:text-slate-400">
                  Select an option for each question to submit.
                </span>
              )}
            </div>
          </section>
        );
      })}
    </div>
  );
}
