import type { ReactNode } from "react";
import { AlertTriangle, Info, Lightbulb } from "lucide-react";
import { CodeBlock } from "@/components/CodeBlock";
import { MermaidDiagram } from "@/components/MermaidDiagram";

const LANG_LABELS: Record<string, string> = {
  js: "JavaScript Example",
  javascript: "JavaScript Example",
  ts: "TypeScript Example",
  typescript: "TypeScript Example",
  sql: "PostgreSQL / SQL Example",
  yaml: "YAML Configuration",
  yml: "YAML Configuration",
  json: "JSON Payload",
  bash: "CLI Command",
  sh: "CLI Command",
  gherkin: "BDD / Gherkin Feature",
  jql: "Jira JQL Queries",
  http: "HTTP Request / Response",
  text: "Practical Template",
  txt: "Practical Template",
};

function renderInline(text: string): ReactNode[] {
  const tokens = text.split(/(\*\*[^*]+\*\*|`[^`]+`|\*[^*]+\*)/g);
  return tokens.map((token, idx) => {
    if (token.startsWith("**") && token.endsWith("**")) {
      return (
        <strong
          key={idx}
          className="font-semibold text-slate-900 dark:text-white"
        >
          {token.slice(2, -2)}
        </strong>
      );
    }
    if (token.startsWith("`") && token.endsWith("`")) {
      return (
        <code
          key={idx}
          className="break-words [overflow-wrap:anywhere] rounded bg-slate-100 px-1.5 py-0.5 font-mono text-[0.875em] text-indigo-700 dark:bg-slate-800 dark:text-indigo-300"
        >
          {token.slice(1, -1)}
        </code>
      );
    }
    if (token.startsWith("*") && token.endsWith("*")) {
      return <em key={idx}>{token.slice(1, -1)}</em>;
    }
    return token;
  });
}

function splitTableCells(line: string): string[] {
  return line
    .trim()
    .slice(1, -1)
    .split(/(?<!\\)\|/)
    .map((cell) => cell.trim().replace(/\\\|/g, "|"));
}

export function MarkdownContent({ content }: { content: string }) {
  const lines = content.split(/\r?\n/);
  const blocks: ReactNode[] = [];
  let i = 0;

  while (i < lines.length) {
    const trimmed = lines[i].trim();

    if (!trimmed) {
      i += 1;
      continue;
    }

    // Fenced code blocks & Mermaid visual diagrams
    if (trimmed.startsWith("```")) {
      const start = i;
      const langRaw = trimmed.slice(3).trim().toLowerCase();
      const [lang, ...captionParts] = langRaw.split(/\s+/);
      const caption = captionParts.join(" ").trim() || undefined;
      i += 1;
      const codeLines: string[] = [];
      while (i < lines.length && !lines[i].trim().startsWith("```")) {
        codeLines.push(lines[i]);
        i += 1;
      }
      if (i < lines.length) i += 1; // skip closing ```

      const codeBody = codeLines.join("\n").trim();
      if (lang === "mermaid") {
        blocks.push(
          <MermaidDiagram key={start} chart={codeBody} caption={caption} />
        );
      } else {
        blocks.push(
          <CodeBlock
            key={start}
            code={codeBody}
            label={caption ?? LANG_LABELS[lang] ?? "Practical Example"}
          />
        );
      }
      continue;
    }

    // Markdown Tables
    if (
      trimmed.startsWith("|") &&
      trimmed.endsWith("|") &&
      i + 1 < lines.length &&
      /^\|[\s:|-]+\|$/.test(lines[i + 1].trim())
    ) {
      const start = i;
      const headers = splitTableCells(trimmed);
      i += 2; // skip header + separator
      const rows: string[][] = [];
      while (
        i < lines.length &&
        lines[i].trim().startsWith("|") &&
        lines[i].trim().endsWith("|")
      ) {
        rows.push(splitTableCells(lines[i]));
        i += 1;
      }

      blocks.push(
        <div
          key={start}
          className="my-6 overflow-x-auto rounded-2xl border border-slate-200 dark:border-slate-800"
        >
          <table className="w-full text-left text-sm">
            <thead className="border-b border-slate-200 bg-slate-50 text-xs font-semibold uppercase tracking-wider text-slate-600 dark:border-slate-800 dark:bg-slate-950/70 dark:text-slate-300">
              <tr>
                {headers.map((header, hIdx) => (
                  <th key={hIdx} scope="col" className="px-4 py-3">
                    {renderInline(header)}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 bg-white dark:divide-slate-800 dark:bg-slate-900">
              {rows.map((row, rIdx) => (
                <tr
                  key={rIdx}
                  className="align-top hover:bg-slate-50/70 dark:hover:bg-slate-800/40"
                >
                  {row.map((cell, cIdx) =>
                    cIdx === 0 ? (
                      <th
                        key={cIdx}
                        scope="row"
                        className="px-4 py-3 font-semibold text-slate-900 dark:text-white"
                      >
                        {renderInline(cell)}
                      </th>
                    ) : (
                      <td
                        key={cIdx}
                        className="px-4 py-3 leading-relaxed text-slate-700 dark:text-slate-300"
                      >
                        {renderInline(cell)}
                      </td>
                    )
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
      continue;
    }

    // Callouts & Blockquotes (> [!TIP], > [!NOTE], > [!WARNING])
    if (trimmed.startsWith(">")) {
      const start = i;
      const quoteLines: string[] = [];
      while (i < lines.length && lines[i].trim().startsWith(">")) {
        quoteLines.push(lines[i].trim().replace(/^>\s?/, ""));
        i += 1;
      }

      let variant: "tip" | "note" | "warning" = "note";
      const firstLine = quoteLines[0] ?? "";
      if (firstLine.startsWith("[!TIP]")) {
        variant = "tip";
        quoteLines.shift();
      } else if (firstLine.startsWith("[!WARNING]")) {
        variant = "warning";
        quoteLines.shift();
      } else if (firstLine.startsWith("[!NOTE]")) {
        variant = "note";
        quoteLines.shift();
      }

      const styles = {
        tip: {
          box: "border-emerald-200 bg-emerald-50/70 text-emerald-950 dark:border-emerald-900/70 dark:bg-emerald-950/40 dark:text-emerald-100",
          icon: Lightbulb,
          label: "Pro QA Tip",
        },
        warning: {
          box: "border-amber-200 bg-amber-50/70 text-amber-950 dark:border-amber-900/70 dark:bg-amber-950/40 dark:text-amber-100",
          icon: AlertTriangle,
          label: "Common Pitfall",
        },
        note: {
          box: "border-indigo-200 bg-indigo-50/70 text-indigo-950 dark:border-indigo-900/70 dark:bg-indigo-950/40 dark:text-indigo-100",
          icon: Info,
          label: "Key Takeaway",
        },
      }[variant];

      const Icon = styles.icon;
      blocks.push(
        <aside
          key={start}
          className={`my-5 rounded-2xl border p-4 text-sm leading-relaxed ${styles.box}`}
        >
          <p className="mb-1 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider">
            <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
            {styles.label}
          </p>
          <div className="space-y-1.5">
            {quoteLines.map((ql, qIdx) => (
              <p key={qIdx}>{renderInline(ql)}</p>
            ))}
          </div>
        </aside>
      );
      continue;
    }

    if (trimmed.startsWith("### ")) {
      blocks.push(
        <h3
          key={i}
          className="mt-6 text-lg font-bold text-slate-900 dark:text-white"
        >
          {renderInline(trimmed.slice(4))}
        </h3>
      );
      i += 1;
      continue;
    }

    if (trimmed.startsWith("## ")) {
      blocks.push(
        <h2
          key={i}
          className="mt-8 border-b border-slate-200 pb-2 text-xl font-bold tracking-tight text-slate-900 dark:border-slate-800 dark:text-white"
        >
          {renderInline(trimmed.slice(3))}
        </h2>
      );
      i += 1;
      continue;
    }

    if (trimmed.startsWith("# ")) {
      if (blocks.length > 0) {
        blocks.push(
          <h2
            key={i}
            className="mt-8 text-xl font-bold tracking-tight text-slate-900 dark:text-white"
          >
            {renderInline(trimmed.slice(2))}
          </h2>
        );
      }
      i += 1;
      continue;
    }

    // Bullet list
    if (trimmed.startsWith("- ")) {
      const items: string[] = [];
      const start = i;
      while (i < lines.length && lines[i].trim().startsWith("- ")) {
        items.push(lines[i].trim().slice(2));
        i += 1;
      }
      blocks.push(
        <ul
          key={start}
          className="mt-3 list-disc space-y-2 pl-5 text-slate-700 dark:text-slate-300"
        >
          {items.map((item, idx) => (
            <li key={idx} className="leading-relaxed">
              {renderInline(item)}
            </li>
          ))}
        </ul>
      );
      continue;
    }

    // Ordered list
    if (/^\d+\.\s+/.test(trimmed)) {
      const items: string[] = [];
      const start = i;
      while (i < lines.length && /^\d+\.\s+/.test(lines[i].trim())) {
        items.push(lines[i].trim().replace(/^\d+\.\s+/, ""));
        i += 1;
      }
      blocks.push(
        <ol
          key={start}
          className="mt-3 list-decimal space-y-2 pl-5 text-slate-700 dark:text-slate-300"
        >
          {items.map((item, idx) => (
            <li key={idx} className="leading-relaxed">
              {renderInline(item)}
            </li>
          ))}
        </ol>
      );
      continue;
    }

    // Paragraph
    blocks.push(
      <p
        key={i}
        className="mt-4 text-base leading-relaxed text-slate-700 dark:text-slate-300"
      >
        {renderInline(trimmed)}
      </p>
    );
    i += 1;
  }

  return <div>{blocks}</div>;
}
