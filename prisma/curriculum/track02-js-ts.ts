import type { SeedTrack } from "./types";
import { track02PythonLessons } from "./track02-python";

export const track02JsTs: SeedTrack = {
  slug: "javascript-typescript",
  title: "Pick a Programming Language (TypeScript & Python)",
  description:
    "Master TypeScript/JavaScript for Playwright (Web), Mobilewright (Mobile), and Promptfoo CLI—plus Python (Pytest, Pydantic, Asyncio) as the primary language for AI Evaluation with DeepEval.",
  orderIndex: 2,
  isPublished: true,
  lessons: [
    {
      slug: "js-getting-started-variables-and-types",
      title: "JS from Scratch: Node.js, Variables (const / let / var) & Primitive Types",
      orderIndex: 1,
      isPublished: true,
      contentMd: `# Getting Started with JavaScript: Node.js, Variables & Data Types

If you are coming from Manual QA and writing your very first line of code — welcome! This lesson starts at **Day 0** with pure JavaScript (we won't touch TypeScript until you are completely comfortable with JavaScript).

## Where Does JavaScript Run?

\`\`\`mermaid How JavaScript Runs in Browsers vs. Node.js
flowchart LR
    CODE["Your JS File (hello.js)"] --> B["Web Browser (Chrome / Safari / Firefox) — Drives UI & DOM"]
    CODE --> N["Node.js Runtime (Terminal / CI) — Runs Playwright, API Tests & Backend"]
\`\`\`

- To run any JavaScript file on your laptop, open your terminal and type: \`node hello.js\`.

## Storing Data in Variables: \`const\` vs. \`let\` vs. \`var\`

| Keyword | Can Be Reassigned? | Scope | When to Use |
| :--- | :---: | :--- | :--- |
| **\`const\`** | **No** | Block (\`{ ... }\`) | **Default choice (90% of variables)** — URLs, user objects, test data |
| **\`let\`** | **Yes** | Block (\`{ ... }\`) | Values that legitimately change — loop counters, retry counts |
| **\`var\`** | Yes | Function (leaks out of \`if\`/\`for\`!) | **Legacy — avoid in modern JS!** |

\`\`\`js Example 1: Declaring & Updating Variables
const baseUrl = 'http://localhost:3000'; // Never changes
let attempt = 1;                         // Will change on retry

attempt = attempt + 1;
console.log(baseUrl); // http://localhost:3000
console.log(attempt); // 2

// Trying to reassign a const throws an immediate error:
// baseUrl = 'https://other.com'; -> TypeError: Assignment to constant variable
\`\`\`

## The 5 Everyday Primitive Data Types

| Type | Example Values | \`typeof\` Output | Where QA Sees It |
| :--- | :--- | :--- | :--- |
| **\`string\`** | \`'Playwright'\`, \`"admin@nextgenqe.dev"\` | \`"string"\` | Emails, headings, status text, URLs |
| **\`number\`** | \`200\`, \`404\`, \`99.95\` | \`"number"\` | HTTP status codes, prices, timeouts, quiz scores |
| **\`boolean\`** | \`true\`, \`false\` | \`"boolean"\` | Checkboxes, \`isPublished\`, assertion pass/fail |
| **\`null\`** | \`null\` | \`"object"\` *(famous JS quirk!)* | Intentional empty field (e.g., \`completedAt: null\`) |
| **\`undefined\`** | \`undefined\` | \`"undefined"\` | Unassigned variable or missing JSON property |

> [!TIP]
> **Always use \`const\` first.** Only switch to \`let\` when you explicitly need to reassign the variable. This prevents accidental overwrites in long test files.`,
      codeSnippet: `// Hands-On Practice: Save as lesson01.js and run with "node lesson01.js"
const learnerName = 'Nirmal QE';
const passedTests = 18;
const totalTests = 20;
let isReleaseReady = false;
const blockedReason = null;

const passRate = (passedTests / totalTests) * 100;
isReleaseReady = passRate >= 90;

console.log(\`Learner: \${learnerName}\`);
console.log(\`Pass Rate: \${passRate}% | Ready: \${isReleaseReady}\`);
console.log('Blocked reason is null?', blockedReason === null);`,
    },
    {
      slug: "js-operators-conditionals-and-loops",
      title: "Operators (===, ??, ?.), Truthy/Falsy, Conditionals & Loops",
      orderIndex: 2,
      isPublished: true,
      contentMd: `# Operators, Conditionals & Loops from Scratch

Every test makes decisions (*"If status is 200, pass; else fail"*) and repeats checks across datasets (*"Test login for all 5 roles"*).

## Loose (\`==\`) vs. Strict (\`===\`) & Safe Operators

| Expression | Result | Why? |
| :--- | :---: | :--- |
| \`'200' == 200\` | \`true\` | **Dangerous!** \`==\` silently converts the string \`'200'\` to number \`200\` |
| \`'200' === 200\` | \`false\` | **Safe!** \`===\` checks **both value AND exact data type** |
| \`0 || 3\` | \`3\` | \`||\` treats \`0\` as falsy and overwrites it with \`3\` |
| \`0 ?? 3\` | \`0\` | **Nullish Coalescing (\`??\`)** falls back ONLY for \`null\` or \`undefined\` |
| \`user?.address?.city\` | \`undefined\` | **Optional Chaining (\`?.\`)** safely reads nested keys without crashing |

## The Only 6 Falsy Values in JavaScript
Memorize these 6 — **every other value in JavaScript is truthy** (including empty array \`[]\` and empty object \`{}\`!):
1. \`false\`
2. \`0\` (and \`-0\`)
3. \`""\` (empty string)
4. \`null\`
5. \`undefined\`
6. \`NaN\` (Not a Number)

## Decision Flow (\`if / else if / else\`)

\`\`\`mermaid Conditional HTTP Status Routing
flowchart TD
    S["Receive HTTP Status Code"] --> C1{"status >= 200 && status < 300?"}
    C1 -->|Yes| OK["Success (2xx) — Parse JSON"]
    C1 -->|No| C2{"status === 401?"}
    C2 -->|Yes| AUTH["Unauthenticated — Redirect to /login"]
    C2 -->|No| C3{"status === 403?"}
    C3 -->|Yes| FORB["Forbidden — Show 403 Alert"]
    C3 -->|No| ERR["Log Unexpected Error"]
\`\`\`

## Choosing the Right Loop

| Loop Type | Syntax | Best Use Case in QA |
| :--- | :--- | :--- |
| **\`for...of\`** | \`for (const user of users) { ... }\` | **#1 choice for arrays** — clean and works with \`await\`! |
| **Classic \`for\`** | \`for (let i = 0; i < 5; i++) { ... }\` | When you need an exact numeric index or retry count |
| **\`while\`** | \`while (attempts < 3) { ... }\` | Repeating until a dynamic condition becomes true |`,
      codeSnippet: `// Hands-On Practice: Conditionals, Nullish Coalescing & Loops
const configRetries = 0;
const retries = configRetries ?? 2; // Preserves explicit 0!

const testAccounts = [
  { email: 'admin@nextgenqe.dev', role: 'ADMIN', expectedStatus: 200 },
  { email: 'learner@nextgenqe.dev', role: 'LEARNER', expectedStatus: 403 },
];

for (const account of testAccounts) {
  const canAccessAdmin = account.role === 'ADMIN';
  const label = canAccessAdmin ? 'ALLOWED' : 'BLOCKED';
  console.log(\`\${account.email} (\${account.role}) -> \${label} (HTTP \${account.expectedStatus})\`);
}
console.log('Configured retries:', retries);`,
    },
    {
      slug: "js-functions-parameters-and-arrows",
      title: "Functions from Scratch: Declarations, Arrow Functions & Parameters",
      orderIndex: 3,
      isPublished: true,
      contentMd: `# Functions from Scratch: Reusable Building Blocks

A **function** is a named, reusable machine: you pass **inputs (parameters)** in, it executes logic, and sends an **output (return value)** back.

\`\`\`mermaid Anatomy of a JavaScript Function
flowchart LR
    IN["Inputs / Parameters: (passed, total)"] --> FN["Function Body: calculatePassRate()"]
    FN --> OUT["Return Value: 94.5"]
\`\`\`

## 3 Ways to Write Functions

| Style | Syntax | Key Characteristic |
| :--- | :--- | :--- |
| **Function Declaration** | \`function sum(a, b) { return a + b; }\` | Hoisted (can be called before its line in the file) |
| **Function Expression** | \`const sum = function (a, b) { return a + b; };\` | Stored in a \`const\` variable (not hoisted) |
| **Arrow Function (Modern)** | \`const sum = (a, b) => a + b;\` | Concise, implicit return on 1 line, inherits surrounding \`this\` |

## Clean Function Patterns Every SDET Uses
- **Default Parameters:** \`function wait(ms = 1000)\` avoids \`undefined\` bugs when callers skip optional arguments.
- **Early Return (Guard Clauses):** Handle invalid inputs immediately at the top so your code stays flat and readable.
- **Rest Parameters (\`...tags\`):** Accepts any number of arguments as a clean array.

\`\`\`js Example: Clean Early Return vs. Nested Ifs
function gradeQuiz(score) {
  if (score < 0 || score > 100) return 'Invalid Score';
  if (score >= 90) return 'Distinction';
  if (score >= 70) return 'Pass';
  return 'Needs Review';
}

console.log(gradeQuiz(95));  // Distinction
console.log(gradeQuiz(60));  // Needs Review
console.log(gradeQuiz(120)); // Invalid Score
\`\`\`

> [!WARNING]
> If you forget the \`return\` keyword inside a multi-line function block \`{ ... }\`, JavaScript silently returns \`undefined\`!`,
      codeSnippet: `// Hands-On Practice: Reusable QA Helper Functions
function calculatePassRate(passed, total, decimals = 1) {
  if (total <= 0) return 0;
  return Number(((passed / total) * 100).toFixed(decimals));
}

const isSuccessStatus = (code) => code >= 200 && code < 300;
const formatTestTags = (...tags) => tags.map((tag) => \`@\${tag}\`).join(' ');

console.log('Pass Rate:', calculatePassRate(47, 50)); // 94
console.log('201 is success?', isSuccessStatus(201)); // true
console.log('Tags:', formatTestTags('smoke', 'p0', 'rbac')); // @smoke @p0 @rbac`,
    },
    {
      slug: "js-arrays-and-functional-methods",
      title: "Arrays from Scratch: Indexing, Slice vs. Splice, map, filter & reduce",
      orderIndex: 4,
      isPublished: true,
      contentMd: `# Arrays from Scratch & Functional Data Pipelines

An **Array** stores an ordered list of values starting at index **\`0\`**. Almost every list API (\`GET /api/tracks\`, \`GET /api/revision-items\`) returns an array of objects!

## Visualizing Functional Array Pipelines

\`\`\`mermaid Non-Mutating Array Transformation Pipeline
flowchart LR
    RAW["Raw Tracks Array (5 items)"] --> F[".filter(t => t.isPublished) (4 items)"]
    F --> M[".map(t => t.lessons) ([10, 12, 10, 8])"]
    M --> R[".reduce((sum, n) => sum + n, 0) (Total: 40)"]
\`\`\`

## Mutating vs. Non-Mutating Methods (Major Interview Topic!)

| Method | Mutates Original Array? | What It Does | Example |
| :--- | :---: | :--- | :--- |
| **\`slice(1, 3)\`** | **No (Safe)** | Returns a shallow copy from index 1 up to (not including) 3 | \`[10,20,30,40].slice(1,3)\` → \`[20,30]\` |
| **\`splice(1, 2)\`** | **Yes (Mutates!)** | Removes/inserts items directly inside the original array | Deletes 2 items starting at index 1 |
| **\`push()\` / \`pop()\`** | **Yes** | Adds / removes item at the end | \`list.push('new')\` |
| **\`sort()\` vs. \`toSorted()\`** | \`sort\` = Yes / \`toSorted\` = **No** | Sorts items (for numbers ALWAYS pass \`(a, b) => a - b\`!) | \`[10, 2, 30].toSorted((a,b) => a - b)\` |
| **\`map()\` / \`filter()\`** | **No (Safe)** | Transforms or selects matching items into a fresh array | \`users.filter(u => u.role === 'ADMIN')\` |

\`\`\`js Common Trap: Numeric Sorting in JavaScript!
const scores = [100, 20, 5, 80];
console.log(scores.toSorted());                 // [100, 20, 5, 80] <- WRONG! Sorts as strings!
console.log(scores.toSorted((a, b) => a - b));  // [5, 20, 80, 100] <- CORRECT!
\`\`\`

## Checking Conditions with \`find\`, \`some\` & \`every\`
- **\`find\`:** Returns the first matching item (or \`undefined\`).
- **\`some\`:** Returns \`true\` if **at least one** element matches (e.g., *"Does any test have status FAILED?"*).
- **\`every\`:** Returns \`true\` only if **all** elements match (e.g., *"Do all API items have a valid UUID?"*).`,
      codeSnippet: `// Hands-On Practice: Real API Response Processing with Arrays
const apiTracks = [
  { slug: 'qa-foundations', lessons: 12, isPublished: true },
  { slug: 'javascript-typescript', lessons: 12, isPublished: true },
  { slug: 'wip-draft-track', lessons: 1, isPublished: false },
];

const publishedTracks = apiTracks.filter((t) => t.isPublished);
const slugs = publishedTracks.map((t) => t.slug);
const totalLessons = publishedTracks.reduce((sum, t) => sum + t.lessons, 0);
const allNonEmpty = publishedTracks.every((t) => t.lessons > 0);
const hasDrafts = apiTracks.some((t) => !t.isPublished);

console.log({ slugs, totalLessons, allNonEmpty, hasDrafts });`,
    },
    {
      slug: "js-objects-destructuring-and-json",
      title: "Objects, Destructuring, Spread (...), Shallow vs. Deep Copy & JSON",
      orderIndex: 5,
      isPublished: true,
      contentMd: `# Objects, Destructuring, Safe Cloning & JSON

An **Object** maps named keys to values — the exact shape of every REST API payload and database row.

## Why Copying Objects Wrong Causes Mystery Test Bugs

\`\`\`mermaid Reference Assignment vs. Deep Copy (structuredClone)
flowchart LR
    subgraph Bad["const copy = baseOrder (Same Memory!)"]
        O1["baseOrder"] --> MEM1["{ items: [{ qty: 9 }] }"]
        C1["copy (mutated qty=9)"] --> MEM1
    end
    subgraph Good["const copy = structuredClone(baseOrder) (Isolated!)"]
        O2["baseOrder"] --> MEM2["{ items: [{ qty: 1 }] }"]
        C2["copy (mutated qty=9)"] --> MEM3["{ items: [{ qty: 9 }] }"]
    end
\`\`\`

## Cloning Comparison Table

| Technique | Top-Level Keys Isolated? | Nested Objects/Arrays Isolated? | Use Case |
| :--- | :---: | :---: | :--- |
| \`const b = a\` | No | No | Just an alias — never mutate! |
| \`const b = { ...a }\` | **Yes** | **No (Shallow!)** | Flat objects with primitive fields only |
| \`structuredClone(a)\` | **Yes** | **Yes (Deep!)** | **Nested JSON test fixtures** |

## Destructuring, Spread, \`Set\`, \`Map\` & JSON
- **Destructuring:** Unpack keys in 1 line: \`const { token, user: { role } } = loginResponse;\`.
- **\`JSON.stringify(obj)\` / \`JSON.parse(str)\`:** Serialize JS objects to JSON text for HTTP requests and parse responses back.
- **\`Set\`:** Stores strictly unique values — check duplicates in 1 line: \`new Set(ids).size === ids.length\`.
- **\`Map\`:** Fast O(1) key-value dictionary for lookup tables.`,
      codeSnippet: `// Hands-On Practice: Destructuring, Deep Cloning & Uniqueness Checks
const loginJson = '{"token":"jwt_abc123","user":{"id":"u1","role":"ADMIN"}}';
const parsed = JSON.parse(loginJson);
const { token, user: { role } } = parsed;

// Safely clone a nested payload before modifying it in a negative test
const validOrder = { userId: 'u1', items: [{ sku: 'QE-101', qty: 1 }] };
const invalidOrder = structuredClone(validOrder);
invalidOrder.items[0].qty = -5;

console.log('Original qty untouched:', validOrder.items[0].qty); // 1
console.log('Mutated negative qty:', invalidOrder.items[0].qty); // -5
console.log({ hasToken: Boolean(token), role });`,
    },
    {
      slug: "js-strings-regex-dates-and-errors",
      title: "Strings, Regex, UTC Dates & Error Handling (try / catch / finally)",
      orderIndex: 6,
      isPublished: true,
      contentMd: `# Strings, Regex, Dates & Error Handling

QA automation constantly cleans messy UI text, validates formats (emails, UUIDs, slugs), compares timestamps, and guarantees cleanup even when an assertion fails.

## Essential String & Regex Reference

| Goal | JavaScript Code | Result |
| :--- | :--- | :--- |
| Clean whitespace & case | \`"  Admin@Site.COM ".trim().toLowerCase()\` | \`"admin@site.com"\` |
| Parse price text | \`Number("$1,250.50".replace(/[^0-9.]/g, ""))\` | \`1250.5\` |
| Validate kebab-case slug | \`/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test("qa-track")\` | \`true\` |
| Validate UUID v4 | \`/^[0-9a-f-]{36}$/i.test(id)\` | \`true\` / \`false\` |

## Error Handling Flow (\`try / catch / finally\`)

\`\`\`mermaid try / catch / finally Execution Flow
flowchart TD
    TRY["try { Run Test Action / API Call }"] --> OK{"Succeeded?"}
    OK -->|Yes| FIN["finally { Guaranteed Teardown / Cleanup }"]
    OK -->|Throws Error| CATCH["catch (err) { Log Context / Rethrow }"]
    CATCH --> FIN
\`\`\`

> [!TIP]
> **Always use \`finally\` for cleanup!** Even if an assertion fails inside \`try\`, the \`finally\` block STILL runs — guaranteeing temporary test tracks or users are deleted from PostgreSQL.`,
      codeSnippet: `// Hands-On Practice: String Cleaning, Regex, UTC ISO Dates & try/catch/finally
const slugPattern = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
console.log('Valid slug?', slugPattern.test('playwright-e2e-automation')); // true
console.log('Bad slug?', slugPattern.test('Invalid Slug!'));               // false

// Always compare dates in UTC ISO-8601 to avoid laptop vs. CI timezone drift
const nowIso = new Date().toISOString();
console.log('UTC Timestamp:', nowIso);

function parseApiBody(rawText) {
  try {
    return JSON.parse(rawText);
  } catch (err) {
    throw new Error(\`Malformed JSON from server: \${err.message}\`);
  } finally {
    console.log('Parse step completed');
  }
}`,
      quiz: {
        title: "JavaScript Foundations Check",
        questions: [
          {
            question:
              "What is the result of `0 || 5` compared to `0 ?? 5` in JavaScript?",
            options: [
              "Both return 0",
              "Both return 5",
              "`0 || 5` returns 5, while `0 ?? 5` returns 0",
              "`0 || 5` returns 0, while `0 ?? 5` returns 5",
            ],
            correctIndex: 2,
            explanation:
              "`||` treats 0 as falsy and falls back to 5, whereas Nullish Coalescing (`??`) only falls back for null or undefined, preserving 0.",
          },
          {
            question:
              "You copy a nested test payload with `const copy = { ...order }`, then modify `copy.items[0].qty = 5`. What happens to `order.items[0].qty`?",
            options: [
              "It stays unchanged because spread makes a deep copy",
              "It also changes to 5 because spread only makes a shallow copy",
              "JavaScript throws a TypeError",
              "The array becomes empty",
            ],
            correctIndex: 1,
            explanation:
              "Object spread creates a shallow copy—nested objects/arrays keep the same memory reference. Use structuredClone(order) for a true deep copy.",
          },
        ],
      },
    },
    {
      slug: "js-execution-scope-closures",
      title: "Under the Hood: V8 Call Stack, Hoisting, TDZ, Closures & this",
      orderIndex: 7,
      isPublished: true,
      contentMd: `# Under the Hood: V8 Call Stack, Hoisting, TDZ & Closures

Understanding how V8 executes JavaScript helps you solve tricky framework bugs and stand out in Senior SDET technical interviews.

## How a Closure Retains Private State

\`\`\`mermaid Closure Lexical Scope Chain
flowchart LR
    OUT["Outer Function: createCounter() (Finishes & Pops from Stack)"] --> ENV["Retained Closure Memory: count = 0"]
    IN["Returned Inner Function: () => ++count"] -.->|"Still reads & updates"| ENV
\`\`\`

## Hoisting & Temporal Dead Zone (TDZ) Summary

| Declaration | Hoisted? | Accessing Before Declaration Line |
| :--- | :---: | :--- |
| \`function sayHi() {}\` | Yes (full body) | **Works normally** |
| \`var x = 5\` | Yes (as \`undefined\`) | Returns \`undefined\` (silent bug!) |
| \`let x = 5\` / \`const y = 5\` | Yes (uninitialized in **TDZ**) | Throws **\`ReferenceError\`** immediately |

## Understanding \`this\`, \`call\`, \`apply\` & \`bind\`
- **Regular functions:** \`this\` depends on *who called* the function (\`obj.fn()\` → \`this === obj\`).
- **Arrow functions:** Never create their own \`this\` — they inherit \`this\` from the enclosing class/scope (ideal inside Playwright Page Object callbacks!).
- **Explicit binding:** \`fn.call(ctx, a, b)\` (comma args), \`fn.apply(ctx, [a, b])\` (array args), \`fn.bind(ctx)\` (returns a new bound function).`,
      codeSnippet: `// Practical SDET Closure: isolated unique test email factory
function createEmailFactory(prefix) {
  let sequence = 0; // private state preserved inside closure
  return (domain = 'nextgenqe.dev') => {
    sequence += 1;
    return \`\${prefix}+\${Date.now()}-\${sequence}@\${domain}\`;
  };
}

const nextLearnerEmail = createEmailFactory('learner');
console.log(nextLearnerEmail()); // learner+173...-1@nextgenqe.dev
console.log(nextLearnerEmail()); // learner+173...-2@nextgenqe.dev`,
    },
    {
      slug: "js-classes-modules-and-nodejs",
      title: "ES6 Classes (POM Foundation), Modules (ESM vs. CJS) & Node.js Essentials",
      orderIndex: 8,
      isPublished: true,
      contentMd: `# ES6 Classes, Modules & Node.js Essentials for Automation

Playwright Page Object Models are built directly on **ES6 Classes** and **ES Modules**.

## Class Inheritance for Page Object Models

\`\`\`mermaid OOP Class Inheritance Used in Playwright POM
classDiagram
    class BasePage {
        +baseUrl
        +buildUrl(path)
    }
    class LoginPage {
        +signIn(email, password)
    }
    class RevisionPage {
        +filterByConcept(keyword)
    }
    BasePage <|-- LoginPage
    BasePage <|-- RevisionPage
\`\`\`

## ESM vs. CommonJS Modules

| Feature | Modern ESM (\`import / export\`) | Legacy CommonJS (\`require\`) |
| :--- | :--- | :--- |
| **Import** | \`import { test } from '@playwright/test';\` | \`const fs = require('fs');\` |
| **Export** | \`export class LoginPage {}\` | \`module.exports = { LoginPage };\` |
| **Used In** | TypeScript, Playwright, Next.js, modern Node | Older Node.js scripts |

## Essential Node.js Built-Ins for QA
- **\`process.env\`:** Reads environment config (\`BASE_URL\`, \`DATABASE_URL\`, \`CI\`) cleanly without committing secrets.
- **\`node:fs\` & \`node:path\`:** Reads external JSON/CSV test datasets and validates downloaded files across macOS/Linux/Windows cleanly.`,
      codeSnippet: `import path from 'node:path';

class BasePage {
  constructor(baseUrl) {
    this.baseUrl = baseUrl;
  }
  url(route) {
    return \`\${this.baseUrl}\${route}\`;
  }
}

class RevisionPage extends BasePage {
  searchUrl(keyword) {
    return this.url(\`/revision?q=\${encodeURIComponent(keyword)}\`);
  }
}

const rev = new RevisionPage(process.env.BASE_URL ?? 'http://localhost:3000');
console.log('Target URL:', rev.searchUrl('Playwright'));
console.log('Fixture path:', path.join(process.cwd(), 'fixtures', 'users.json'));`,
    },
    {
      slug: "async-await-and-event-loop",
      title: "Asynchronous JS: Event Loop (Micro vs. Macro), Promises & async/await",
      orderIndex: 9,
      isPublished: true,
      contentMd: `# Asynchronous JavaScript: Event Loop, Promises & async/await

Every Playwright action, HTTP request, and PostgreSQL query is **asynchronous** and returns a **\`Promise\`**. Mastering this lesson eliminates 90% of flaky tests!

## Visual Guide: The JavaScript Event Loop

\`\`\`mermaid JavaScript Event Loop Priority Order
flowchart LR
    CS["1. Call Stack (Synchronous Code Runs First)"] --> MQ["2. Microtask Queue (ALL Promises & await continuations drain next!)"]
    MQ --> MAC["3. Macrotask Queue (setTimeout, setInterval, I/O timers run last)"]
    MAC -.->|"After each macrotask, re-check"| MQ
\`\`\`

## Promise States & Combinators

| Combinator | Behavior | Best SDET Use Case |
| :--- | :--- | :--- |
| **\`Promise.all([p1, p2])\`** | Runs in parallel; fails fast on first error | Race-free Playwright events: \`Promise.all([page.waitForEvent('download'), btn.click()])\` |
| **\`Promise.allSettled([...])\`** | Waits for **all** promises regardless of errors | Parallel test-data cleanup teardown so 1 failure never skips remaining deletes |
| **\`Promise.race([...])\`** | Resolves/rejects with whichever finishes first | Custom timeout guard around slow external calls |

> [!WARNING]
> **Classic Async Bug:** Never write \`items.forEach(async (item) => await deleteItem(item))\`! \`forEach\` does NOT wait for Promises. Always use \`for (const item of items)\` (sequential) or \`await Promise.all(items.map(...))\` (parallel).`,
      codeSnippet: `// Step-by-step Event Loop proof + Promise.allSettled cleanup helper
console.log('A: Synchronous');
setTimeout(() => console.log('D: Macrotask (setTimeout)'), 0);
Promise.resolve().then(() => console.log('C: Microtask (Promise)'));
console.log('B: Synchronous');
// Exact order printed: A -> B -> C -> D

async function cleanupIds(deleteFn, ids) {
  const results = await Promise.allSettled(ids.map((id) => deleteFn(id)));
  const failed = results.filter((r) => r.status === 'rejected').length;
  console.log(\`Cleaned \${ids.length - failed}/\${ids.length} test records\`);
}`,
    },
    {
      slug: "ts-getting-started-and-core-types",
      title: "TypeScript from Scratch: Why TS, tsconfig, Annotations, Inference & unknown",
      orderIndex: 10,
      isPublished: true,
      contentMd: `# TypeScript from Scratch for QA & SDETs

Now that you understand JavaScript, **TypeScript** is simply **JavaScript + Static Types**. It checks your code *while you type* and compiles cleanly down to plain JavaScript.

\`\`\`mermaid How TypeScript Catches Bugs Before Tests Ever Run
flowchart LR
    TS["Your TypeScript Spec (.ts)"] --> TSC["TypeScript Compiler (tsc --noEmit, strict: true)"]
    TSC -->|"Type mismatch / Null bug"| IDE["Instant Red Squiggle in IDE (Fixed in 2 seconds!)"]
    TSC -->|"0 Errors"| RUN["Runs Cleanly in Node.js / Playwright"]
\`\`\`

## Core TypeScript Building Blocks (Side-by-Side)

| Concept | TypeScript Syntax | Why It Helps QA |
| :--- | :--- | :--- |
| **Type Annotation** | \`const timeoutMs: number = 5000;\` | Documents & enforces expected type |
| **Type Inference** | \`const timeoutMs = 5000;\` *(inferred as \`number\`)* | Zero extra boilerplate when value is obvious |
| **Typed Array & Tuple** | \`string[]\` vs. \`[number, string]\` | Prevents pushing wrong types into test datasets |
| **\`any\` vs. \`unknown\`** | Avoid \`any\`; use \`const body: unknown = await res.json()\` | \`unknown\` forces validation before reading untrusted JSON |
| **\`void\` vs. \`never\`** | \`async click(): Promise<void>\` vs. \`fail(): never\` | Clear return contracts on POM methods & helpers |

> [!TIP]
> Always set **\`"strict": true\`** inside \`tsconfig.json\`. It turns on \`strictNullChecks\`, catching \`Cannot read properties of undefined\` bugs before you even launch a browser!`,
      codeSnippet: `// TypeScript from Scratch: annotations, inference, optional params & return types
const defaultRetries = 2; // inferred as number
const browsers: string[] = ['chromium', 'firefox', 'webkit'];
const createdResponse: [number, string] = [201, 'Created'];

function buildSearchUrl(baseUrl: string, query: string, limit?: number): string {
  const params = new URLSearchParams({ q: query });
  if (limit !== undefined) params.set('limit', String(limit));
  return \`\${baseUrl}/api/search?\${params.toString()}\`;
}

function abortTest(reason: string): never {
  throw new Error(\`Aborted: \${reason}\`);
}

console.log(buildSearchUrl('http://localhost:3000', 'Playwright', 5));`,
    },
    {
      slug: "typescript-core-and-narrowing",
      title: "Interfaces vs. Types, Unions, Access Modifiers, Narrowing & Zod",
      orderIndex: 11,
      isPublished: true,
      contentMd: `# Interfaces, Unions, Narrowing & Runtime Validation (Zod)

TypeScript checks types at **compile time** — and pairing it with **Zod** validates real external API JSON at **runtime**!

\`\`\`mermaid Compile-Time TypeScript + Runtime Zod Safety Flow
flowchart LR
    API["External HTTP Response (untrusted unknown JSON)"] --> ZOD["Zod Schema (.safeParse)"]
    ZOD -->|"Invalid Shape"| ERR["Fail Test Immediately with Exact Field Error"]
    ZOD -->|"Valid"| SAFE["100% Typed LoginResponse Object (Full Autocomplete)"]
\`\`\`

## \`interface\` vs. \`type\` & Class Access Modifiers

| Feature | Usage & Rule |
| :--- | :--- |
| **Union & Literal Types** | \`type Role = 'ADMIN' | 'LEARNER'\` — catches typos like \`'ADMN'\` instantly |
| **\`interface\` vs. \`type\`** | Use \`interface\` for extendable object/class contracts; \`type\` for unions, tuples, and utilities |
| **\`readonly\` & \`?\`** | \`readonly submitBtn: Locator;\` prevents overwriting locators; \`?\` marks optional fields |
| **\`public\` / \`private\` / \`protected\`** | \`private readonly page: Page;\` hides raw Playwright internals inside Page Objects |`,
      codeSnippet: `import { z } from 'zod';

type UserRole = 'ADMIN' | 'LEARNER';

interface SafeUser {
  readonly id: string;
  email: string;
  role: UserRole;
  lastLoginAt?: string;
}

// Runtime contract validation + automatic TypeScript type inference with Zod!
const LoginResponseSchema = z.object({
  token: z.string().min(10),
  user: z.object({
    id: z.string().uuid(),
    email: z.string().email(),
    role: z.enum(['ADMIN', 'LEARNER']),
  }),
});

export type LoginResponse = z.infer<typeof LoginResponseSchema>;`,
    },
    {
      slug: "typescript-generics-and-utility-types",
      title: "Generics (<T>), Utility Types, as const & Senior SDET Coding Patterns",
      orderIndex: 12,
      isPublished: true,
      contentMd: `# Generics (<T>), Utility Types & Senior SDET Patterns

Generics let you write **one** reusable helper (API client, retry wrapper, polling helper) that stays 100% strongly typed for **every** data shape in your test framework!

\`\`\`mermaid How a Generic Function <T> Preserves Types End-to-End
flowchart LR
    CALL["fetchJson<TracksResponse>('/api/tracks')"] --> GEN["Generic Helper: async function fetchJson<T>(url): Promise<T>"]
    GEN --> RES["Caller receives strongly-typed TracksResponse (autocomplete works!)"]
\`\`\`

## Essential TypeScript Utility Types Cheat Sheet

| Utility Type | What It Produces | Real SDET Use Case |
| :--- | :--- | :--- |
| **\`Partial<T>\`** | All keys optional | Test-data factories: \`buildTrack(overrides: Partial<TrackInput>)\` |
| **\`Required<T>\`** | All keys mandatory | Strict validated config objects |
| **\`Pick<T, K>\`** | Keeps only selected keys | \`Pick<User, 'email' | 'password'>\` for login payloads |
| **\`Omit<T, K>\`** | Removes selected keys | \`Omit<Track, 'id' | 'createdAt'>\` for \`POST\` requests |
| **\`Record<K, V>\`** | Exhaustive key-value map | \`Record<'local' | 'qa' | 'stage', string>\` for base URLs |
| **\`Awaited<ReturnType<F>>\`** | Unwraps async function's result type | Deriving response types without duplicating interfaces |`,
      codeSnippet: `// Senior SDET Pattern: Generic Retry with Exponential Backoff + as const roles
export async function retryWithBackoff<T>(
  operation: () => Promise<T>,
  maxAttempts = 3,
  baseDelayMs = 200
): Promise<T> {
  let lastError: unknown;
  for (let attempt = 1; attempt <= maxAttempts; attempt += 1) {
    try {
      return await operation();
    } catch (err) {
      lastError = err;
      if (attempt < maxAttempts) {
        await new Promise((r) => setTimeout(r, baseDelayMs * 2 ** (attempt - 1)));
      }
    }
  }
  throw lastError;
}

export const ROLES = { Admin: 'ADMIN', Learner: 'LEARNER' } as const;
export type AppRole = (typeof ROLES)[keyof typeof ROLES];`,
      quiz: {
        title: "Async JS & TypeScript Mastery Check",
        questions: [
          {
            question:
              "What logs first when executing: `setTimeout(() => console.log('A'), 0); Promise.resolve().then(() => console.log('B')); console.log('C');`?",
            options: ["A, B, C", "C, B, A", "C, A, B", "B, C, A"],
            correctIndex: 1,
            explanation:
              "Synchronous code ('C') runs first, then all Microtasks ('B' from Promise.then), and finally Macrotasks ('A' from setTimeout).",
          },
          {
            question:
              "Which TypeScript utility type is ideal for accepting optional field overrides in a test-data factory like `buildUser(overrides)`?",
            options: [
              "Readonly<User>",
              "Partial<User>",
              "Required<User>",
              "Record<User, string>",
            ],
            correctIndex: 1,
            explanation:
              "Partial<User> makes every property of User optional so callers can override only the specific fields relevant to their test.",
          },
          {
            question:
              "Why do TypeScript teams pair static types with runtime validation like Zod for API responses?",
            options: [
              "TypeScript compiles directly into SQL",
              "TypeScript types are erased at runtime, so Zod guarantees external API payloads actually match the contract when executed",
              "Zod replaces Node.js completely",
              "TypeScript does not support async functions without Zod",
            ],
            correctIndex: 1,
            explanation:
              "TypeScript checks types at compile time and erases them at runtime; Zod validates real incoming JSON payloads during execution.",
          },
        ],
      },
    },
    {
      slug: "js-collections-prototypes-and-promises",
      title: "JS Core Collections (Map, Set), Prototypes, bind/call/apply & Promise Combinators",
      orderIndex: 13,
      isPublished: true,
      contentMd: `# JavaScript Collections (\`Map\` / \`Set\`), Prototypes & Promise Combinators

Following the official **MDN JavaScript Reference**, four core language features separate beginner scripters from senior SDET engineers: **\`Map\` & \`Set\`**, **Prototypal Inheritance**, explicit \`this\` binding, and **Promise Combinators**!

## 1. \`Map\` & \`Set\` vs. Plain Objects & Arrays

> [!IMPORTANT]
> **Real Bug Prevention (Prototype Safety!):** Plain JS objects inherit keys like \`constructor\`, \`toString\`, and \`__proto__\` from \`Object.prototype\`. Looking up dynamic user words in a plain object (\`synonyms[word]\`) can accidentally return \`Function Object\` and crash! Always use **\`new Map()\`** for dynamic key-value lookup tables and **\`new Set()\`** for instant \`O(1)\` deduplication!

| Structure | Key Strength | Typical QA / SDET Use Case |
| :--- | :--- | :--- |
| **\`Map<K, V>\`** | Safe from \`Object.prototype\` collisions, preserves insertion order, fast \`.get()\`/\`.has()\`, \`O(1)\` \`.size\` | Caching token-to-user mappings, synonym dictionaries, response status histograms |
| **\`Set<T>\`** | Stores strictly **unique** values with \`O(1)\` \`.has()\` | Asserting an API returned zero duplicate IDs: \`new Set(ids).size === ids.length\` |
| **\`WeakMap\`** | Garbage-collects entries automatically when object keys disappear | Attaching temporary metadata to DOM/page objects without memory leaks |

## 2. Prototypes & Explicit \`this\` Binding (\`call\`, \`apply\`, \`bind\`)
- Every JavaScript object links to a **prototype** (\`Object.getPrototypeOf(obj)\`) — ES6 \`class\` syntax is clean syntactic sugar over this **prototype chain**.
- **\`fn.call(ctx, a, b)\`** invokes immediately with explicit \`this\`; **\`fn.apply(ctx, [a, b])\`** takes an args array; **\`fn.bind(ctx)\`** returns a permanently bound function (essential when passing methods as callbacks).

## 3. Promise Combinators for Concurrent API & Test Automation

\`\`\`mermaid
flowchart LR
  Tasks["3 Concurrent API Calls"] --> All["Promise.all()<br/>Resolves when ALL succeed<br/>Rejects fast if ANY fails"]
  Tasks --> Settled["Promise.allSettled()<br/>Waits for ALL to finish<br/>Returns status: fulfilled | rejected"]
  Tasks --> Race["Promise.race()<br/>First settled wins<br/>(Great for custom timeouts!)"]
  Tasks --> Any["Promise.any()<br/>First FULFILLED wins<br/>(Fallback mirror check)"]
\`\`\``,
      codeSnippet: `// 1. Set for O(1) duplicate detection in API pagination validation
const apiTrackIds = ['id-1', 'id-2', 'id-3', 'id-2'];
const uniqueIds = new Set(apiTrackIds);
console.log('Has duplicates?', uniqueIds.size !== apiTrackIds.length); // true

// 2. Map for prototype-safe lookup tables (immune to 'constructor' / 'toString' keys!)
const roleLimits = new Map([
  ['ADMIN', 100],
  ['LEARNER', 25],
]);
console.log(roleLimits.get('constructor')); // undefined (safe!)
console.log(roleLimits.get('ADMIN'));       // 100

// 3. Promise.allSettled() — audit multiple health endpoints without aborting on first failure
async function checkEndpoints(urls) {
  const results = await Promise.allSettled(urls.map((u) => fetch(u)));
  return results.map((r, i) => ({
    url: urls[i],
    ok: r.status === 'fulfilled' && r.value.ok,
  }));
}`,
    },
    {
      slug: "ts-discriminated-unions-satisfies-and-dts",
      title: "TypeScript Handbook Mastery: Discriminated Unions, Exhaustive never, satisfies & .d.ts",
      orderIndex: 14,
      isPublished: true,
      contentMd: `# TypeScript Handbook Mastery: Discriminated Unions, \`satisfies\` & \`.d.ts\`

Straight from the official **TypeScript Handbook**, these four patterns eliminate entire categories of runtime bugs in large test frameworks and full-stack apps.

## 1. Discriminated Unions + Exhaustiveness Checking (\`never\`)

Give every variant in a union a shared literal **discriminant** field (like \`status\`). Inside a \`switch\`, TypeScript automatically narrows every property, and assigning the \`default\` branch to **\`never\`** creates a **compile-time alarm** whenever someone adds a new variant later!

\`\`\`mermaid
flowchart TD
  Res["ApiResult (Discriminated Union)"] --> SW{"switch (result.status)"}
  SW -->|"status === 'ok'"| OK["Narrows to { data: T }"]
  SW -->|"status === 'http_error'"| ERR["Narrows to { code: number; message: string }"]
  SW -->|"status === 'network_timeout'"| TO["Narrows to { elapsedMs: number }"]
  SW -->|"default: const _: never = result"| EXH["Compile Error if a 4th variant is added unhandled!"]
\`\`\`

## 2. The \`satisfies\` Operator (Type-Check Without Losing Literal Precision!)

| Declaration Style | Checks Contract? | Keeps Exact Literal Inference? |
| :--- | :--- | :--- |
| \`const routes: Record<string, string> = { ... }\` | Yes | **No** — widens keys to \`string\`, losing autocomplete! |
| \`const routes = { ... } as const\` | **No** — typos in shape aren't caught | Yes |
| **\`const routes = { ... } satisfies Record<RouteKey, \\\`/\${string}\\\`>\`** | **Yes!** | **Yes!** Best of both worlds! |

## 3. Declaration Files (\`.d.ts\`) & Strict \`tsconfig.json\` Flags
- **\`.d.ts\` Ambient Files:** Declare types for global variables (e.g., \`declare global { namespace NodeJS { interface ProcessEnv { DATABASE_URL: string } } }\`) or untyped JavaScript libraries without changing runtime JS.
- **High-Value \`tsconfig.json\` Strict Flags for SDETs:**
  - \`"strict": true\` (turns on \`strictNullChecks\`, \`noImplicitAny\`, \`strictFunctionTypes\`).
  - \`"noUncheckedIndexedAccess": true\` (forces you to check \`rows[0]\` could be \`undefined\` before reading \`rows[0].id\`!).`,
      codeSnippet: `// 1. Discriminated Union with Exhaustive 'never' Check
type ApiOutcome<T> =
  | { status: 'ok'; data: T }
  | { status: 'http_error'; httpStatus: number; error: string }
  | { status: 'timeout'; elapsedMs: number };

function summarizeOutcome<T>(outcome: ApiOutcome<T>): string {
  switch (outcome.status) {
    case 'ok':
      return 'Passed with typed payload';
    case 'http_error':
      return \`Failed with HTTP \${outcome.httpStatus}: \${outcome.error}\`;
    case 'timeout':
      return \`Timed out after \${outcome.elapsedMs}ms\`;
    default: {
      const exhaustiveCheck: never = outcome;
      return exhaustiveCheck;
    }
  }
}

// 2. 'satisfies' validates every route starts with '/' WHILE preserving exact literal keys!
const APP_ROUTES = {
  home: '/',
  revision: '/revision',
  aiLab: '/ai-lab',
  admin: '/admin',
} satisfies Record<string, \`/\${string}\`>;

// Autocompletes exact key 'APP_ROUTES.aiLab' typed as '/ai-lab'
const target: '/ai-lab' = APP_ROUTES.aiLab;`,
    },
    {
      slug: "ts-oop-pillars-classes-abstract-and-pom",
      title: "Object-Oriented Programming (OOP) in TypeScript: 4 Pillars, Abstract Classes, Interfaces & POM",
      orderIndex: 15,
      isPublished: true,
      contentMd: `# Object-Oriented Programming (OOP) in TypeScript for QE / SDET

Modern Playwright, API client, and Page Object Model (POM) frameworks are built directly on **TypeScript OOP**. Mastering all **4 OOP Pillars** plus TypeScript's compile-time class features lets you design clean, reusable automation frameworks and crush SDET technical interviews!

## Visual UML Class Diagram: TypeScript OOP in a Playwright POM Framework

\`\`\`mermaid
classDiagram
  class IAuditable {
    <<interface>>
    +verifyLoaded() Promise~void~
  }
  class BasePage {
    <<abstract>>
    #page: Page
    +readonly path: string
    +open() Promise~void~
    +verifyLoaded()* Promise~void~
  }
  class LoginPage {
    -emailInput: Locator
    -passwordInput: Locator
    +login(email, password) Promise~void~
    +verifyLoaded() Promise~void~
  }
  class AdminCmsPage {
    -createTrackBtn: Locator
    +createTrack(title) Promise~void~
    +verifyLoaded() Promise~void~
  }
  IAuditable <|.. BasePage : implements
  BasePage <|-- LoginPage : extends
  BasePage <|-- AdminCmsPage : extends
\`\`\`

## The 4 Pillars of OOP — Explained with Real QE Examples

| OOP Pillar | Plain-English Meaning | TypeScript Feature | Real QE / Playwright Application |
| :--- | :--- | :--- | :--- |
| **1. Encapsulation** | Bundle state + behavior together and hide internal implementation details | \`private\`, \`protected\`, \`readonly\`, \`#privateField\`, \`get\`/\`set\` | Keep raw \`emailInput\` / \`passwordInput\` locators \`private\` inside \`LoginPage\` and expose clean \`login()\` methods to tests |
| **2. Abstraction** | Expose *what* a class can do while hiding *how* it works behind a contract | \`abstract class\`, \`interface\`, \`implements\` | \`abstract class BasePage\` defines \`open()\` once and forces every subclass to implement \`abstract verifyLoaded()\` |
| **3. Inheritance** | Reuse shared behavior in a child class from a parent class | \`extends\`, \`super()\` | \`LoginPage extends BasePage\` inherits \`this.page\`, \`open()\`, and shared header helpers without duplicating code |
| **4. Polymorphism** | Treat different subclasses uniformly through one shared parent type or interface | Method overriding + Interface typing | One helper \`async function auditPage(p: BasePage)\` calls \`await p.open(); await p.verifyLoaded();\` on \`LoginPage\`, \`RevisionPage\`, or \`AdminCmsPage\` seamlessly! |

## Access Modifiers in TypeScript

| Modifier | Inside Same Class | Inside Subclass (\`extends\`) | Outside Class (Test Spec) |
| :--- | :--- | :--- | :--- |
| **\`public\`** *(default)* | Yes | Yes | Yes |
| **\`protected\`** | Yes | **Yes** | No |
| **\`private\`** | Yes | No | No |
| **\`readonly\`** | Set once in constructor | Read-only | Read-only |

## \`abstract class\` vs. \`interface\` — And Composition Over Inheritance

- **Use \`interface\` (\`implements\`):** When defining a **pure capability contract** with zero runtime JavaScript output (e.g., \`interface Searchable { search(q: string): Promise<void> }\`). A class can implement **multiple interfaces** (\`implements Searchable, Auditable\`).
- **Use \`abstract class\` (\`extends\`):** When sharing **real reusable method code + protected fields** across a family of related classes (e.g., \`BasePage\` with shared \`open()\`), while forcing subclasses to fill in \`abstract\` methods. A class can extend only **one** parent class.
- **Prefer Composition Over Deep Inheritance:** Never create 5 levels of inheritance (\`Base → AuthBase → AdminBase → TrackBase → EditTrackPage\`)! Instead, compose reusable UI components as properties (\`this.header = new HeaderComponent(page)\`, \`this.modal = new ConfirmModal(page)\`)!`,
      codeSnippet: `// Complete TypeScript OOP Example: Interface + Abstract BasePage + Encapsulation + Polymorphism
import type { Locator, Page } from '@playwright/test';

interface NavigablePage {
  readonly path: string;
  open(): Promise<void>;
  verifyLoaded(): Promise<void>;
}

// 1. Abstraction + Encapsulation + Parameter Properties (protected readonly page)
abstract class BasePage implements NavigablePage {
  // Static utility shared across all page objects without creating an instance
  static readonly DEFAULT_TIMEOUT_MS = 10_000;

  constructor(
    protected readonly page: Page,
    public readonly path: string
  ) {}

  async open(): Promise<void> {
    await this.page.goto(this.path);
  }

  // Every concrete page MUST implement its own readiness check
  abstract verifyLoaded(): Promise<void>;
}

// 2. Inheritance (extends) + Encapsulation (private locators)
class LoginPage extends BasePage {
  private readonly emailInput: Locator;
  private readonly submitBtn: Locator;

  constructor(page: Page) {
    super(page, '/login'); // Calls BasePage constructor
    this.emailInput = page.getByLabel('Email');
    this.submitBtn = page.getByRole('button', { name: /sign in/i });
  }

  // Polymorphic override of abstract method
  async verifyLoaded(): Promise<void> {
    await this.emailInput.waitFor({ state: 'visible' });
  }

  async fillEmailAndSubmit(email: string): Promise<void> {
    await this.emailInput.fill(email);
    await this.submitBtn.click();
  }
}

// 3. Polymorphism: works for ANY subclass of BasePage!
async function smokeCheckPage(targetPage: BasePage): Promise<void> {
  await targetPage.open();
  await targetPage.verifyLoaded();
}`,
      quiz: {
        title: "TypeScript OOP & Design Patterns Check",
        questions: [
          {
            question:
              "Which TypeScript access modifier allows a property (like `page`) to be accessed inside `BasePage` AND its subclasses (`LoginPage extends BasePage`), while hiding it from external test specs?",
            options: ["public", "private", "protected", "static"],
            correctIndex: 2,
            explanation:
              "`protected` exposes members to the declaring class and any child class that extends it, while keeping them encapsulated from outside callers.",
          },
          {
            question:
              "What is the key difference between a TypeScript `abstract class` and an `interface`?",
            options: [
              "Interfaces can hold runtime method implementations while abstract classes cannot",
              "An abstract class can provide shared runtime method implementations and protected state (single inheritance), whereas an interface is a compile-time contract (a class can implement multiple interfaces)",
              "Abstract classes can be instantiated directly with `new BasePage()`",
              "Interfaces cannot be used with Playwright",
            ],
            correctIndex: 1,
            explanation:
              "Abstract classes cannot be instantiated directly (`new`) and combine shared runtime code with abstract methods; interfaces define pure compile-time contracts and support multiple implementation.",
          },
          {
            question:
              "Why do Senior SDETs prefer Composition (e.g., `this.header = new HeaderComponent(page)`) over deep 5-level Inheritance chains in POM frameworks?",
            options: [
              "TypeScript does not support the `extends` keyword",
              "Composition avoids fragile tight coupling between unrelated pages and lets shared UI widgets (headers, modals, tables) be reused flexibly anywhere",
              "Composition disables TypeScript strict mode",
              "Inheritance cannot use async methods",
            ],
            correctIndex: 1,
            explanation:
              "Deep inheritance hierarchies become rigid and hard to refactor; composing focused UI component objects keeps Page Objects modular and maintainable.",
          },
        ],
      },
    },
    ...track02PythonLessons,
  ],
};
