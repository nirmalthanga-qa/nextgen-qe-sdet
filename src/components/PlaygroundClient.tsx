"use client";

import { useEffect, useRef, useState } from "react";
import {
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Clock,
  Code2,
  Download,
  ExternalLink,
  Frame,
  GripVertical,
  Layers,
  Loader2,
  MessageSquareWarning,
  RotateCcw,
  Table2,
  Upload,
} from "lucide-react";
import { CodeBlock } from "@/components/CodeBlock";

interface SuiteRow {
  id: string;
  suite: string;
  owner: string;
  status: "Pending" | "Approved";
}

const INITIAL_ROWS: SuiteRow[] = [
  { id: "r1", suite: "Checkout API", owner: "Maya", status: "Pending" },
  { id: "r2", suite: "Admin RBAC", owner: "Alex", status: "Pending" },
  { id: "r3", suite: "WCAG Contrast", owner: "Nirmal QE", status: "Approved" },
  { id: "r4", suite: "Mobilewright iOS", owner: "Kiran", status: "Pending" },
  { id: "r5", suite: "PostgreSQL ACID", owner: "Elena", status: "Approved" },
  { id: "r6", suite: "Promptfoo Eval", owner: "Sam", status: "Pending" },
];

const TABLE_PAGE_SIZE = 3;

const INITIAL_CARDS = [
  { id: "card-1", title: "Verify JWT 401/403 RBAC", column: "todo" as const },
  { id: "card-2", title: "Scan Dark Mode WCAG AA", column: "todo" as const },
  { id: "card-3", title: "Run k6 p95 Smoke Gate", column: "done" as const },
];

type KanbanCard = {
  id: string;
  title: string;
  column: "todo" | "done";
};

function SolutionToggle({ code, label }: { code: string; label: string }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="mt-4 border-t border-slate-200 pt-3 dark:border-slate-800">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        className="inline-flex items-center gap-1.5 text-xs font-semibold text-indigo-700 hover:underline dark:text-indigo-300"
      >
        <Code2 className="h-3.5 w-3.5" aria-hidden="true" />
        {open ? "Hide Playwright Solution" : "Show Playwright Solution"}
        {open ? (
          <ChevronUp className="h-3.5 w-3.5" aria-hidden="true" />
        ) : (
          <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
        )}
      </button>
      {open && (
        <div className="mt-3">
          <CodeBlock code={code} label={label} />
        </div>
      )}
    </div>
  );
}

function ShadowDomHost() {
  const hostRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;

    const shadow = host.shadowRoot ?? host.attachShadow({ mode: "open" });
    shadow.innerHTML = `
      <style>
        .box {
          border: 1px solid #cbd5e1;
          border-radius: 12px;
          padding: 16px;
          background: #f8fafc;
          color: #0f172a;
          font-family: system-ui, -apple-system, sans-serif;
        }
        label {
          display: block;
          font-size: 12px;
          font-weight: 700;
          color: #1e293b;
          margin-bottom: 6px;
        }
        .row {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
        }
        input {
          flex: 1;
          min-width: 180px;
          padding: 8px 12px;
          border: 1px solid #94a3b8;
          border-radius: 8px;
          font-size: 13px;
          color: #0f172a;
          background: #ffffff;
        }
        button {
          padding: 8px 14px;
          border: none;
          border-radius: 8px;
          background: #4338ca;
          color: #ffffff;
          font-size: 12px;
          font-weight: 700;
          cursor: pointer;
        }
        button:hover {
          background: #3730a3;
        }
        .out {
          margin-top: 10px;
          font-size: 12px;
          font-weight: 600;
          color: #065f46;
        }
      </style>
      <div class="box">
        <label for="shadow-token-input">Shadow DOM Token</label>
        <div class="row">
          <input id="shadow-token-input" type="text" placeholder="Type secret token inside Shadow DOM" />
          <button type="button" id="shadow-submit-btn">Verify Shadow Action</button>
        </div>
        <p class="out" role="status" id="shadow-result">Awaiting Shadow DOM input...</p>
      </div>
    `;

    const input = shadow.getElementById(
      "shadow-token-input"
    ) as HTMLInputElement | null;
    const btn = shadow.getElementById("shadow-submit-btn");
    const out = shadow.getElementById("shadow-result");

    const onClick = () => {
      if (!out || !input) return;
      const val = input.value.trim();
      out.textContent = val
        ? `Shadow DOM verified: ${val}`
        : "Please enter a Shadow DOM token first.";
    };

    btn?.addEventListener("click", onClick);
    return () => {
      btn?.removeEventListener("click", onClick);
    };
  }, []);

  return <div ref={hostRef} data-testid="shadow-dom-host" />;
}

export function PlaygroundClient() {
  // 1. Dynamic Table state
  const [rows, setRows] = useState<SuiteRow[]>(INITIAL_ROWS);
  const [tableFilter, setTableFilter] = useState("");
  const [tablePage, setTablePage] = useState(1);

  // 4. Dialogs state
  const [dialogLog, setDialogLog] = useState("No dialog triggered yet.");

  // 5. Files state
  const [uploadedInfo, setUploadedInfo] = useState<{
    name: string;
    size: number;
    preview: string;
  } | null>(null);

  // 6. Drag & Drop state
  const [cards, setCards] = useState<KanbanCard[]>(INITIAL_CARDS);
  const [draggedId, setDraggedId] = useState<string | null>(null);

  // 8. Async / Delayed state
  const [asyncState, setAsyncState] = useState<"idle" | "loading" | "ready">(
    "idle"
  );
  const [asyncConfirmed, setAsyncConfirmed] = useState(false);

  const filteredRows = rows.filter(
    (r) =>
      r.suite.toLowerCase().includes(tableFilter.trim().toLowerCase()) ||
      r.owner.toLowerCase().includes(tableFilter.trim().toLowerCase())
  );
  const totalPages = Math.max(1, Math.ceil(filteredRows.length / TABLE_PAGE_SIZE));
  const safePage = Math.min(tablePage, totalPages);
  const pagedRows = filteredRows.slice(
    (safePage - 1) * TABLE_PAGE_SIZE,
    safePage * TABLE_PAGE_SIZE
  );

  function approveRow(id: string) {
    setRows((prev) =>
      prev.map((row) => (row.id === id ? { ...row, status: "Approved" } : row))
    );
  }

  function deleteRow(id: string) {
    setRows((prev) => prev.filter((row) => row.id !== id));
  }

  function moveCard(cardId: string, targetColumn: "todo" | "done") {
    setCards((prev) =>
      prev.map((c) => (c.id === cardId ? { ...c, column: targetColumn } : c))
    );
  }

  function handleDownloadSample() {
    const payload = {
      platform: "NextGen QE & SDET Playground",
      suite: "playwright-playground-sample",
      passed: 8,
      failed: 0,
      generatedAt: new Date().toISOString(),
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "sample-qa-report.json";
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  }

  async function handleFileUpload(file: File | undefined) {
    if (!file) return;
    const text = (await file.text()).slice(0, 140);
    setUploadedInfo({
      name: file.name,
      size: file.size,
      preview: text || "(binary or empty file)",
    });
  }

  function triggerAsyncJob() {
    setAsyncConfirmed(false);
    setAsyncState("loading");
    window.setTimeout(() => {
      setAsyncState("ready");
    }, 900);
  }

  return (
    <div className="space-y-8">
      <div className="grid gap-6 lg:grid-cols-2">
        {/* 1. DYNAMIC TABLE & STRICT MODE */}
        <section
          id="dynamic-table"
          className="scroll-mt-24 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6 dark:border-slate-800 dark:bg-slate-900"
        >
          <div className="flex items-start justify-between gap-2">
            <div>
              <span className="inline-flex items-center gap-1.5 font-mono text-xs font-bold text-indigo-700 dark:text-indigo-300">
                <Table2 className="h-4 w-4" aria-hidden="true" />
                Challenge 01 · Strict Mode &amp; .filter()
              </span>
              <h2 className="mt-1 text-lg font-bold text-slate-900 dark:text-white">
                Dynamic Table with Duplicate Action Buttons
              </h2>
            </div>
            <button
              type="button"
              onClick={() => {
                setRows(INITIAL_ROWS);
                setTableFilter("");
                setTablePage(1);
              }}
              className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-2.5 py-1 text-xs font-semibold text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              Reset
            </button>
          </div>
          <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">
            Multiple rows share identical <code>Approve</code> and{" "}
            <code>Delete</code> buttons. Scope to a specific row with{" "}
            <code>.filter(&#123; hasText &#125;)</code>.
          </p>

          <div className="mt-4">
            <label
              htmlFor="table-filter"
              className="block text-xs font-semibold text-slate-700 dark:text-slate-200"
            >
              Filter suites
            </label>
            <input
              id="table-filter"
              type="text"
              value={tableFilter}
              onChange={(e) => {
                setTableFilter(e.target.value);
                setTablePage(1);
              }}
              placeholder="Filter by suite or owner..."
              className="mt-1 w-full rounded-xl border border-slate-300 bg-slate-50 px-3 py-2 text-xs text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
            />
          </div>

          <div className="mt-3 overflow-x-auto">
            <table className="w-full border-collapse text-left text-xs">
              <thead>
                <tr className="border-b border-slate-200 text-slate-600 dark:border-slate-800 dark:text-slate-300">
                  <th className="py-2 pr-2 font-semibold">Suite</th>
                  <th className="py-2 pr-2 font-semibold">Owner</th>
                  <th className="py-2 pr-2 font-semibold">Status</th>
                  <th className="py-2 font-semibold">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                {pagedRows.map((row) => (
                  <tr key={row.id}>
                    <td className="py-2.5 pr-2 font-semibold text-slate-900 dark:text-white">
                      {row.suite}
                    </td>
                    <td className="py-2.5 pr-2 text-slate-600 dark:text-slate-300">
                      {row.owner}
                    </td>
                    <td className="py-2.5 pr-2">
                      <span
                        className={`rounded-full px-2 py-0.5 text-[11px] font-bold ${
                          row.status === "Approved"
                            ? "bg-emerald-100 text-emerald-900 dark:bg-emerald-950 dark:text-emerald-200"
                            : "bg-amber-100 text-amber-950 dark:bg-amber-950 dark:text-amber-200"
                        }`}
                      >
                        {row.status}
                      </span>
                    </td>
                    <td className="py-2.5">
                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => approveRow(row.id)}
                          className="rounded-lg bg-indigo-700 px-2.5 py-1 text-[11px] font-semibold text-white hover:bg-indigo-800 dark:bg-indigo-600"
                        >
                          Approve
                        </button>
                        <button
                          type="button"
                          onClick={() => deleteRow(row.id)}
                          className="rounded-lg border border-red-300 px-2.5 py-1 text-[11px] font-semibold text-red-700 hover:bg-red-50 dark:border-red-800 dark:text-red-300 dark:hover:bg-red-950/60"
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs">
            <span
              data-testid="table-pagination-status"
              className="font-medium text-slate-600 dark:text-slate-300"
            >
              Page {safePage} of {totalPages} ({filteredRows.length} rows)
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                disabled={safePage <= 1}
                onClick={() => setTablePage((p) => Math.max(1, p - 1))}
                className="rounded-lg border border-slate-300 px-2.5 py-1 font-semibold text-slate-700 hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-45 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
              >
                Previous
              </button>
              <button
                type="button"
                disabled={safePage >= totalPages}
                onClick={() => setTablePage((p) => Math.min(totalPages, p + 1))}
                className="rounded-lg border border-slate-300 px-2.5 py-1 font-semibold text-slate-700 hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-45 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
              >
                Next
              </button>
            </div>
          </div>

          <SolutionToggle
            label="Playwright Table Scoping Solution"
            code={`const row = page.getByRole('row').filter({ hasText: 'Checkout API' });
await row.getByRole('button', { name: 'Approve' }).click();
await expect(row.getByText('Approved', { exact: true })).toBeVisible();`}
          />
        </section>

        {/* 2. IFRAME AUTOMATION */}
        <section
          id="iframe-challenge"
          className="scroll-mt-24 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6 dark:border-slate-800 dark:bg-slate-900"
        >
          <span className="inline-flex items-center gap-1.5 font-mono text-xs font-bold text-indigo-700 dark:text-indigo-300">
            <Frame className="h-4 w-4" aria-hidden="true" />
            Challenge 02 · page.frameLocator()
          </span>
          <h2 className="mt-1 text-lg font-bold text-slate-900 dark:text-white">
            Embedded iFrame Form Interaction
          </h2>
          <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">
            Standard <code>page.getByLabel()</code> cannot reach inside an{" "}
            <code>&lt;iframe&gt;</code>. Chain through{" "}
            <code>page.frameLocator()</code> cleanly.
          </p>

          <iframe
            src="/playground/iframe"
            title="Embedded Verification Frame"
            className="mt-4 h-60 w-full rounded-xl border border-slate-300 bg-slate-50 dark:border-slate-700 dark:bg-slate-950"
          />

          <SolutionToggle
            label="Playwright iFrame Solution"
            code={`const frame = page.frameLocator('iframe[title="Embedded Verification Frame"]');
await frame.getByLabel('Verification Code').fill('QE-2026');
await frame.getByRole('button', { name: 'Verify Frame Code' }).click();
await expect(frame.getByRole('status')).toContainText('Verified inside iframe: QE-2026');`}
          />
        </section>

        {/* 3. OPEN SHADOW DOM */}
        <section
          id="shadow-dom-challenge"
          className="scroll-mt-24 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6 dark:border-slate-800 dark:bg-slate-900"
        >
          <span className="inline-flex items-center gap-1.5 font-mono text-xs font-bold text-indigo-700 dark:text-indigo-300">
            <Layers className="h-4 w-4" aria-hidden="true" />
            Challenge 03 · Auto Shadow DOM Piercing
          </span>
          <h2 className="mt-1 text-lg font-bold text-slate-900 dark:text-white">
            Open Shadow DOM Web Component
          </h2>
          <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">
            This widget mounts inside a real{" "}
            <code>attachShadow(&#123; mode: &quot;open&quot; &#125;)</code>{" "}
            root. Playwright locators pierce it automatically!
          </p>

          <div className="mt-4">
            <ShadowDomHost />
          </div>

          <SolutionToggle
            label="Playwright Shadow DOM Solution"
            code={`// Playwright pierces open Shadow DOM natively with zero special syntax!
await page.getByLabel('Shadow DOM Token').fill('SHADOW-OK');
await page.getByRole('button', { name: 'Verify Shadow Action' }).click();
await expect(page.getByText('Shadow DOM verified: SHADOW-OK')).toBeVisible();`}
          />
        </section>

        {/* 4. NATIVE JS DIALOGS */}
        <section
          id="dialogs-challenge"
          className="scroll-mt-24 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6 dark:border-slate-800 dark:bg-slate-900"
        >
          <span className="inline-flex items-center gap-1.5 font-mono text-xs font-bold text-indigo-700 dark:text-indigo-300">
            <MessageSquareWarning className="h-4 w-4" aria-hidden="true" />
            Challenge 04 · page.once(&apos;dialog&apos;)
          </span>
          <h2 className="mt-1 text-lg font-bold text-slate-900 dark:text-white">
            Browser Native Alert, Confirm &amp; Prompt Dialogs
          </h2>
          <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">
            Register a <code>page.once(&apos;dialog&apos;, ...)</code> listener{" "}
            <strong>before</strong> clicking to accept, dismiss, or pass prompt
            text.
          </p>

          <div className="mt-4 flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => {
                window.alert("NextGen QE Alert Triggered!");
                setDialogLog("Alert acknowledged.");
              }}
              className="rounded-xl bg-indigo-700 px-3.5 py-2 text-xs font-semibold text-white hover:bg-indigo-800 dark:bg-indigo-600"
            >
              Trigger Alert
            </button>
            <button
              type="button"
              onClick={() => {
                const ok = window.confirm("Approve production release?");
                setDialogLog(
                  ok ? "Confirm accepted (OK)." : "Confirm dismissed (Cancel)."
                );
              }}
              className="rounded-xl border border-slate-300 bg-slate-50 px-3.5 py-2 text-xs font-semibold text-slate-800 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100 dark:hover:bg-slate-800"
            >
              Trigger Confirm
            </button>
            <button
              type="button"
              onClick={() => {
                const answer = window.prompt("Enter release tag:");
                setDialogLog(
                  answer
                    ? `Prompt received: ${answer}`
                    : "Prompt cancelled or empty."
                );
              }}
              className="rounded-xl border border-slate-300 bg-slate-50 px-3.5 py-2 text-xs font-semibold text-slate-800 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100 dark:hover:bg-slate-800"
            >
              Trigger Prompt
            </button>
          </div>

          <p
            data-testid="dialog-result"
            role="status"
            className="mt-4 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-xs font-semibold text-slate-800 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-200"
          >
            {dialogLog}
          </p>

          <SolutionToggle
            label="Playwright Native Dialog Solution"
            code={`page.once('dialog', async (dialog) => {
  expect(dialog.type()).toBe('prompt');
  await dialog.accept('v2.4.0');
});
await page.getByRole('button', { name: 'Trigger Prompt' }).click();
await expect(page.getByTestId('dialog-result')).toContainText('Prompt received: v2.4.0');`}
          />
        </section>

        {/* 5. FILE UPLOAD & DOWNLOAD */}
        <section
          id="files-challenge"
          className="scroll-mt-24 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6 dark:border-slate-800 dark:bg-slate-900"
        >
          <span className="inline-flex items-center gap-1.5 font-mono text-xs font-bold text-indigo-700 dark:text-indigo-300">
            <Upload className="h-4 w-4" aria-hidden="true" />
            Challenge 05 · setInputFiles() &amp; waitForEvent(&apos;download&apos;)
          </span>
          <h2 className="mt-1 text-lg font-bold text-slate-900 dark:text-white">
            File Upload &amp; File Download Verification
          </h2>
          <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">
            Upload a local or in-memory file with <code>setInputFiles()</code>,
            and capture the generated JSON report with{" "}
            <code>Promise.all([page.waitForEvent(&apos;download&apos;), ...])</code>.
          </p>

          <div className="mt-4 space-y-4">
            <div>
              <label
                htmlFor="playground-file-upload"
                className="block text-xs font-semibold text-slate-800 dark:text-slate-200"
              >
                Upload QA Artifact File
              </label>
              <input
                id="playground-file-upload"
                type="file"
                onChange={(e) => handleFileUpload(e.target.files?.[0])}
                className="mt-1.5 block w-full rounded-xl border border-slate-300 bg-slate-50 px-3 py-2 text-xs text-slate-800 file:mr-3 file:rounded-lg file:border-0 file:bg-indigo-700 file:px-3 file:py-1.5 file:text-xs file:font-semibold file:text-white dark:border-slate-700 dark:bg-slate-950 dark:text-slate-200 dark:file:bg-indigo-600"
              />
              {uploadedInfo && (
                <div
                  data-testid="upload-result"
                  className="mt-2 rounded-xl border border-emerald-300 bg-emerald-50 p-3 text-xs text-emerald-950 dark:border-emerald-800 dark:bg-emerald-950 dark:text-emerald-200"
                >
                  <p className="font-bold">
                    Uploaded: {uploadedInfo.name} ({uploadedInfo.size} bytes)
                  </p>
                  <p className="mt-1 font-mono text-[11px]">
                    Preview: {uploadedInfo.preview}
                  </p>
                </div>
              )}
            </div>

            <div className="border-t border-slate-200 pt-3 dark:border-slate-800">
              <button
                type="button"
                onClick={handleDownloadSample}
                className="inline-flex items-center gap-2 rounded-xl bg-indigo-700 px-4 py-2 text-xs font-semibold text-white hover:bg-indigo-800 dark:bg-indigo-600"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                Download Sample QA Report (.json)
              </button>
            </div>
          </div>

          <SolutionToggle
            label="Playwright Upload & Download Solution"
            code={`// 1. In-memory file upload
await page.getByLabel('Upload QA Artifact File').setInputFiles({
  name: 'smoke-summary.txt',
  mimeType: 'text/plain',
  buffer: Buffer.from('All 33 Playwright tests passed!'),
});
await expect(page.getByTestId('upload-result')).toContainText('smoke-summary.txt');

// 2. Race-free download capture
const [download] = await Promise.all([
  page.waitForEvent('download'),
  page.getByRole('button', { name: /Download Sample QA Report/i }).click(),
]);
expect(download.suggestedFilename()).toBe('sample-qa-report.json');`}
          />
        </section>

        {/* 6. ACCESSIBLE DRAG & DROP (WCAG 2.2 2.5.7) */}
        <section
          id="drag-drop-challenge"
          className="scroll-mt-24 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6 dark:border-slate-800 dark:bg-slate-900"
        >
          <div className="flex items-start justify-between gap-2">
            <div>
              <span className="inline-flex items-center gap-1.5 font-mono text-xs font-bold text-indigo-700 dark:text-indigo-300">
                <GripVertical className="h-4 w-4" aria-hidden="true" />
                Challenge 06 · dragTo() + WCAG 2.2 (2.5.7)
              </span>
              <h2 className="mt-1 text-lg font-bold text-slate-900 dark:text-white">
                Drag &amp; Drop Kanban Board (with Single-Click Fallback)
              </h2>
            </div>
            <button
              type="button"
              onClick={() => setCards(INITIAL_CARDS)}
              className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-2.5 py-1 text-xs font-semibold text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              Reset
            </button>
          </div>
          <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">
            Drag cards between columns using <code>dragTo()</code>, OR use the
            single-pointer button (satisfying WCAG 2.2{" "}
            <code>2.5.7 Dragging Movements</code>).
          </p>

          <div className="mt-4 grid grid-cols-2 gap-3">
            {(
              [
                { id: "todo", title: "To Test", testId: "dropzone-todo" },
                { id: "done", title: "Passed", testId: "dropzone-done" },
              ] as const
            ).map((col) => (
              <div
                key={col.id}
                data-testid={col.testId}
                onDragOver={(e) => e.preventDefault()}
                onDrop={() => {
                  if (draggedId) {
                    moveCard(draggedId, col.id);
                    setDraggedId(null);
                  }
                }}
                className="min-h-36 rounded-xl border border-dashed border-slate-300 bg-slate-50 p-3 dark:border-slate-700 dark:bg-slate-950"
              >
                <p className="text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-200">
                  {col.title} ({cards.filter((c) => c.column === col.id).length})
                </p>
                <div className="mt-2 space-y-2">
                  {cards
                    .filter((c) => c.column === col.id)
                    .map((card) => (
                      <div
                        key={card.id}
                        draggable
                        data-testid={`kanban-${card.id}`}
                        onDragStart={() => setDraggedId(card.id)}
                        className="cursor-grab rounded-lg border border-slate-200 bg-white p-2.5 text-xs shadow-xs dark:border-slate-800 dark:bg-slate-900"
                      >
                        <p className="font-semibold text-slate-900 dark:text-white">
                          {card.title}
                        </p>
                        <button
                          type="button"
                          onClick={() =>
                            moveCard(
                              card.id,
                              col.id === "todo" ? "done" : "todo"
                            )
                          }
                          className="mt-1.5 text-[11px] font-semibold text-indigo-700 hover:underline dark:text-indigo-300"
                        >
                          {col.id === "todo"
                            ? "Move to Passed →"
                            : "← Move to To Test"}
                        </button>
                      </div>
                    ))}
                </div>
              </div>
            ))}
          </div>

          <SolutionToggle
            label="Playwright Drag & Drop Solution"
            code={`const card = page.getByTestId('kanban-card-1');
const passedZone = page.getByTestId('dropzone-done');
await card.dragTo(passedZone);
await expect(passedZone.getByText('Verify JWT 401/403 RBAC')).toBeVisible();`}
          />
        </section>

        {/* 7. MULTIPLE TABS / POPUPS */}
        <section
          id="tabs-challenge"
          className="scroll-mt-24 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6 dark:border-slate-800 dark:bg-slate-900"
        >
          <span className="inline-flex items-center gap-1.5 font-mono text-xs font-bold text-indigo-700 dark:text-indigo-300">
            <ExternalLink className="h-4 w-4" aria-hidden="true" />
            Challenge 07 · context.waitForEvent(&apos;page&apos;)
          </span>
          <h2 className="mt-1 text-lg font-bold text-slate-900 dark:text-white">
            Multiple Browser Tabs &amp; Popup Windows
          </h2>
          <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">
            Capture newly opened tabs cleanly with{" "}
            <code>Promise.all([context.waitForEvent(&apos;page&apos;), click()])</code>{" "}
            without race conditions.
          </p>

          <div className="mt-4">
            <a
              href="/playground/popup"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-indigo-700 px-4 py-2.5 text-xs font-semibold text-white hover:bg-indigo-800 dark:bg-indigo-600"
            >
              Open Child Tab Window
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>

          <SolutionToggle
            label="Playwright Multi-Tab Popup Solution"
            code={`const [popup] = await Promise.all([
  context.waitForEvent('page'),
  page.getByRole('link', { name: 'Open Child Tab Window' }).click(),
]);
await expect(popup.getByRole('heading', { name: /Playground Child Window Loaded/i })).toBeVisible();
await popup.close();`}
          />
        </section>

        {/* 8. ASYNC DELAYED ELEMENTS */}
        <section
          id="async-challenge"
          className="scroll-mt-24 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6 dark:border-slate-800 dark:bg-slate-900"
        >
          <span className="inline-flex items-center gap-1.5 font-mono text-xs font-bold text-indigo-700 dark:text-indigo-300">
            <Clock className="h-4 w-4" aria-hidden="true" />
            Challenge 08 · Web-First Auto-Wait (Zero waitForTimeout!)
          </span>
          <h2 className="mt-1 text-lg font-bold text-slate-900 dark:text-white">
            Delayed Async Elements &amp; Dynamic Enabling
          </h2>
          <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">
            Triggers a realistic 900ms async job, then enables the confirmation
            button and renders a live toast. Automate with{" "}
            <strong>zero</strong> <code>waitForTimeout()</code>!
          </p>

          <div className="mt-4 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={triggerAsyncJob}
              disabled={asyncState === "loading"}
              className="inline-flex items-center gap-2 rounded-xl bg-indigo-700 px-4 py-2 text-xs font-semibold text-white hover:bg-indigo-800 disabled:cursor-wait dark:bg-indigo-600"
            >
              {asyncState === "loading" && (
                <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
              )}
              {asyncState === "loading"
                ? "Running Async Job..."
                : "Start Delayed Job"}
            </button>

            <button
              type="button"
              disabled={asyncState !== "ready"}
              onClick={() => setAsyncConfirmed(true)}
              className={`rounded-xl px-4 py-2 text-xs font-semibold transition ${
                asyncState === "ready"
                  ? "bg-emerald-700 text-white hover:bg-emerald-800 dark:bg-emerald-600"
                  : "cursor-not-allowed border border-slate-300 bg-slate-100 text-slate-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"
              }`}
            >
              Confirm Async Result
            </button>
          </div>

          {asyncState === "ready" && (
            <p
              role="status"
              data-testid="async-toast"
              className="mt-4 flex items-center gap-2 rounded-xl border border-emerald-300 bg-emerald-50 px-3.5 py-2.5 text-xs font-semibold text-emerald-950 dark:border-emerald-800 dark:bg-emerald-950 dark:text-emerald-200"
            >
              <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
              {asyncConfirmed
                ? "Async job #402 confirmed cleanly with web-first assertions!"
                : "Async job #402 ready — click Confirm Async Result!"}
            </p>
          )}

          <SolutionToggle
            label="Playwright Auto-Wait Solution"
            code={`await page.getByRole('button', { name: 'Start Delayed Job' }).click();
const confirmBtn = page.getByRole('button', { name: 'Confirm Async Result' });
// Playwright automatically waits for the button to become enabled!
await confirmBtn.click();
await expect(page.getByTestId('async-toast')).toContainText('confirmed cleanly');`}
          />
        </section>
      </div>
    </div>
  );
}
