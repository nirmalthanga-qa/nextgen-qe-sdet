import type { SeedTrack } from "./types";

export const track02Python: SeedTrack = {
  slug: "python-for-ai-evaluation",
  title: "Programming Language: Python for AI Evaluation",
  description:
    "Complete 8-chapter Python syllabus for AI Evaluation & SDETs: Fundamentals, Core Data Structures & Comprehensions, Functions/Generators/Decorators, OOP Architecture, Type Hints & Pydantic, Asyncio, Standard Library/Files/Env, and Pytest/httpx/Logging.",
  orderIndex: 12,
  isPublished: true,
  lessons: [
    {
      slug: "py-ch1-python-fundamentals",
      title: "1. Python Fundamentals",
      orderIndex: 1,
      isPublished: true,
      contentMd: `### Variables & Data Types
- **Dynamic typing & primitives:** \`int\`, \`float\`, \`str\`, \`bool\`, \`None\`.
- **Mutable vs. Immutable:** \`int\`, \`float\`, \`str\`, \`tuple\` are immutable; \`list\`, \`dict\`, \`set\` are mutable (never use a mutable list/dict as a default function argument!).
- **Truthy / Falsy evaluation:** Empty collections (\`[]\`, \`{}\`, \`""\`), \`0\`, and \`None\` evaluate to \`False\`.

### Control Flow & Loops
- \`if / elif / else\`, \`for\`, \`while\`, \`break\`, \`continue\`.
- **Built-in iterators:** \`range(start, stop, step)\`, \`enumerate(items, start=1)\` (index + value), and \`zip(expected, actual)\` (parallel comparison of expected vs. actual lists).

### Strings, Regex & Error Handling
- **f-strings:** Clean interpolation for dynamic locators and structured test logs (\`f"Score={score:.2f}"\`).
- **String slicing & methods:** \`split()\`, \`strip()\`, \`join()\`, \`replace()\` and the \`re\` module for pattern matching.
- **Error Handling:** \`try / except / else / finally\`, catching specific exceptions (\`ValueError\`, \`KeyError\`) and raising custom exception classes for clearer CI failure diagnostics.`,
      codeSnippet: `import re

class EvalFormatError(Exception):
    pass

def extract_citation_ids(answer: str) -> list[str]:
    matches = re.findall(r"\\[DOC-\\d+\\]", answer.strip())
    if not matches:
        raise EvalFormatError(f"No citations found in output: {answer!r}")
    return matches

for idx, (exp, act) in enumerate(zip(["[DOC-1]"], extract_citation_ids("Grounded [DOC-1]")), start=1):
    assert exp == act, f"Mismatch at position {idx}: {exp} != {act}"`,
    },
    {
      slug: "py-ch2-data-structures-and-comprehensions",
      title: "2. Core Data Structures & Comprehensions",
      orderIndex: 2,
      isPublished: true,
      contentMd: `### Built-in Collections
- **\`list\`:** Ordered, mutable sequence (UI table rows, retrieved RAG chunks).
- **\`tuple\`:** Ordered, immutable sequence (fixed coordinates, Pytest parametrize cases).
- **\`dict\`:** Key-value map (JSON API payloads, prompt variables).
- **\`set\`:** Unordered unique elements (deduplication, set difference \`expected_set - actual_set\`).

### Comprehensions
- **List, Dict & Set comprehensions** replace verbose loops for concise filtering and transformation (e.g., extracting all visible text from elements or filtering high-scoring eval cases).

### Unpacking & Shallow vs. Deep Copy
- **Unpacking:** Tuple/list unpacking (\`status, body = res\`), \`*args\`, and \`**kwargs\` for dynamic test wrappers.
- **Shallow vs. Deep Copy:** \`copy.copy()\` shares nested dicts/lists; always use **\`copy.deepcopy()\`** when mutating shared test payload templates without side effects.`,
      codeSnippet: `import copy

BASE_PAYLOAD = {"model": "gemini-2.5-flash", "meta": {"env": "staging", "tags": ["rag"]}}

# Deep copy prevents mutating BASE_PAYLOAD across test cases
case_payload = copy.deepcopy(BASE_PAYLOAD)
case_payload["meta"]["tags"].append("smoke")

rows = [{"id": 1, "score": 0.92}, {"id": 2, "score": 0.45}, {"id": 3, "score": 0.88}]
passing_ids = [r["id"] for r in rows if r["score"] >= 0.8]
score_map = {r["id"]: r["score"] for r in rows}
unique_tags = {t for t in case_payload["meta"]["tags"]}`,
    },
    {
      slug: "py-ch3-functions-generators-and-decorators",
      title: "3. Functions, Generators & Decorators",
      orderIndex: 3,
      isPublished: true,
      contentMd: `### Functions, Generators & \`yield\`
- **Functions:** Positional vs. keyword arguments, default parameters, and \`lambda\` functions for sort keys.
- **Generators & \`yield\`:** Essential for **Pytest fixtures** — code before \`yield\` runs as **setup**, the yielded value is injected into the test, and code after \`yield\` runs as guaranteed **teardown**!

### Decorators & Context Managers
- **\`@decorator\`:** Wraps functions to add behavior without modifying their body — used constantly for \`@pytest.mark.parametrize\`, \`@property\`, \`@classmethod\`, \`@staticmethod\`, and custom retry wrappers.
- **Context Managers (\`with\`):** Implements \`__enter__\` / \`__exit__\` so files, HTTP clients, browser contexts, and DB connections always close cleanly even when assertions fail.`,
      codeSnippet: `from functools import wraps
import time

def retry_on_flake(attempts: int = 3):
    def decorator(fn):
        @wraps(fn)
        def wrapper(*args, **kwargs):
            for i in range(1, attempts + 1):
                try:
                    return fn(*args, **kwargs)
                except AssertionError:
                    if i == attempts:
                        raise
                    time.sleep(0.5)
        return wrapper
    return decorator

@retry_on_flake(attempts=2)
def verify_rag_score(score: float) -> None:
    assert score >= 0.8`,
    },
    {
      slug: "py-ch4-oop-and-framework-architecture",
      title: "4. OOP & Framework Architecture",
      orderIndex: 4,
      isPublished: true,
      contentMd: `### Classes, Inheritance & Encapsulation
- **\`class\`, \`__init__\`, \`self\`, inheritance, \`super()\`, composition:** Core architecture for Page Objects and AI evaluation clients.
- **Encapsulation & \`@property\`:** Use \`_protected\` / \`__private\` conventions and \`@property\` to expose clean locator or metric accessors.

### Abstract Base Classes (\`abc\`) & Dunder Methods
- **\`ABC\` & \`@abstractmethod\`:** Enforce consistent contracts across \`BasePage\`, \`BaseApiClient\`, or DeepEval \`BaseMetric\` / \`DeepEvalBaseLLM\` subclasses.
- **Dunder (Magic) Methods:** Implement \`__str__\`, \`__repr__\`, and \`__eq__\` for readable Pytest assertion diffs and object comparisons.`,
      codeSnippet: `from abc import ABC, abstractmethod

class BaseEvalClient(ABC):
    def __init__(self, base_url: str) -> None:
        self._base_url = base_url

    @property
    def base_url(self) -> str:
        return self._base_url

    @abstractmethod
    def query(self, prompt: str) -> str: ...

    def __repr__(self) -> str:
        return f"{self.__class__.__name__}(base_url={self._base_url!r})"`,
    },
    {
      slug: "py-ch5-type-hints-and-data-validation",
      title: "5. Type Hints & Data Validation (Python's TypeScript Equivalent)",
      orderIndex: 5,
      isPublished: true,
      contentMd: `### Type Annotations
- Annotate variables, parameters, and return types using modern Python 3.10+ syntax: \`str\`, \`int\`, \`list[str]\`, \`dict[str, Any]\`, \`str | None\`.

### Structured Data & Pydantic Schema Validation
- **\`@dataclass\`, \`TypedDict\`, \`Enum\`:** Define clean test data models, user roles, and environment configs.
- **Pydantic (\`BaseModel\`):** Runtime schema validation (Python's equivalent to Zod in TypeScript) for validating API response payloads, LLM structured JSON outputs, and typed test settings.`,
      codeSnippet: `from enum import Enum
from pydantic import BaseModel, Field

class EvalStatus(str, Enum):
    PASS = "PASS"
    FAIL = "FAIL"

class RagResponse(BaseModel):
    answer: str = Field(min_length=1)
    confidence: float = Field(ge=0.0, le=1.0)
    sources: list[str]
    status: EvalStatus = EvalStatus.PASS

parsed = RagResponse.model_validate({
    "answer": "BrowserContext isolates cookies per test.",
    "confidence": 0.96,
    "sources": ["playwright-e2e-automation"],
})`,
    },
    {
      slug: "py-ch6-asynchronous-python",
      title: "6. Asynchronous Python (For Playwright Async / Fast API Tests)",
      orderIndex: 6,
      isPublished: true,
      contentMd: `### \`asyncio\` Basics
- **\`async def\` & \`await\`:** Define coroutines that yield control back to Python's event loop during network I/O (LLM judge calls, HTTP requests, async Playwright).
- Never call blocking \`time.sleep()\` inside an \`async def\` coroutine — use \`await asyncio.sleep()\`.

### Concurrency with \`asyncio.gather()\`
- Run multiple independent LLM evaluations or API calls concurrently with \`await asyncio.gather(*tasks)\`, slashing test suite runtime dramatically.`,
      codeSnippet: `import asyncio
import httpx

async def fetch_status(client: httpx.AsyncClient, url: str) -> int:
    res = await client.get(url)
    return res.status_code

async def check_endpoints(urls: list[str]) -> list[int]:
    async with httpx.AsyncClient(timeout=10.0) as client:
        return await asyncio.gather(*(fetch_status(client, u) for u in urls))`,
    },
    {
      slug: "py-ch7-stdlib-files-and-environment",
      title: "7. Standard Library, Files & Environment Management",
      orderIndex: 7,
      isPublished: true,
      contentMd: `### File & Path Handling (\`pathlib\`) & Data Formats
- **\`pathlib.Path\`:** Modern object-oriented replacement for \`os.path\` (\`Path(__file__).parent / "goldens.json"\`).
- **Data Formats:** \`json\`, \`csv\`, and \`PyYAML\` for externalizing evaluation datasets and parsing API payloads.

### Environment Variables, Virtual Envs & Modules
- **Secrets:** \`os.getenv("OPENAI_API_KEY")\` + \`python-dotenv\` (\`load_dotenv()\`).
- **Virtual Environments & Packaging:** \`venv\`, \`pip\`, \`requirements.txt\`, \`pyproject.toml\`, and fast modern managers like **\`uv\`** or \`poetry\`.
- **Modules & Imports:** Absolute vs. relative imports, \`__init__.py\`, and avoiding circular imports in test frameworks.`,
      codeSnippet: `import json
import os
from pathlib import Path
from dotenv import load_dotenv

load_dotenv()

DATA_DIR = Path(__file__).resolve().parent / "datasets"
goldens = json.loads((DATA_DIR / "rag_goldens.json").read_text(encoding="utf-8"))
api_key = os.getenv("GEMINI_API_KEY")`,
    },
    {
      slug: "py-ch8-core-testing-ecosystem",
      title: "8. Core Testing Ecosystem (SDET Must-Haves)",
      orderIndex: 8,
      isPublished: true,
      contentMd: `### Pytest Fundamentals
- **Fixtures & Scopes:** \`function\` (default), \`class\`, \`module\`, \`session\` — shared across tests via \`conftest.py\`.
- **Markers & Parametrization:** \`@pytest.mark.smoke\`, \`@pytest.mark.parametrize("query,expected", [...])\`, configured in \`pytest.ini\` or \`pyproject.toml\`.

### HTTP Clients & Structured Logging
- **\`requests\` / \`httpx\`:** Fast API setup, teardown, and backend validation alongside UI or AI eval tests (\`httpx.AsyncClient\` supports async).
- **\`logging\` module:** Always use Python's \`logging\` (levels \`INFO\`, \`WARNING\`, \`ERROR\`) instead of \`print()\` for structured CI/CD test reports.`,
      codeSnippet: `import logging
import pytest
import httpx

logger = logging.getLogger(__name__)

@pytest.fixture(scope="session")
def api_client():
    with httpx.Client(base_url="http://localhost:3000", timeout=10.0) as client:
        yield client

@pytest.mark.parametrize("endpoint", ["/api/health", "/api/tracks"])
def test_public_endpoints(api_client: httpx.Client, endpoint: str):
    res = api_client.get(endpoint)
    logger.info("Checked %s -> HTTP %s", endpoint, res.status_code)
    assert res.status_code == 200`,
      quiz: {
        title: "Python for AI Evaluation Mastery Check",
        questions: [
          {
            question: "Why is `yield` used inside a Pytest fixture instead of `return`?",
            options: [
              "To make the test run twice",
              "Code before `yield` performs setup and code after `yield` runs as guaranteed teardown",
              "To convert synchronous code into asyncio",
              "To disable logging output",
            ],
            correctIndex: 1,
            explanation:
              "Generator fixtures with `yield` guarantee teardown executes even if the test fails.",
          },
          {
            question: "Which Python library provides runtime JSON schema validation similar to Zod in TypeScript?",
            options: ["pathlib", "Pydantic", "copy", "re"],
            correctIndex: 1,
            explanation:
              "Pydantic validates and coerces runtime payloads against typed `BaseModel` schemas.",
          },
          {
            question: "How do you execute multiple independent async API requests concurrently in Python?",
            options: ["asyncio.gather()", "time.sleep()", "copy.deepcopy()", "zip()"],
            correctIndex: 0,
            explanation:
              "`asyncio.gather()` schedules coroutines concurrently on the event loop.",
          },
        ],
      },
    },
  ],
};
