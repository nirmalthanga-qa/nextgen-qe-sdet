"use client";

import { useEffect, useId, useState } from "react";
import { GitBranch } from "lucide-react";

interface MermaidDiagramProps {
  chart: string;
  caption?: string;
}

export function MermaidDiagram({ chart, caption }: MermaidDiagramProps) {
  const reactId = useId().replace(/:/g, "");
  const [svg, setSvg] = useState<string>("");
  const [error, setError] = useState<string | null>(null);
  const [isDark, setIsDark] = useState<boolean>(false);

  // Track live Light / Dark theme toggles on <html>
  useEffect(() => {
    const checkDark = () =>
      setIsDark(document.documentElement.classList.contains("dark"));
    checkDark();

    const observer = new MutationObserver(checkDark);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    let cancelled = false;

    async function renderChart() {
      try {
        const mermaid = (await import("mermaid")).default;
        mermaid.initialize({
          startOnLoad: false,
          securityLevel: "strict",
          theme: "base",
          fontFamily: "ui-sans-serif, system-ui, -apple-system, sans-serif",
          themeVariables: isDark
            ? {
                background: "#0f172a",
                primaryColor: "#1e293b",
                primaryTextColor: "#f8fafc",
                primaryBorderColor: "#6366f1",
                secondaryColor: "#064e3b",
                secondaryTextColor: "#ecfdf5",
                secondaryBorderColor: "#10b981",
                tertiaryColor: "#1e1b4b",
                lineColor: "#818cf8",
                textColor: "#e2e8f0",
                mainBkg: "#1e293b",
                nodeBorder: "#6366f1",
                clusterBkg: "#0f172a",
                clusterBorder: "#334155",
                actorBkg: "#1e293b",
                actorBorder: "#6366f1",
                actorTextColor: "#f8fafc",
                signalColor: "#94a3b8",
                signalTextColor: "#f8fafc",
              }
            : {
                background: "#ffffff",
                primaryColor: "#eef2ff",
                primaryTextColor: "#0f172a",
                primaryBorderColor: "#4f46e5",
                secondaryColor: "#ecfdf5",
                secondaryTextColor: "#064e3b",
                secondaryBorderColor: "#059669",
                tertiaryColor: "#f8fafc",
                lineColor: "#4f46e5",
                textColor: "#1e293b",
                mainBkg: "#eef2ff",
                nodeBorder: "#4f46e5",
                clusterBkg: "#f8fafc",
                clusterBorder: "#cbd5e1",
                actorBkg: "#eef2ff",
                actorBorder: "#4f46e5",
                actorTextColor: "#0f172a",
                signalColor: "#475569",
                signalTextColor: "#0f172a",
              },
        });

        const uniqueId = `mmd-${reactId}-${isDark ? "dark" : "light"}`;
        const { svg: renderedSvg } = await mermaid.render(uniqueId, chart.trim());
        if (!cancelled) {
          setSvg(renderedSvg);
          setError(null);
        }
      } catch (err) {
        if (!cancelled) {
          setError(err instanceof Error ? err.message : "Failed to render diagram");
        }
      }
    }

    renderChart();
    return () => {
      cancelled = true;
    };
  }, [chart, isDark, reactId]);

  return (
    <figure className="my-6 overflow-hidden rounded-2xl border border-slate-200 bg-slate-50/70 shadow-xs dark:border-slate-800 dark:bg-slate-950/70">
      <div className="flex items-center justify-between border-b border-slate-200 bg-white px-4 py-2.5 dark:border-slate-800 dark:bg-slate-900">
        <span className="flex items-center gap-2 text-xs font-semibold text-slate-700 dark:text-slate-200">
          <GitBranch
            className="h-3.5 w-3.5 text-indigo-600 dark:text-indigo-400"
            aria-hidden="true"
          />
          {caption ?? "Visual Architecture & Workflow Diagram"}
        </span>
        <span className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
          Interactive SVG
        </span>
      </div>

      <div className="overflow-x-auto p-4 sm:p-6">
        {error ? (
          <pre className="text-xs text-slate-600 dark:text-slate-300">{chart}</pre>
        ) : svg ? (
          <div
            className="flex justify-center [&_svg]:h-auto [&_svg]:max-w-full"
            dangerouslySetInnerHTML={{ __html: svg }}
          />
        ) : (
          <div className="flex h-36 items-center justify-center text-xs text-slate-500 dark:text-slate-400">
            Rendering visual diagram...
          </div>
        )}
      </div>
    </figure>
  );
}
