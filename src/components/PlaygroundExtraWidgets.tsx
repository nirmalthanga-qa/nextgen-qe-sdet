"use client";

import { useEffect, useState } from "react";
import {
  Calendar,
  CheckSquare,
  ChevronLeft,
  ChevronRight,
  Code2,
  Database,
  Keyboard,
  MousePointerClick,
  SlidersHorizontal,
  Sparkles,
  ToggleRight,
  X,
} from "lucide-react";

const FRAMEWORKS = [
  "Playwright (TypeScript)",
  "Mobilewright (iOS & Android)",
  "Grafana k6 (Performance)",
  "DeepEval (Python)",
  "Promptfoo (TypeScript)",
  "PostgreSQL (pgvector)",
  "GitHub Actions (CI/CD)",
];

function SolutionSnippet({ code }: { code: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="mt-4 border-t border-slate-100 pt-3 dark:border-slate-800">
      <button
        type="button"
        onClick={() => setOpen((p) => !p)}
        aria-expanded={open}
        className="inline-flex items-center gap-1.5 text-xs font-semibold text-indigo-700 hover:underline dark:text-indigo-300"
      >
        <Code2 className="h-3.5 w-3.5" aria-hidden="true" />
        {open ? "Hide Playwright Solution" : "View Playwright Solution"}
      </button>
      {open && (
        <pre className="mt-2 overflow-x-auto rounded-xl bg-slate-950 p-3 text-xs leading-relaxed text-slate-100">
          <code>{code}</code>
        </pre>
      )}
    </div>
  );
}

export function PlaygroundExtraWidgets() {
  // Challenge 9: Forms (Checkboxes, Radios, Selects, Date, Range)
  const [selectedBrowsers, setSelectedBrowsers] = useState<string[]>(["chromium"]);
  const [execMode, setExecMode] = useState("headless");
  const [envTarget, setEnvTarget] = useState("staging");
  const [tags, setTags] = useState<string[]>(["@smoke"]);
  const [releaseDate, setReleaseDate] = useState("2026-12-20");
  const [workers, setWorkers] = useState(4);

  // Challenge 10: Hover, Tooltip & Right-Click Context Menu
  const [hovered, setHovered] = useState(false);
  const [contextMsg, setContextMsg] = useState("Right-click the target card to open custom actions.");
  const [contextMenuOpen, setContextMenuOpen] = useState(false);

  // Challenge 11: Autocomplete Combobox & Keyboard Shortcut
  const [comboQuery, setComboQuery] = useState("");
  const [comboSelected, setComboSelected] = useState<string | null>(null);
  const [shortcutTriggered, setShortcutTriggered] = useState(false);

  // Challenge 12: Accessible Modal & Toast
  const [modalOpen, setModalOpen] = useState(false);
  const [modalNote, setModalNote] = useState("");
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  // Challenge 13: Double-Click Inline Edit & Disabled Toggle
  const [inlineText, setInlineText] = useState("Double-click me to rename test suite");
  const [isEditingInline, setIsEditingInline] = useState(false);
  const [consentChecked, setConsentChecked] = useState(false);
  const [deployConfirmed, setDeployConfirmed] = useState(false);

  // Challenge 14: localStorage & Fetch (page.route practice)
  const [storageKey, setStorageKey] = useState("qe_feature_flag");
  const [storageVal, setStorageVal] = useState("enabled");
  const [storageStatus, setStorageStatus] = useState<string | null>(null);
  const [apiStatus, setApiStatus] = useState<string | null>(null);

  // Challenge 15: Custom Interactive Calendar Date Picker
  const [calendarOpen, setCalendarOpen] = useState(false);
  const [calYear, setCalYear] = useState(2026);
  const [calMonth, setCalMonth] = useState(11); // 0-indexed: 11 = December
  const [pickedDate, setPickedDate] = useState("2026-12-20");

  // Challenge 16: Toggle Switch, Form Validation, SVG Chart & BrowserContext/Emulation
  const [ciGateSwitch, setCiGateSwitch] = useState(true);
  const [notifyEmail, setNotifyEmail] = useState("");
  const [emailError, setEmailError] = useState<string | null>(null);
  const [emailSaved, setEmailSaved] = useState<string | null>(null);
  const [selectedSvgNode, setSelectedSvgNode] = useState<string>("Stage 2: API (98%)");
  const [envInfo, setEnvInfo] = useState("1280x720 · en-US");

  useEffect(() => {
    setEnvInfo(
      `${window.innerWidth}x${window.innerHeight} · ${navigator.language}`
    );
  }, []);

  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape" && modalOpen) {
        setModalOpen(false);
      }
      if (e.shiftKey && e.key.toLowerCase() === "p") {
        setShortcutTriggered(true);
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [modalOpen]);

  const filteredFrameworks = FRAMEWORKS.filter((fw) =>
    fw.toLowerCase().includes(comboQuery.toLowerCase())
  );

  function toggleBrowser(browser: string) {
    setSelectedBrowsers((prev) =>
      prev.includes(browser) ? prev.filter((b) => b !== browser) : [...prev, browser]
    );
  }

  async function handleFetchHealth() {
    setApiStatus("Fetching /api/health...");
    try {
      const res = await fetch("/api/health");
      const data = await res.json();
      setApiStatus(`HTTP ${res.status} · status=${data.status ?? "ok"}`);
    } catch {
      setApiStatus("Network error (great for page.route abort tests!)");
    }
  }

  return (
    <section aria-label="Additional Playwright UI challenges" className="mt-6">
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Challenge 09: Checkboxes, Radios, Select, Multi-Select, Date & Range */}
        <article className="scroll-mt-24 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6 dark:border-slate-800 dark:bg-slate-900">
          <span className="inline-flex items-center gap-1.5 font-mono text-xs font-bold text-indigo-700 dark:text-indigo-300">
            <SlidersHorizontal className="h-4 w-4" aria-hidden="true" />
            Challenge 09 · Form Controls &amp; Inputs
          </span>
          <h2 className="mt-1 text-lg font-bold text-slate-900 dark:text-white">
            Checkboxes, Radios, Selects, Date &amp; Slider
          </h2>
          <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">
            Practice <code>.check()</code>, <code>.selectOption()</code>, multi-select arrays, date inputs, and range sliders.
          </p>

          <div className="mt-4 space-y-4 text-sm">
            <fieldset>
              <legend className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                Target Browsers (Checkboxes)
              </legend>
              <div className="mt-1.5 flex flex-wrap gap-4">
                {["chromium", "firefox", "webkit"].map((b) => (
                  <label key={b} className="inline-flex items-center gap-1.5 capitalize">
                    <input
                      type="checkbox"
                      checked={selectedBrowsers.includes(b)}
                      onChange={() => toggleBrowser(b)}
                      className="rounded border-slate-300 text-indigo-600"
                    />
                    {b}
                  </label>
                ))}
              </div>
            </fieldset>

            <fieldset>
              <legend className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                Execution Mode (Radio Group)
              </legend>
              <div className="mt-1.5 flex flex-wrap gap-4">
                {["headless", "headed", "ui-mode"].map((mode) => (
                  <label key={mode} className="inline-flex items-center gap-1.5">
                    <input
                      type="radio"
                      name="exec-mode"
                      value={mode}
                      checked={execMode === mode}
                      onChange={() => setExecMode(mode)}
                    />
                    {mode}
                  </label>
                ))}
              </div>
            </fieldset>

            <div className="grid gap-3 sm:grid-cols-2">
              <label className="block">
                <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                  Environment (Single Select)
                </span>
                <select
                  value={envTarget}
                  onChange={(e) => setEnvTarget(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs dark:border-slate-700 dark:bg-slate-950"
                >
                  <option value="dev">Development</option>
                  <option value="staging">Staging</option>
                  <option value="prod">Production</option>
                </select>
              </label>

              <label className="block">
                <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                  Release Date (Date Input)
                </span>
                <input
                  type="date"
                  value={releaseDate}
                  onChange={(e) => setReleaseDate(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs dark:border-slate-700 dark:bg-slate-950"
                />
              </label>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <label className="block">
                <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                  Test Tags (Multi-Select)
                </span>
                <select
                  multiple
                  size={3}
                  value={tags}
                  onChange={(e) =>
                    setTags(Array.from(e.target.selectedOptions, (opt) => opt.value))
                  }
                  className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-2 py-1 text-xs dark:border-slate-700 dark:bg-slate-950"
                >
                  <option value="@smoke">@smoke</option>
                  <option value="@regression">@regression</option>
                  <option value="@a11y">@a11y</option>
                </select>
              </label>

              <label className="block">
                <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                  CI Workers: <strong>{workers}</strong>
                </span>
                <input
                  type="range"
                  min={1}
                  max={8}
                  value={workers}
                  onChange={(e) => setWorkers(Number(e.target.value))}
                  aria-label="CI Workers"
                  className="mt-3 w-full accent-indigo-600"
                />
              </label>
            </div>

            <p
              data-testid="form-summary"
              className="rounded-xl bg-slate-50 px-3 py-2 font-mono text-xs text-slate-700 dark:bg-slate-950 dark:text-slate-300"
            >
              {selectedBrowsers.join(",")} | {execMode} | {envTarget} | {tags.join(",")} | {releaseDate} | workers={workers}
            </p>
          </div>

          <SolutionSnippet
            code={`await page.getByLabel("firefox").check();
await page.getByLabel("headed").check();
await page.getByLabel("Environment (Single Select)").selectOption("prod");
await page.getByLabel("Test Tags (Multi-Select)").selectOption(["@smoke", "@a11y"]);
await page.getByLabel("Release Date (Date Input)").fill("2026-12-31");
await page.getByRole("slider", { name: "CI Workers" }).fill("6");`}
          />
        </article>

        {/* Challenge 10: Hover Tooltip & Right-Click Context Menu */}
        <article className="scroll-mt-24 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6 dark:border-slate-800 dark:bg-slate-900">
          <span className="inline-flex items-center gap-1.5 font-mono text-xs font-bold text-indigo-700 dark:text-indigo-300">
            <MousePointerClick className="h-4 w-4" aria-hidden="true" />
            Challenge 10 · Hover &amp; Context Menu
          </span>
          <h2 className="mt-1 text-lg font-bold text-slate-900 dark:text-white">
            Hover Tooltip &amp; Right-Click Context Menu
          </h2>
          <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">
            Reveal tooltips with <code>.hover()</code> and open custom context menus using <code>click(&#123; button: &quot;right&quot; &#125;)</code>.
          </p>

          <div className="mt-4 space-y-4">
            <div className="relative inline-block">
              <button
                type="button"
                onMouseEnter={() => setHovered(true)}
                onMouseLeave={() => setHovered(false)}
                onFocus={() => setHovered(true)}
                onBlur={() => setHovered(false)}
                className="rounded-xl border border-indigo-200 bg-indigo-50 px-4 py-2 text-xs font-semibold text-indigo-800 dark:border-indigo-800 dark:bg-indigo-950/60 dark:text-indigo-200"
              >
                Hover or Focus for Tooltip
              </button>
              {hovered && (
                <div
                  role="tooltip"
                  className="mt-2 rounded-lg bg-slate-900 px-3 py-1.5 text-xs font-medium text-white shadow-md dark:bg-slate-100 dark:text-slate-900"
                >
                  Tooltip revealed! Use locator.hover() in Playwright.
                </div>
              )}
            </div>

            <div
              onContextMenu={(e) => {
                e.preventDefault();
                setContextMenuOpen(true);
              }}
              data-testid="context-menu-zone"
              className="rounded-xl border border-dashed border-slate-300 bg-slate-50 p-4 text-xs text-slate-700 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-300"
            >
              <p className="font-semibold">Right-Click Target Zone</p>
              <p className="mt-1 text-slate-600 dark:text-slate-400">{contextMsg}</p>
              {contextMenuOpen && (
                <div role="menu" className="mt-3 flex gap-2">
                  <button
                    type="button"
                    role="menuitem"
                    onClick={() => {
                      setContextMsg("Context action executed: Run @smoke suite");
                      setContextMenuOpen(false);
                    }}
                    className="rounded-lg bg-indigo-600 px-3 py-1.5 text-xs font-semibold text-white"
                  >
                    Run @smoke
                  </button>
                  <button
                    type="button"
                    role="menuitem"
                    onClick={() => {
                      setContextMsg("Context action executed: Copy Trace Link");
                      setContextMenuOpen(false);
                    }}
                    className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-800 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
                  >
                    Copy Trace Link
                  </button>
                </div>
              )}
            </div>
          </div>

          <SolutionSnippet
            code={`await page.getByRole("button", { name: /Hover or Focus/i }).hover();
await expect(page.getByRole("tooltip")).toBeVisible();

await page.getByTestId("context-menu-zone").click({ button: "right" });
await page.getByRole("menuitem", { name: "Run @smoke" }).click();`}
          />
        </article>

        {/* Challenge 11: Autocomplete Combobox & Keyboard Shortcuts */}
        <article className="scroll-mt-24 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6 dark:border-slate-800 dark:bg-slate-900">
          <span className="inline-flex items-center gap-1.5 font-mono text-xs font-bold text-indigo-700 dark:text-indigo-300">
            <Keyboard className="h-4 w-4" aria-hidden="true" />
            Challenge 11 · Combobox &amp; Keyboard
          </span>
          <h2 className="mt-1 text-lg font-bold text-slate-900 dark:text-white">
            Autocomplete Combobox &amp; Keyboard Shortcuts
          </h2>
          <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">
            Filter ARIA <code>combobox</code> options and trigger global hotkeys via <code>page.keyboard.press(&quot;Shift+P&quot;)</code>.
          </p>

          <div className="mt-4 space-y-3 text-sm">
            <label className="block">
              <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                Search QE Tool (Combobox)
              </span>
              <input
                type="text"
                role="combobox"
                aria-expanded={comboQuery.length > 0}
                aria-controls="qe-tool-listbox"
                value={comboQuery}
                onChange={(e) => {
                  setComboQuery(e.target.value);
                  setComboSelected(null);
                }}
                placeholder="Type e.g. Promptfoo or Mobilewright..."
                className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs dark:border-slate-700 dark:bg-slate-950"
              />
            </label>

            {comboQuery.length > 0 && (
              <ul
                id="qe-tool-listbox"
                role="listbox"
                className="max-h-36 overflow-y-auto rounded-lg border border-slate-200 bg-slate-50 p-1 dark:border-slate-800 dark:bg-slate-950"
              >
                {filteredFrameworks.map((fw) => (
                  <li key={fw} role="option" aria-selected={comboSelected === fw}>
                    <button
                      type="button"
                      onClick={() => {
                        setComboSelected(fw);
                        setComboQuery(fw);
                      }}
                      className="w-full rounded-md px-2.5 py-1.5 text-left text-xs hover:bg-indigo-100 dark:hover:bg-indigo-950"
                    >
                      {fw}
                    </button>
                  </li>
                ))}
              </ul>
            )}

            <p className="text-xs text-slate-600 dark:text-slate-300">
              Selected Tool: <strong>{comboSelected ?? "None"}</strong>
            </p>
            <p className="rounded-lg bg-slate-50 px-3 py-2 text-xs text-slate-700 dark:bg-slate-950 dark:text-slate-300">
              Press <kbd className="rounded border px-1.5 py-0.5 font-mono">Shift + P</kbd>:{" "}
              <strong>{shortcutTriggered ? "Shortcut Triggered!" : "Waiting for shortcut..."}</strong>
            </p>
          </div>

          <SolutionSnippet
            code={`const input = page.getByRole("combobox", { name: /Search QE Tool/i });
await input.fill("Promptfoo");
await page.getByRole("option", { name: /Promptfoo/i }).click();
await page.keyboard.press("Shift+P");
await expect(page.getByText("Shortcut Triggered!")).toBeVisible();`}
          />
        </article>

        {/* Challenge 12: Accessible Modal Dialog & Toast Notification */}
        <article className="scroll-mt-24 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6 dark:border-slate-800 dark:bg-slate-900">
          <span className="inline-flex items-center gap-1.5 font-mono text-xs font-bold text-indigo-700 dark:text-indigo-300">
            <Sparkles className="h-4 w-4" aria-hidden="true" />
            Challenge 12 · Modal Dialog &amp; Live Toast
          </span>
          <h2 className="mt-1 text-lg font-bold text-slate-900 dark:text-white">
            Accessible Modal Dialog (Esc to Close) &amp; Toast
          </h2>
          <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">
            Scope actions inside <code>getByRole(&quot;dialog&quot;)</code> and verify <code>role=&quot;status&quot;</code> toast feedback.
          </p>

          <div className="mt-4 space-y-3">
            <button
              type="button"
              onClick={() => setModalOpen(true)}
              className="rounded-xl bg-indigo-600 px-4 py-2 text-xs font-semibold text-white hover:bg-indigo-700"
            >
              Open QA Sign-Off Modal
            </button>

            {toastMsg && (
              <div
                role="status"
                aria-live="polite"
                className="rounded-xl border border-emerald-200 bg-emerald-50 px-3 py-2 text-xs font-semibold text-emerald-800 dark:border-emerald-900 dark:bg-emerald-950/60 dark:text-emerald-200"
              >
                {toastMsg}
              </div>
            )}

            {modalOpen && (
              <div
                role="dialog"
                aria-modal="true"
                aria-labelledby="qa-signoff-modal-title"
                className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4"
              >
                <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-xl dark:border-slate-800 dark:bg-slate-900">
                  <div className="flex items-center justify-between">
                    <h4 id="qa-signoff-modal-title" className="text-base font-bold text-slate-900 dark:text-white">
                      Release QA Sign-Off
                    </h4>
                    <button
                      type="button"
                      aria-label="Close modal"
                      onClick={() => setModalOpen(false)}
                      className="rounded-lg p-1 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800"
                    >
                      <X className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                  <label className="mt-3 block text-xs font-semibold text-slate-700 dark:text-slate-300">
                    Sign-off Note
                    <input
                      type="text"
                      value={modalNote}
                      onChange={(e) => setModalNote(e.target.value)}
                      placeholder="All 49 Playwright + WCAG tests green"
                      className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs dark:border-slate-700 dark:bg-slate-950"
                    />
                  </label>
                  <div className="mt-4 flex justify-end gap-2">
                    <button
                      type="button"
                      onClick={() => setModalOpen(false)}
                      className="rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-semibold"
                    >
                      Cancel
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setToastMsg(`QA Sign-Off saved: ${modalNote || "Approved"}`);
                        setModalOpen(false);
                      }}
                      className="rounded-lg bg-indigo-600 px-3 py-1.5 text-xs font-semibold text-white"
                    >
                      Approve Release
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>

          <SolutionSnippet
            code={`await page.getByRole("button", { name: "Open QA Sign-Off Modal" }).click();
const dialog = page.getByRole("dialog", { name: "Release QA Sign-Off" });
await dialog.getByLabel("Sign-off Note").fill("Approved for prod");
await dialog.getByRole("button", { name: "Approve Release" }).click();
await expect(page.getByRole("status")).toContainText("Approved for prod");`}
          />
        </article>

        {/* Challenge 13: Double-Click Inline Edit & Disabled/Enabled Gate */}
        <article className="scroll-mt-24 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6 dark:border-slate-800 dark:bg-slate-900">
          <span className="inline-flex items-center gap-1.5 font-mono text-xs font-bold text-indigo-700 dark:text-indigo-300">
            <CheckSquare className="h-4 w-4" aria-hidden="true" />
            Challenge 13 · Double-Click &amp; Actionability
          </span>
          <h2 className="mt-1 text-lg font-bold text-slate-900 dark:text-white">
            Double-Click Inline Edit &amp; Disabled Button Gate
          </h2>
          <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">
            Trigger inline editing with <code>.dblclick()</code> and assert <code>toBeDisabled()</code> → <code>toBeEnabled()</code>.
          </p>

          <div className="mt-4 space-y-4 text-xs">
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 dark:border-slate-800 dark:bg-slate-950">
              {isEditingInline ? (
                <input
                  type="text"
                  aria-label="Inline suite name"
                  value={inlineText}
                  onChange={(e) => setInlineText(e.target.value)}
                  onBlur={() => setIsEditingInline(false)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") setIsEditingInline(false);
                  }}
                  autoFocus
                  className="w-full rounded border border-indigo-400 bg-white px-2 py-1 text-xs dark:bg-slate-900"
                />
              ) : (
                <p
                  data-testid="dblclick-target"
                  onDoubleClick={() => setIsEditingInline(true)}
                  className="cursor-pointer font-semibold text-slate-800 dark:text-slate-100"
                >
                  {inlineText}
                </p>
              )}
            </div>

            <div className="space-y-2">
              <label className="inline-flex items-center gap-2 text-slate-700 dark:text-slate-300">
                <input
                  type="checkbox"
                  checked={consentChecked}
                  onChange={(e) => {
                    setConsentChecked(e.target.checked);
                    if (!e.target.checked) setDeployConfirmed(false);
                  }}
                />
                I confirm all CI gates passed
              </label>
              <div>
                <button
                  type="button"
                  disabled={!consentChecked}
                  onClick={() => setDeployConfirmed(true)}
                  className="rounded-xl bg-emerald-700 px-4 py-2 text-xs font-semibold text-white transition disabled:cursor-not-allowed disabled:opacity-50"
                >
                  Trigger Production Deploy
                </button>
              </div>
              {deployConfirmed && (
                <p className="font-semibold text-emerald-700 dark:text-emerald-400">
                  Production deploy triggered!
                </p>
              )}
            </div>
          </div>

          <SolutionSnippet
            code={`await page.getByTestId("dblclick-target").dblclick();
await page.getByLabel("Inline suite name").fill("Nightly Regression");
await page.keyboard.press("Enter");

const deployBtn = page.getByRole("button", { name: "Trigger Production Deploy" });
await expect(deployBtn).toBeDisabled();
await page.getByLabel(/confirm all CI gates/i).check();
await expect(deployBtn).toBeEnabled();`}
          />
        </article>

        {/* Challenge 14: Browser Storage & Network Mocking Target */}
        <article className="scroll-mt-24 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6 dark:border-slate-800 dark:bg-slate-900">
          <span className="inline-flex items-center gap-1.5 font-mono text-xs font-bold text-indigo-700 dark:text-indigo-300">
            <Database className="h-4 w-4" aria-hidden="true" />
            Challenge 14 · Storage &amp; page.route()
          </span>
          <h2 className="mt-1 text-lg font-bold text-slate-900 dark:text-white">
            Browser Storage (localStorage) &amp; Network Mock Target
          </h2>
          <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">
            Inspect <code>localStorage</code> state and intercept <code>/api/health</code> with <code>page.route()</code>.
          </p>

          <div className="mt-4 space-y-3 text-xs">
            <div className="grid gap-2 sm:grid-cols-2">
              <input
                type="text"
                aria-label="Storage key"
                value={storageKey}
                onChange={(e) => setStorageKey(e.target.value)}
                className="rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 dark:border-slate-700 dark:bg-slate-950"
              />
              <input
                type="text"
                aria-label="Storage value"
                value={storageVal}
                onChange={(e) => setStorageVal(e.target.value)}
                className="rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 dark:border-slate-700 dark:bg-slate-950"
              />
            </div>

            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => {
                  window.localStorage.setItem(storageKey, storageVal);
                  setStorageStatus(`Saved ${storageKey}=${storageVal}`);
                }}
                className="rounded-lg bg-indigo-600 px-3 py-1.5 font-semibold text-white"
              >
                Save to localStorage
              </button>
              <button
                type="button"
                onClick={() => {
                  const val = window.localStorage.getItem(storageKey);
                  setStorageStatus(`Read ${storageKey}=${val ?? "null"}`);
                }}
                className="rounded-lg border border-slate-300 px-3 py-1.5 font-semibold dark:border-slate-700"
              >
                Read Key
              </button>
              <button
                type="button"
                onClick={handleFetchHealth}
                className="rounded-lg border border-emerald-300 bg-emerald-50 px-3 py-1.5 font-semibold text-emerald-800 dark:border-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-200"
              >
                Fetch /api/health
              </button>
            </div>

            {storageStatus && (
              <p className="font-mono text-slate-700 dark:text-slate-300">{storageStatus}</p>
            )}
            {apiStatus && (
              <p data-testid="api-health-status" className="font-mono text-indigo-700 dark:text-indigo-300">
                {apiStatus}
              </p>
            )}
          </div>

          <SolutionSnippet
            code={`await page.route("**/api/health", (r) =>
  r.fulfill({ status: 200, json: { status: "mocked-ok" } })
);
await page.getByRole("button", { name: "Fetch /api/health" }).click();
await expect(page.getByTestId("api-health-status")).toContainText("mocked-ok");`}
          />
        </article>

        {/* Challenge 15: Custom Interactive Calendar Date Picker */}
        <article className="scroll-mt-24 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6 dark:border-slate-800 dark:bg-slate-900">
          <span className="inline-flex items-center gap-1.5 font-mono text-xs font-bold text-indigo-700 dark:text-indigo-300">
            <Calendar className="h-4 w-4" aria-hidden="true" />
            Challenge 15 · Custom Calendar Date Picker
          </span>
          <h2 className="mt-1 text-lg font-bold text-slate-900 dark:text-white">
            Interactive Date Picker (Month Nav &amp; Disabled Dates)
          </h2>
          <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">
            Unlike native <code>&lt;input type=&quot;date&quot;&gt;</code>, custom date pickers require opening the calendar grid, navigating months, and clicking an enabled day button.
          </p>

          <div className="mt-4 space-y-3 text-xs">
            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                aria-expanded={calendarOpen}
                onClick={() => setCalendarOpen((v) => !v)}
                className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 font-semibold text-slate-900 hover:border-indigo-500 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
              >
                <Calendar className="h-3.5 w-3.5 text-indigo-600 dark:text-indigo-400" aria-hidden="true" />
                Open Calendar ({pickedDate})
              </button>
              <span
                data-testid="picked-calendar-date"
                className="font-mono font-semibold text-indigo-700 dark:text-indigo-300"
              >
                Selected: {pickedDate}
              </span>
            </div>

            {calendarOpen && (
              <div
                role="dialog"
                aria-label="Release calendar picker"
                className="w-full max-w-xs rounded-xl border border-slate-300 bg-slate-50 p-3 shadow-sm dark:border-slate-700 dark:bg-slate-950"
              >
                <div className="mb-2 flex items-center justify-between">
                  <button
                    type="button"
                    aria-label="Previous Month"
                    onClick={() => {
                      if (calMonth === 0) {
                        setCalMonth(11);
                        setCalYear((y) => y - 1);
                      } else {
                        setCalMonth((m) => m - 1);
                      }
                    }}
                    className="rounded-md border border-slate-300 p-1 hover:bg-slate-200 dark:border-slate-700 dark:hover:bg-slate-800"
                  >
                    <ChevronLeft className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                  <span
                    data-testid="calendar-month-label"
                    className="font-bold text-slate-900 dark:text-white"
                  >
                    {new Date(calYear, calMonth, 1).toLocaleString("en-US", {
                      month: "long",
                      year: "numeric",
                    })}
                  </span>
                  <button
                    type="button"
                    aria-label="Next Month"
                    onClick={() => {
                      if (calMonth === 11) {
                        setCalMonth(0);
                        setCalYear((y) => y + 1);
                      } else {
                        setCalMonth((m) => m + 1);
                      }
                    }}
                    className="rounded-md border border-slate-300 p-1 hover:bg-slate-200 dark:border-slate-700 dark:hover:bg-slate-800"
                  >
                    <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>

                <div className="grid grid-cols-7 gap-1 text-center text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                  {["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"].map((d) => (
                    <span key={d}>{d}</span>
                  ))}
                </div>

                <div className="mt-1 grid grid-cols-7 gap-1">
                  {Array.from(
                    { length: new Date(calYear, calMonth, 1).getDay() },
                    (_, idx) => (
                      <span key={`empty-${idx}`} />
                    )
                  )}
                  {Array.from(
                    { length: new Date(calYear, calMonth + 1, 0).getDate() },
                    (_, idx) => {
                      const day = idx + 1;
                      const iso = `${calYear}-${String(calMonth + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
                      const isDisabled = day <= 5;
                      const isSelected = pickedDate === iso;
                      return (
                        <button
                          key={iso}
                          type="button"
                          disabled={isDisabled}
                          aria-label={`Select ${iso}`}
                          onClick={() => {
                            setPickedDate(iso);
                            setCalendarOpen(false);
                          }}
                          className={`rounded-md py-1 text-xs font-semibold transition ${
                            isSelected
                              ? "bg-indigo-600 text-white"
                              : isDisabled
                                ? "cursor-not-allowed text-slate-400 line-through dark:text-slate-600"
                                : "text-slate-800 hover:bg-indigo-100 dark:text-slate-200 dark:hover:bg-indigo-950"
                          }`}
                        >
                          {day}
                        </button>
                      );
                    }
                  )}
                </div>
              </div>
            )}
          </div>

          <SolutionSnippet
            code={`await page.getByRole("button", { name: /Open Calendar/i }).click();
await page.getByRole("button", { name: "Next Month" }).click();
await page.getByRole("button", { name: "Select 2027-01-15" }).click();
await expect(page.getByTestId("picked-calendar-date")).toContainText("2027-01-15");`}
          />
        </article>

        {/* Challenge 16: Toggle Switch, Form Validation, SVG Chart & BrowserContext/Emulation */}
        <article className="scroll-mt-24 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6 dark:border-slate-800 dark:bg-slate-900">
          <span className="inline-flex items-center gap-1.5 font-mono text-xs font-bold text-indigo-700 dark:text-indigo-300">
            <ToggleRight className="h-4 w-4" aria-hidden="true" />
            Challenge 16 · Toggle, Validation, SVG &amp; Emulation
          </span>
          <h2 className="mt-1 text-lg font-bold text-slate-900 dark:text-white">
            Toggle Switch, Form Validation, SVG &amp; Context Target
          </h2>
          <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">
            Practice <code>role=&quot;switch&quot;</code> toggles, client validation errors (<code>role=&quot;alert&quot;</code>), clickable <code>&lt;svg&gt;</code> chart nodes, and viewport/locale emulation.
          </p>

          <div className="mt-4 space-y-4 text-xs">
            {/* Toggle Switch */}
            <div className="flex items-center justify-between rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 dark:border-slate-800 dark:bg-slate-950">
              <span className="font-semibold text-slate-800 dark:text-slate-200">
                Strict WCAG Release Gate
              </span>
              <button
                type="button"
                role="switch"
                aria-checked={ciGateSwitch}
                aria-label="Strict WCAG Release Gate"
                onClick={() => setCiGateSwitch((v) => !v)}
                className={`relative inline-flex h-6 w-11 items-center rounded-full transition ${
                  ciGateSwitch
                    ? "bg-indigo-600"
                    : "bg-slate-400 dark:bg-slate-700"
                }`}
              >
                <span
                  className={`inline-block h-4 w-4 transform rounded-full bg-white transition ${
                    ciGateSwitch ? "translate-x-6" : "translate-x-1"
                  }`}
                />
              </button>
            </div>

            {/* Form Validation */}
            <form
              noValidate
              onSubmit={(e) => {
                e.preventDefault();
                if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(notifyEmail.trim())) {
                  setEmailError("Enter a valid QA alert email (e.g. qa@company.com).");
                  setEmailSaved(null);
                  return;
                }
                setEmailError(null);
                setEmailSaved(`Alert recipient saved: ${notifyEmail.trim()}`);
              }}
              className="space-y-2"
            >
              <div className="flex gap-2">
                <input
                  type="email"
                  aria-label="QA Alert Email"
                  aria-invalid={Boolean(emailError)}
                  value={notifyEmail}
                  onChange={(e) => setNotifyEmail(e.target.value)}
                  placeholder="Enter alert email..."
                  className="flex-1 rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-slate-900 placeholder:text-slate-500 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100 dark:placeholder:text-slate-400"
                />
                <button
                  type="submit"
                  className="rounded-lg bg-indigo-600 px-3 py-1.5 font-semibold text-white hover:bg-indigo-700"
                >
                  Validate &amp; Save
                </button>
              </div>
              {emailError && (
                <p role="alert" className="font-semibold text-red-700 dark:text-red-400">
                  {emailError}
                </p>
              )}
              {emailSaved && (
                <p data-testid="email-validation-ok" className="font-semibold text-emerald-700 dark:text-emerald-300">
                  {emailSaved}
                </p>
              )}
            </form>

            {/* Interactive SVG Chart */}
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 dark:border-slate-800 dark:bg-slate-950">
              <div className="flex items-center justify-between">
                <span className="font-semibold text-slate-700 dark:text-slate-200">
                  Interactive SVG Pipeline Nodes:
                </span>
                <span data-testid="svg-selected-node" className="font-mono text-indigo-700 dark:text-indigo-300">
                  {selectedSvgNode}
                </span>
              </div>
              <svg
                role="group"
                aria-label="CI Pipeline Pass Rate SVG"
                viewBox="0 0 260 44"
                className="mt-2 h-11 w-full"
              >
                <line x1="25" y1="22" x2="235" y2="22" stroke="#64748b" strokeWidth="2" />
                {[
                  { cx: 30, label: "Stage 1: Unit (100%)", fill: "#4f46e5" },
                  { cx: 130, label: "Stage 2: API (98%)", fill: "#059669" },
                  { cx: 230, label: "Stage 3: E2E (99%)", fill: "#0284c7" },
                ].map((node) => (
                  <circle
                    key={node.label}
                    cx={node.cx}
                    cy={22}
                    r={12}
                    fill={node.fill}
                    role="button"
                    tabIndex={0}
                    aria-label={node.label}
                    onClick={() => setSelectedSvgNode(node.label)}
                    className="cursor-pointer opacity-90 hover:opacity-100"
                  />
                ))}
              </svg>
              <p data-testid="emulation-context-info" className="mt-1 font-mono text-[11px] text-slate-600 dark:text-slate-400">
                Context Viewport &amp; Locale: {envInfo}
              </p>
            </div>
          </div>

          <SolutionSnippet
            code={`await page.getByRole("switch", { name: "Strict WCAG Release Gate" }).click();
await page.getByRole("button", { name: "Validate & Save" }).click();
await expect(page.getByRole("alert").filter({ hasText: "valid QA alert email" })).toBeVisible();
await page.locator('svg circle[aria-label="Stage 3: E2E (99%)"]').click();
// BrowserContext & Emulation:
const mobileCtx = await browser.newContext({ ...devices["iPhone 15"], locale: "fr-FR" });`}
          />
        </article>
      </div>
    </section>
  );
}
