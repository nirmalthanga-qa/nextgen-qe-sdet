"use client";

import { useState, type FormEvent } from "react";

export default function PlaygroundIframePage() {
  const [code, setCode] = useState("");
  const [status, setStatus] = useState<string | null>(null);

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const cleaned = code.trim();
    if (!cleaned) return;
    setStatus(`Verified inside iframe: ${cleaned}`);
  }

  return (
    <div className="min-h-screen bg-slate-50 p-5 text-slate-900 dark:bg-slate-950 dark:text-slate-100">
      <h2 className="text-base font-bold text-slate-900 dark:text-white">
        Embedded Verification Frame
      </h2>
      <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">
        This form lives inside a real same-origin <code>&lt;iframe&gt;</code>.
        Target it with <code>page.frameLocator()</code>.
      </p>

      <form onSubmit={handleSubmit} className="mt-4 space-y-3">
        <div>
          <label
            htmlFor="iframe-code"
            className="block text-xs font-semibold text-slate-800 dark:text-slate-200"
          >
            Verification Code
          </label>
          <input
            id="iframe-code"
            type="text"
            value={code}
            onChange={(e) => setCode(e.target.value)}
            placeholder="e.g. QE-2026"
            className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
          />
        </div>
        <button
          type="submit"
          className="rounded-lg bg-indigo-600 px-4 py-2 text-xs font-semibold text-white hover:bg-indigo-700 dark:bg-indigo-500"
        >
          Verify Frame Code
        </button>
      </form>

      {status && (
        <p
          role="status"
          className="mt-3 rounded-lg border border-emerald-300 bg-emerald-50 px-3 py-2 text-xs font-semibold text-emerald-900 dark:border-emerald-800 dark:bg-emerald-950 dark:text-emerald-200"
        >
          {status}
        </p>
      )}
    </div>
  );
}
