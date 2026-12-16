import Link from "next/link";
import { redirect } from "next/navigation";
import { ShieldAlert } from "lucide-react";
import { AdminCmsClient } from "@/components/AdminCmsClient";
import { prisma } from "@/lib/prisma";
import { getServerSession } from "@/lib/session";

export const dynamic = "force-dynamic";

export default async function AdminPage() {
  const user = await getServerSession();

  if (!user) {
    redirect("/login");
  }

  if (user.role !== "ADMIN") {
    return (
      <main className="mx-auto max-w-lg px-4 py-16 sm:px-6">
        <div
          role="alert"
          className="rounded-2xl border border-red-200 bg-white p-8 text-center shadow-sm dark:border-red-900/70 dark:bg-slate-900"
        >
          <ShieldAlert
            className="mx-auto h-10 w-10 text-red-600 dark:text-red-400"
            aria-hidden="true"
          />
          <h1 className="mt-4 text-2xl font-bold text-slate-900 dark:text-white">
            403 — Admin Access Required
          </h1>
          <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
            You are signed in as{" "}
            <strong className="text-slate-900 dark:text-white">
              {user.email}
            </strong>{" "}
            ({user.role}). Only accounts with the <code>ADMIN</code> role can
            manage platform content.
          </p>
          <Link
            href="/"
            className="mt-6 inline-flex items-center rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-indigo-700 dark:bg-indigo-500"
          >
            Return to Homepage
          </Link>
        </div>
      </main>
    );
  }

  const [usersCount, quizzesCount, tracks, revisionItems, interviewQuestions] =
    await Promise.all([
      prisma.user.count(),
      prisma.quiz.count(),
      prisma.track.findMany({
        orderBy: { orderIndex: "asc" },
        include: {
          lessons: {
            orderBy: { orderIndex: "asc" },
          },
        },
      }),
      prisma.revisionItem.findMany({
        orderBy: { orderIndex: "asc" },
      }),
      prisma.interviewQuestion.findMany({
        orderBy: { orderIndex: "asc" },
      }),
    ]);

  const lessonsCount = tracks.reduce((sum, t) => sum + t.lessons.length, 0);

  return (
    <main className="mx-auto w-full max-w-[1520px] px-4 py-8 sm:px-6 sm:py-12 lg:px-8 xl:px-10">
      <AdminCmsClient
        adminName={user.name}
        metrics={{
          users: usersCount,
          tracks: tracks.length,
          lessons: lessonsCount,
          revisionItems: revisionItems.length,
          quizzes: quizzesCount,
        }}
        initialTracks={tracks}
        initialRevisionItems={revisionItems}
        initialInterviewQuestions={interviewQuestions}
      />
    </main>
  );
}
