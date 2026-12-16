"use client";

import { useState } from "react";
import { Check, Code2, Copy } from "lucide-react";

interface CodeBlockProps {
  code: string;
  label?: string;
}

export function CodeBlock({
  code,
  label = "TypeScript Example",
}: CodeBlockProps) {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // ignore clipboard restrictions
    }
  }

  return (
    <div className="mt-6 w-full max-w-full min-w-0 overflow-hidden rounded-2xl border border-slate-800 bg-slate-950 shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 bg-slate-900 px-4 py-2.5">
        <span className="flex items-center gap-2 text-xs font-semibold text-slate-300">
          <Code2 className="h-4 w-4 text-indigo-400" aria-hidden="true" />
          {label}
        </span>
        <button
          type="button"
          onClick={handleCopy}
          aria-label="Copy code snippet"
          className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-800 px-2.5 py-1 text-xs font-medium text-slate-200 transition hover:bg-slate-700"
        >
          {copied ? (
            <>
              <Check className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
              Copied
            </>
          ) : (
            <>
              <Copy className="h-3.5 w-3.5" aria-hidden="true" />
              Copy
            </>
          )}
        </button>
      </div>
      <pre
        tabIndex={0}
        aria-label={`${label} code block`}
        className="max-w-full overflow-x-auto p-4 text-xs leading-relaxed text-slate-100 sm:text-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-400"
      >
        <code className="font-mono">{code}</code>
      </pre>
    </div>
  );
}
