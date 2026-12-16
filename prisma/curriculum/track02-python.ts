import type { SeedTrack } from "./types";

export const track02Python: SeedTrack = {
  slug: "python-for-ai-evaluation",
  title: "Programming Language: Python for AI Evaluation",
  description:
    "AI Evaluation & Agentic Quality Step 2: Master Python from scratch for DeepEval & Pytest—fundamentals, collections & comprehensions, yield generators & decorators, OOP & ABC, type hints & Pydantic, asyncio, pathlib/dotenv/uv, Pytest, httpx & structured logging.",
  orderIndex: 13,
  isPublished: true,
  lessons: [
  {
    slug: "python-fundamentals-collections-and-comprehensions",
    title: "Python Fundamentals, Data Structures & Comprehensions for QE",
    orderIndex: 1,
    isPublished: true,
    contentMd: `### Why Python Is Essential for Modern SDETs & AI-QE Engineers
While **TypeScript** powers Playwright (Web), Mobilewright (Mobile), and Promptfoo CLI, **Python is the primary language of AI Evaluation** (tools like **DeepEval** are Python-native and Pytest-style!). Knowing both TypeScript and Python lets you automate browsers, APIs, AND LLM evaluations effortlessly.

\`\`\`mermaid
flowchart LR
  Step2["Step 2 · Pick a Programming Language"] --> TS["TypeScript / JavaScript<br/>Playwright · Mobilewright · Promptfoo"]
  Step2 --> PY["Python (Pytest-Style)<br/>DeepEval AI Evals · Red Teaming · API Suites"]
\`\`\`

---

### 1. Python Fundamentals
- **Dynamic Typing & Primitives:** \`int\`, \`float\`, \`str\`, \`bool\`, \`None\` (Python's \`null\`). Use \`is None\` / \`is not None\` (never \`== None\`).
- **Mutable vs. Immutable Types:**
  - *Immutable:* \`int\`, \`float\`, \`str\`, \`bool\`, \`tuple\`.
  - *Mutable:* \`list\`, \`dict\`, \`set\` (mutating inside a helper changes the caller's object!).
- **Truthy / Falsy Values:** Empty collections (\`[]\`, \`{}\`, \`set()\`), \`""\`, \`0\`, and \`None\` evaluate to \`False\` in \`if\` conditions.
- **Control Flow & Built-In Iterators:**
  - \`if / elif / else\`, \`for\`, \`while\`, \`break\`, \`continue\`.
  - **\`range(start, stop)\`**, **\`enumerate(items, start=1)\`** (index + item cleanly), and **\`zip(expected, actual)\`** (compare two API/UI columns side-by-side!).
- **Strings & Regex:** \`f"Track {idx}: {title}"\` f-strings, slicing (\`text[:20]\`), \`.split()\`, \`.strip()\`, \`.join()\`, \`.replace()\`, and \`import re\` (\`re.search\`, \`re.findall\`) for dynamic assertions.
- **Error Handling:** \`try / except SpecificError as err / else / finally\` — raise custom exceptions (\`class ApiContractError(Exception): pass\`) for crystal-clear Pytest failure reports!

---

### 2. Core Data Structures, Comprehensions, Unpacking & Copy
| Collection | Syntax | Best QE / AI-Eval Use Case |
| :--- | :--- | :--- |
| **\`list\`** | \`["Playwright", "Mobilewright"]\` | Ordered UI rows, test cases, DeepEval metrics list |
| **\`tuple\`** | \`(200, "OK")\` | Fixed immutable pairs, parametrized test inputs |
| **\`dict\`** | \`{"role": "ADMIN", "status": 200}\` | JSON API payloads, config maps, Golden dataset items |
| **\`set\`** | \`{"ui", "api", "a11y"}\` | Fast deduplication & set difference (\`expected - actual\`) |

- **Comprehensions (1-Line Filtering & Mapping):**
  - List: \`titles = [row["title"].strip() for row in rows if row["published"]]\`
  - Dict: \`by_id = {item["id"]: item for item in items}\`
  - Set: \`unique_tags = {t.lower() for t in raw_tags}\`
- **Unpacking, \`*args\`, \`**kwargs\`:** \`first, *rest = items\` and forwarding flexible parameters in custom retry or API wrappers.
- **Shallow vs. Deep Copy:** Always use **\`copy.deepcopy(base_payload)\`** when mutating nested JSON test templates — \`copy.copy()\` only clones the outer dict and still mutates nested lists/dicts!`,
    codeSnippet: `# Python Fundamentals, Comprehensions & Deep Copy for QA
import copy
import re

base_user = {"email": "learner@nextgenqe.dev", "roles": ["LEARNER"]}
admin_case = copy.deepcopy(base_user)
admin_case["roles"].append("ADMIN") # Safe: base_user['roles'] stays untouched!

# Compare expected vs actual UI rows using zip() + enumerate()
expected_steps = ["ISTQB Concepts", "TypeScript & Python", "Playwright"]
actual_steps = ["ISTQB Concepts", "TypeScript & Python", "Playwright"]
for idx, (exp, act) in enumerate(zip(expected_steps, actual_steps), start=1):
    assert exp == act, f"Mismatch at Step {idx}: expected {exp!r}, got {act!r}"

# List & Set comprehensions + regex extraction
logs = ["PASS: auth 120ms", "FAIL: checkout 500", "PASS: search 95ms"]
failures = [line for line in logs if re.search(r"^FAIL:", line)]
print(f"Detected {len(failures)} failure(s): {failures}")`,
  },
  {
    slug: "python-functions-generators-decorators-and-context",
    title: "Python Functions, Generators (yield), Decorators & Context Managers",
    orderIndex: 2,
    isPublished: true,
    contentMd: `### 3. Functions, Generators (\`yield\`), Decorators & Context Managers
These four Python features power almost everything inside **Pytest** and **DeepEval**!

\`\`\`mermaid
flowchart LR
  Setup["1. Setup Code (before yield)<br/>Create test user / launch context"] --> Yield["2. yield resource<br/>Test runs with resource"]
  Yield --> Teardown["3. Teardown Code (after yield)<br/>Guaranteed cleanup even if test fails!"]
\`\`\`

#### A. Functions & \`lambda\`
- **Positional vs. Keyword Arguments:** Calling \`create_track(slug="ai-eval", published=True)\` makes test calls self-documenting.
- **Default Parameters:** Never use mutable defaults like \`def add_tag(tags=[])\` (classic Python trap — use \`tags: list[str] | None = None\`!).
- **\`lambda\` Functions:** Compact one-line callbacks for sorting (\`key=lambda row: row["orderIndex"]\`).

#### B. Generators & \`yield\` (How Pytest Fixtures Work)
- Unlike \`return\` (which exits a function forever), **\`yield\`** pauses execution, hands a resource to the test, and **resumes right after \`yield\` once the test finishes** — making setup + guaranteed teardown effortless!

#### C. Decorators (\`@decorator\`)
- A decorator wraps a function to add reusable behavior without changing its body:
  - **Built-in & Pytest:** \`@pytest.mark.parametrize\`, \`@pytest.fixture\`, \`@property\`, \`@classmethod\`, \`@staticmethod\`.
  - **Custom Retry Decorator:** Wrap flaky network calls with \`@retry(times=3)\` cleanly.

#### D. Context Managers (\`with\` Statement)
- Objects implementing \`__enter__\` and \`__exit__\` automatically close files, HTTP clients (\`with httpx.Client() as client:\`), or Playwright browser contexts even when an assertion throws an exception!`,
    codeSnippet: `# Custom @retry decorator + Context Manager + yield generator pattern
from functools import wraps
import time

def retry_on_error(attempts: int = 3, delay_sec: float = 0.2):
    def decorator(fn):
        @wraps(fn)
        def wrapper(*args, **kwargs):
            last_err = None
            for attempt in range(1, attempts + 1):
                try:
                    return fn(*args, **kwargs)
                except AssertionError as err:
                    last_err = err
                    if attempt < attempts:
                        time.sleep(delay_sec)
            raise last_err
        return wrapper
    return decorator

@retry_on_error(attempts=2)
def check_api_health(status_code: int) -> str:
    assert status_code == 200, f"Expected 200, got {status_code}"
    return "healthy"

# Context manager safely reads & closes JSON artifacts
import json
from pathlib import Path

def load_json_fixture(file_path: Path) -> dict:
    with file_path.open("r", encoding="utf-8") as f:
        return json.load(f)`,
  },
  {
    slug: "python-oop-type-hints-and-pydantic",
    title: "Python OOP, Type Hints, Dataclasses & Pydantic Validation",
    orderIndex: 3,
    isPublished: true,
    contentMd: `### 4. OOP & Framework Architecture in Python
| Concept | Syntax | SDET / Automation Role |
| :--- | :--- | :--- |
| **Class & \`__init__\`** | \`class LoginPage:\` / \`def __init__(self, page):\` | Encapsulate page locators and user flows (POM) |
| **Inheritance & \`super()\`** | \`class AdminPage(BasePage): super().__init__(page)\` | Reuse shared navigation/auth helpers |
| **Composition** | \`self.header = HeaderComponent(page)\` | Prefer composing UI widgets over deep inheritance |
| **Encapsulation & \`@property\`** | \`self._page\`, \`__secret\`, \`@property def submit_btn(self):\` | Hide internals; expose clean read-only locators |
| **Abstract Base Class (\`abc\`)** | \`class BaseMetric(ABC): @abstractmethod def measure(self):\` | Enforce contracts across custom DeepEval metrics & clients |
| **Dunder Methods** | \`__str__\`, \`__repr__\`, \`__eq__\` | Readable failure logs & clean model comparisons |

---

### 5. Type Hints & Data Validation (Python's TypeScript Equivalent!)
Modern Python (3.10+) supports rich static type annotations checked by \`mypy\` or \`pyright\`:
- **Annotations:** \`def fetch_tracks(limit: int = 10, query: str | None = None) -> list[dict[str, Any]]:\`
- **\`@dataclass\` / \`TypedDict\` / \`Enum\`:**
  - \`@dataclass(frozen=True)\` for clean immutable test user models.
  - \`Enum\` for roles (\`Role.ADMIN\`, \`Role.LEARNER\`) and environments.
- **Pydantic (\`BaseModel\`):** Python's equivalent of **Zod**! Validates real API JSON responses at runtime, parses types automatically, and throws detailed field-by-field errors if an API contract breaks.`,
    codeSnippet: `# Python OOP (ABC + @property) & Pydantic Contract Validation
from abc import ABC, abstractmethod
from enum import Enum
from pydantic import BaseModel, EmailStr, Field

class UserRole(str, Enum):
    ADMIN = "ADMIN"
    LEARNER = "LEARNER"

class UserResponseSchema(BaseModel):
    id: str
    email: EmailStr
    name: str = Field(min_length=2)
    role: UserRole

class BaseClient(ABC):
    def __init__(self, base_url: str) -> None:
        self._base_url = base_url.rstrip("/")

    @property
    def base_url(self) -> str:
        return self._base_url

    @abstractmethod
    def health(self) -> int: ...

# Runtime contract check (raises ValidationError if API payload drifts!)
sample = {"id": "u-1", "email": "nirmal@example.com", "name": "Nirmal QE", "role": "LEARNER"}
validated_user = UserResponseSchema.model_validate(sample)
assert validated_user.role == UserRole.LEARNER`,
  },
  {
    slug: "python-async-files-env-and-packaging",
    title: "Async Python (asyncio), File Paths (pathlib), Env Vars & Packaging (uv/pip)",
    orderIndex: 4,
    isPublished: true,
    contentMd: `### 6. Asynchronous Python (\`asyncio\`) for Fast API & LLM Evals
Just like \`async/await\` in TypeScript, Python uses **\`async def\`**, **\`await\`**, and **\`asyncio\`** — critical when firing concurrent LLM evaluation requests in DeepEval or async API checks:
- **Sequential:** \`res = await client.get("/api/tracks")\`
- **Concurrent:** \`results = await asyncio.gather(check_health(), check_search(), return_exceptions=True)\` (similar to \`Promise.all\` / \`Promise.allSettled\`).

---

### 7. Standard Library, Files, Env & Modern Python Packaging
- **\`pathlib.Path\` (Modern alternative to \`os.path\`):**
  - Clean cross-platform path joining: \`Path("artifacts") / "screenshots" / "login.png"\`
  - Read/write cleanly: \`.read_text()\`, \`.write_text()\`, \`.mkdir(parents=True, exist_ok=True)\`
- **Data Formats:** \`json\`, \`csv\`, and \`yaml\` (\`PyYAML\`) for externalized test datasets and DeepEval red-teaming \`config.yaml\`.
- **Environment Variables:** \`os.getenv("OPENAI_API_KEY")\` + \`from dotenv import load_dotenv; load_dotenv()\` (never hardcode keys!).
- **Virtual Environments & Package Managers:**
  - Isolate project dependencies using \`python -m venv .venv\` (or ultra-fast **\`uv\`** / **\`poetry\`**), tracked via **\`pyproject.toml\`** or \`requirements.txt\`.
- **Modules & Imports:** Understand absolute imports (\`from pages.login_page import LoginPage\`), \`__init__.py\`, and avoiding circular imports by keeping shared schemas/helpers in separate leaf modules.`,
    codeSnippet: `# Asyncio concurrent API checks + pathlib + python-dotenv
import asyncio
import os
from pathlib import Path
from dotenv import load_dotenv
import httpx

load_dotenv()
BASE_URL = os.getenv("BASE_URL", "http://localhost:3000")

async def check_endpoint(client: httpx.AsyncClient, path: str) -> tuple[str, int]:
    resp = await client.get(f"{BASE_URL}{path}")
    return path, resp.status_code

async def run_parallel_smoke() -> None:
    async with httpx.AsyncClient(timeout=10.0) as client:
        results = await asyncio.gather(
            check_endpoint(client, "/api/health"),
            check_endpoint(client, "/api/tracks"),
            check_endpoint(client, "/api/openapi"),
        )
    out_file = Path("test-results") / "smoke-summary.txt"
    out_file.parent.mkdir(parents=True, exist_ok=True)
    out_file.write_text("\\n".join(f"{p}: {s}" for p, s in results), encoding="utf-8")`,
  },
  {
    slug: "python-pytest-httpx-and-logging",
    title: "Pytest Mastery: Fixtures, Scopes, Parametrize, httpx & Structured Logging",
    orderIndex: 5,
    isPublished: true,
    contentMd: `### 8. Core Python Testing Ecosystem (Pytest + httpx + logging)
**Pytest** is the backbone of Python automation AND **DeepEval** (\`deepeval test run\` executes standard Pytest files!). Mastering these patterns makes DeepEval effortless:

\`\`\`mermaid
flowchart TD
  Cfg["pyproject.toml / pytest.ini<br/>Markers & testpaths"] --> Conftest["conftest.py<br/>Shared Fixtures & yield Teardown"]
  Conftest --> Scopes["Scopes: function · class · module · session"]
  Conftest --> Tests["test_*.py Specs<br/>@pytest.mark.parametrize · httpx · assert_test()"]
\`\`\`

| Pytest Feature | How It Works | Why SDETs Love It |
| :--- | :--- | :--- |
| **Fixtures & \`conftest.py\`** | Define \`@pytest.fixture\` in \`conftest.py\`; Pytest auto-injects by parameter name (zero imports needed!) | Clean dependency injection + \`yield\` teardown |
| **Fixture Scopes** | \`function\` (per test), \`class\`, \`module\`, \`session\` (once per suite — ideal for DB pool or auth token!) | Cuts auth/DB setup time by 10x |
| **Parametrization** | \`@pytest.mark.parametrize("role,expected", [("LEARNER", 403), ("ADMIN", 200)])\` | Data-driven matrices with clear per-case failure reports |
| **Markers** | \`@pytest.mark.smoke\`, \`@pytest.mark.redteam\` + \`pytest -m smoke\` | Run fast PR gates vs. nightly deep suites |
| **\`httpx\` / \`requests\`** | Synchronous & async HTTP clients for API setup, RBAC checks & cleanup | Fast pre-test seeding without touching the UI |
| **\`logging\` Module** | \`logger = logging.getLogger(__name__)\` with timestamps & levels (\`INFO\`, \`WARNING\`, \`ERROR\`) | Structured CI logs (never rely on raw \`print()\`) |`,
    codeSnippet: `# conftest.py & test_rbac_api.py — Production Pytest + httpx + logging
import logging
import httpx
import pytest

logger = logging.getLogger("qe.api")

@pytest.fixture(scope="session")
def api_client():
    # Setup before yield, guaranteed close after session finishes
    with httpx.Client(base_url="http://localhost:3000", timeout=10.0) as client:
        yield client

@pytest.mark.parametrize(
    "endpoint,expected_status",
    [
        ("/api/health", 200),
        ("/api/tracks", 200),
        ("/api/admin/overview", 401), # Unauthenticated RBAC check
    ],
)
def test_endpoint_status_contracts(api_client: httpx.Client, endpoint: str, expected_status: int):
    logger.info("Testing %s expecting HTTP %s", endpoint, expected_status)
    res = api_client.get(endpoint)
    assert res.status_code == expected_status`,
    quiz: {
      title: "Python & Pytest for QE / AI Eval Quiz",
      questions: [
        {
          question:
            "Why do Pytest fixtures use `yield` instead of `return` when managing test resources?",
          options: [
            "Because Python does not allow `return` inside `conftest.py`",
            "Code before `yield` runs as setup, the yielded value is injected into the test, and code after `yield` is guaranteed to run as teardown even if the test fails",
            "Because `yield` automatically converts tests to `asyncio`",
            "Because `yield` disables type checking",
          ],
          correctIndex: 1,
          explanation:
            "Generator fixtures (`yield`) pair setup and guaranteed teardown in a single clean function.",
        },
        {
          question:
            "You have a nested dictionary template `base_payload = {'meta': {'tags': ['smoke']}}`. How should you clone it before appending a tag in one test without mutating `base_payload`?",
          options: [
            "`clone = base_payload`",
            "`clone = base_payload.copy()`",
            "`clone = copy.deepcopy(base_payload)`",
            "`clone = list(base_payload)`",
          ],
          correctIndex: 2,
          explanation:
            "`.copy()` creates a shallow copy whose nested `'meta'` dict is still shared. `copy.deepcopy()` recursively clones nested lists and dicts safely.",
        },
        {
          question:
            "Which Pytest feature lets you share a single authenticated HTTP session across the entire test suite instead of logging in before every test function?",
          options: [
            "`@pytest.fixture(scope='session')`",
            "`@pytest.mark.skip`",
            "`@dataclass`",
            "`with open()`",
          ],
          correctIndex: 0,
          explanation:
            "`scope='session'` runs the fixture setup once for the entire Pytest run and cleans up after all tests finish.",
        },
      ],
    },
  },
  ],
};
