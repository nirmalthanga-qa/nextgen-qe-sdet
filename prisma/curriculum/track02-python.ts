import type { SeedTrack } from "./types";

export const track02Python: SeedTrack = {
  slug: "python-for-ai-evaluation",
  title: "Programming Language: Python for AI Evaluation",
  description:
    "Complete 8-chapter Python syllabus for AI Evaluation & Pytest with 4–5 practical examples in every chapter.",
  orderIndex: 12,
  isPublished: true,
  lessons: [
    {
      slug: "py-ch1-python-fundamentals",
      title: "1. Python Fundamentals",
      orderIndex: 1,
      isPublished: true,
      contentMd: `### Dynamic Typing, Control Flow, f-Strings, Regex & Exceptions
Master primitives (\`int/float/str/bool/None\`), mutable vs. immutable types, \`enumerate()\`, \`zip()\`, f-strings, \`re\`, and \`try / except / else / finally\`.

### Practical Examples (4 Python QE Basics)
1. **Example 1 — Comparing Expected vs. Actual Outputs Using \`zip()\` & \`enumerate()\`.**
2. **Example 2 — Extracting Citation Tags (\`[DOC-12]\`) with \`re.findall()\`.**
3. **Example 3 — Raising a Custom \`EvalFormatError\` for Clear Pytest Diagnostics.**
4. **Example 4 — Formatting Metric Scores Cleanly with f-strings (\`f"{score:.2f}"\`).**`,
      codeSnippet: `import re
class EvalFormatError(Exception): pass

def extract_citations(text: str) -> list[str]:
    found = re.findall(r"\\[DOC-\\d+\\]", text.strip())
    if not found: raise EvalFormatError(f"Missing citation in: {text!r}")
    return found`,
    },
    {
      slug: "py-ch2-data-structures-and-comprehensions",
      title: "2. Core Data Structures & Comprehensions",
      orderIndex: 2,
      isPublished: true,
      contentMd: `### \`list\`, \`tuple\`, \`dict\`, \`set\`, Comprehensions, Unpacking & \`deepcopy\`
Filter and transform eval datasets concisely with comprehensions, accept flexible wrappers via \`*args/**kwargs\`, and clone nested payload templates safely with \`copy.deepcopy()\`.

### Practical Examples (4 Data Structure Patterns)
1. **Example 1 — List Comprehension Filtering Passing Eval Cases (\`score >= 0.8\`).**
2. **Example 2 — Set Difference Detecting Missing Expected Citations (\`expected - actual\`).**
3. **Example 3 — Safe Template Mutation with \`copy.deepcopy(BASE_PAYLOAD)\`.**
4. **Example 4 — Forwarding Dynamic Keyword Args with \`**kwargs\`.**`,
      codeSnippet: `import copy
BASE = {"model": "gemini-2.5-flash", "meta": {"tags": ["rag"]}}
case_payload = copy.deepcopy(BASE)
case_payload["meta"]["tags"].append("smoke")
passing = [r["id"] for r in [{"id": 1, "score": 0.91}, {"id": 2, "score": 0.5}] if r["score"] >= 0.8]`,
    },
    {
      slug: "py-ch3-functions-generators-and-decorators",
      title: "3. Functions, Generators & Decorators",
      orderIndex: 3,
      isPublished: true,
      contentMd: `### Functions, \`yield\` Generators, \`@decorators\` & \`with\` Context Managers
Understand \`yield\` (setup before \`yield\`, guaranteed teardown after \`yield\` in Pytest fixtures), \`@decorator\` syntax, and \`with\` (\`__enter__/__exit__\`).

### Practical Examples (4 Python Function & Fixture Patterns)
1. **Example 1 — Pytest Generator Fixture with \`yield\` Setup & Teardown.**
2. **Example 2 — Custom \`@retry_on_flake(attempts=3)\` Decorator.**
3. **Example 3 — Safe File/HTTP Cleanup with \`with httpx.Client() as client:\`.**
4. **Example 4 — Sorting Eval Results with \`lambda r: r["score"]\`.**`,
      codeSnippet: `from functools import wraps
def retry_on_flake(attempts: int = 3):
    def dec(fn):
        @wraps(fn)
        def wrapper(*args, **kwargs):
            for i in range(1, attempts + 1):
                try: return fn(*args, **kwargs)
                except AssertionError:
                    if i == attempts: raise
        return wrapper
    return dec`,
    },
    {
      slug: "py-ch4-oop-and-framework-architecture",
      title: "4. OOP & Framework Architecture",
      orderIndex: 4,
      isPublished: true,
      contentMd: `### Classes, Inheritance, \`@property\`, Abstract Base Classes (\`abc\`) & Dunder Methods
Apply all 4 OOP pillars in Python: encapsulate private attributes (\`_base_url\`), enforce contracts with \`ABC\` + \`@abstractmethod\` (used by DeepEval's \`BaseMetric\` and \`DeepEvalBaseLLM\`), and implement \`__repr__\` / \`__eq__\`.

### Practical Examples (4 Python OOP Patterns)
1. **Example 1 — \`abstract\` Contract Class \`BaseEvalClient(ABC)\`.**
2. **Example 2 — Read-Only \`@property\` Exposing Normalized Endpoint URL.**
3. **Example 3 — Readable Pytest Failure Diffs with \`__repr__\` & \`__eq__\`.**
4. **Example 4 — Subclassing \`DeepEvalBaseLLM\` for a Custom Gemini/Ollama Judge.**`,
      codeSnippet: `from abc import ABC, abstractmethod
class BaseEvalClient(ABC):
    def __init__(self, base_url: str) -> None: self._base_url = base_url
    @property
    def base_url(self) -> str: return self._base_url
    @abstractmethod
    def query(self, prompt: str) -> str: ...
    def __repr__(self) -> str: return f"{self.__class__.__name__}({self._base_url!r})"`,
    },
    {
      slug: "py-ch5-type-hints-and-data-validation",
      title: "5. Type Hints & Data Validation (Python's TypeScript Equivalent)",
      orderIndex: 5,
      isPublished: true,
      contentMd: `### Type Annotations, \`@dataclass\`, \`TypedDict\`, \`Enum\` & Pydantic
Annotate modern Python 3.10+ types (\`list[str]\`, \`str | None\`) and validate runtime LLM/API payloads strictly with **Pydantic \`BaseModel\`** (Python's equivalent to Zod).

### Practical Examples (4 Typed Validation Patterns)
1. **Example 1 — Validating LLM JSON Response with Pydantic \`BaseModel\`.**
2. **Example 2 — Enforcing Confidence Range (\`Field(ge=0.0, le=1.0)\`).**
3. **Example 3 — Clean Test Case Model Using \`@dataclass\`.**
4. **Example 4 — Restricting Environments with \`class Env(str, Enum)\`.**`,
      codeSnippet: `from pydantic import BaseModel, Field
class RagAnswer(BaseModel):
    answer: str = Field(min_length=1)
    confidence: float = Field(ge=0.0, le=1.0)
    sources: list[str]`,
    },
    {
      slug: "py-ch6-asynchronous-python",
      title: "6. Asynchronous Python (For Playwright Async / Fast API Tests)",
      orderIndex: 6,
      isPublished: true,
      contentMd: `### \`async def\`, \`await\` & \`asyncio.gather()\` Concurrency
Fire concurrent LLM judge evaluations or async \`httpx\` API requests on Python's event loop instead of waiting sequentially.

### Practical Examples (4 Async Python Patterns)
1. **Example 1 — Concurrent Health Checks with \`asyncio.gather()\`.**
2. **Example 2 — Throttling Parallel LLM Calls with \`asyncio.Semaphore(5)\`.**
3. **Example 3 — Non-Blocking Delay with \`await asyncio.sleep(0.5)\`.**
4. **Example 4 — Running Async Eval Suite from CLI via \`asyncio.run()\`.**`,
      codeSnippet: `import asyncio, httpx
async def check_all(urls: list[str]) -> list[int]:
    async with httpx.AsyncClient(timeout=10.0) as client:
        return [r.status_code for r in await asyncio.gather(*(client.get(u) for u in urls))]`,
    },
    {
      slug: "py-ch7-stdlib-files-and-environment",
      title: "7. Standard Library, Files & Environment Management",
      orderIndex: 7,
      isPublished: true,
      contentMd: `### \`pathlib\`, JSON/CSV/PyYAML, \`dotenv\`, \`uv\`/\`venv\` & Clean Imports
Replace brittle string paths with \`Path\`, externalize Goldens in JSON/YAML, load secrets via \`python-dotenv\`, and manage isolated dependencies via \`pyproject.toml\` + \`uv\`.

### Practical Examples (4 Environment & File Patterns)
1. **Example 1 — Loading Golden JSON via \`Path(__file__).parent / "goldens.json"\`.**
2. **Example 2 — Reading \`GEMINI_API_KEY\` Safely with \`load_dotenv()\` + \`os.getenv()\`.**
3. **Example 3 — Creating a Fast Virtual Env with \`uv venv && uv pip install -r requirements.txt\`.**
4. **Example 4 — Avoiding Circular Imports with Shared \`models.py\`.**`,
      codeSnippet: `import json, os
from pathlib import Path
from dotenv import load_dotenv
load_dotenv()
goldens = json.loads((Path(__file__).parent / "goldens.json").read_text())`,
    },
    {
      slug: "py-ch8-core-testing-ecosystem",
      title: "8. Core Testing Ecosystem (SDET Must-Haves)",
      orderIndex: 8,
      isPublished: true,
      contentMd: `### Pytest Fixtures & Scopes, \`conftest.py\`, \`httpx\` & Structured Logging
Master fixture scopes (\`function / class / module / session\`), \`@pytest.mark.parametrize\`, \`httpx\` API setup/teardown, and Python's \`logging\` module.

### Practical Examples (4 Pytest Ecosystem Patterns)
1. **Example 1 — Session-Scoped \`httpx.Client\` Fixture in \`conftest.py\`.**
2. **Example 2 — Parametrized Multi-Endpoint Smoke Check.**
3. **Example 3 — Custom Marker Filtering (\`pytest -m "not slow"\`).**
4. **Example 4 — Structured \`logging.getLogger(__name__)\` in CI Output.**`,
      codeSnippet: `import logging, pytest, httpx
logger = logging.getLogger(__name__)

@pytest.fixture(scope="session")
def client():
    with httpx.Client(base_url="http://localhost:3000") as c:
        yield c

@pytest.mark.parametrize("path", ["/api/health", "/api/tracks"])
def test_endpoints(client: httpx.Client, path: str):
    res = client.get(path)
    logger.info("%s -> %s", path, res.status_code)
    assert res.status_code == 200`,
    },
  ],
};
