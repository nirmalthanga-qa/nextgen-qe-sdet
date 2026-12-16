import { FlaskConical } from "lucide-react";
import { PlaygroundClient } from "@/components/PlaygroundClient";
import { PlaygroundExtraWidgets } from "@/components/PlaygroundExtraWidgets";

export const metadata = {
  title: "Playwright Practice Playground — NextGen QE Learning Platform",
  description:
    "Live interactive Application Under Test (AUT) sandbox with 14 Playwright UI challenges: dynamic tables, iFrames, Shadow DOM, dialogs, uploads/downloads, drag & drop, multi-tab popups, async waits, form controls, hover/context menus, combobox, modal/toast, double-click, and localStorage/network mocking.",
};

export default function PlaygroundPage() {
  return (
    <main className="mx-auto w-full max-w-[1520px] px-4 py-8 sm:px-6 sm:py-12 lg:px-8 xl:px-10">
      <header className="mb-8">
        <div className="inline-flex items-center gap-2 rounded-full border border-indigo-200 bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-800 dark:border-indigo-800/80 dark:bg-indigo-950/70 dark:text-indigo-300">
          <FlaskConical className="h-3.5 w-3.5" aria-hidden="true" />
          Live Application Under Test (AUT) · 14 Interactive Automation Challenges
        </div>

        <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
          Playwright Practice Playground
        </h1>
        <p className="mt-2 max-w-3xl text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-300">
          Practice real-world UI automation directly inside this platform:
          strict-mode table scoping, real <code>&lt;iframe&gt;</code> forms,
          open Shadow DOM piercing, native browser dialogs, file upload &amp;
          download, accessible drag &amp; drop, multi-tab popups, and delayed
          async elements — each with an idiomatic TypeScript Playwright solution.
        </p>
      </header>

      <PlaygroundClient />
      <PlaygroundExtraWidgets />
    </main>
  );
}
