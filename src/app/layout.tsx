import type { Metadata } from "next";
import { AppHeader } from "@/components/AppHeader";
import { BackToTop } from "@/components/BackToTop";
import { MobileBottomNav } from "@/components/MobileBottomNav";
import { getServerSession } from "@/lib/session";
import "./globals.css";

export const metadata: Metadata = {
  title: "NextGen QE & SDET — Learning Platform",
  description:
    "Mobile-first learning platform and Admin CMS for Software QA, TypeScript, Playwright, Postman, k6, Accessibility, Docker, CI/CD, and AI-Driven QE.",
};

const THEME_INIT_SCRIPT = `
(function () {
  try {
    var stored = localStorage.getItem("nextgen-theme");
    var prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    var isDark = stored ? stored === "dark" : prefersDark;
    document.documentElement.classList.toggle("dark", isDark);
  } catch (e) {}
})();
`;

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const user = await getServerSession();

  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
      </head>
      <body className="flex min-h-screen flex-col bg-slate-50 text-slate-900 antialiased transition-colors dark:bg-slate-950 dark:text-slate-100">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:bg-indigo-600 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white focus:shadow-lg"
        >
          Skip to main content
        </a>

        <AppHeader user={user} />

        <div id="main-content" className="flex-1">
          {children}
        </div>

        <footer className="border-t border-slate-200 bg-white pt-4 pb-20 text-[15px] font-medium text-slate-600 md:py-4 lg:text-base dark:border-slate-800 dark:bg-slate-950 dark:text-slate-300">
          <div className="mx-auto flex w-full max-w-[1600px] flex-col items-center justify-between gap-2.5 px-4 text-center sm:flex-row sm:px-6 sm:text-left lg:px-10 xl:px-12">
            <span className="text-base font-bold tracking-tight text-slate-900 lg:text-lg dark:text-white">
              NextGen{" "}
              <span className="bg-gradient-to-r from-indigo-600 to-emerald-600 bg-clip-text text-transparent dark:from-indigo-400 dark:to-emerald-400">
                QE
              </span>{" "}
              <span className="font-semibold text-slate-700 dark:text-slate-200">
                &amp; SDET Learning Platform
              </span>
            </span>
            <span>
              Developed by{" "}
              <a
                href="https://nirmal-thanga.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-indigo-700 underline-offset-4 hover:underline dark:text-indigo-300"
              >
                Nirmal Kumar
              </a>{" "}
              · Senior Quality Engineer / SDET
            </span>
          </div>
        </footer>

        <BackToTop />
        <MobileBottomNav user={user} />
      </body>
    </html>
  );
}
