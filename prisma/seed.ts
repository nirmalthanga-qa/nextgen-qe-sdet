import "dotenv/config";
import { randomUUID } from "node:crypto";
import { readFileSync } from "node:fs";
import path from "node:path";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient, Role } from "../src/generated/prisma/client";
import { computeLocalEmbedding, toPgVectorLiteral } from "../src/lib/embeddings";
import { hashPassword } from "../src/lib/password";
import { track01QaFoundations } from "./curriculum/track01-qa-foundations";
import { track01IstqbCtAi } from "./curriculum/track01-istqb-ctai";
import { track02JsTs } from "./curriculum/track02-js-ts";
import { track02Python } from "./curriculum/track02-python";
import { track03Playwright } from "./curriculum/track03-playwright";
import { track03cDeepEval } from "./curriculum/track03c-deepeval";
import { track03dPromptfoo } from "./curriculum/track03d-promptfoo";
import { track04MobileMobilewright } from "./curriculum/track04-mobile-mobilewright";
import { track04ApiPostmanSwagger } from "./curriculum/track04-api-postman-swagger";
import { track08bGitForQe } from "./curriculum/track08b-git-for-qe";
import { phase3Tracks } from "./curriculum/phase3-nonfunctional-data";
import { phase4Tracks } from "./curriculum/phase4-devops-cloud-ai";
import { seedInterviewQuestionsList } from "./curriculum/interview-questions";
import type { SeedQuiz, SeedTrack } from "./curriculum/types";

const connectionString = process.env.DATABASE_URL;
if (!connectionString) {
  throw new Error("DATABASE_URL environment variable is not set");
}

const prisma = new PrismaClient({
  adapter: new PrismaPg({ connectionString }),
});

interface ParsedRevisionItem {
  section: string;
  concept: string;
  definition: string;
  example: string;
  orderIndex: number;
}

function cleanMarkdownCell(raw: string, stripOuterBold = false): string {
  let value = raw
    .trim()
    .replace(/\\\|/g, "|")
    .replace(/\\`/g, "`")
    .replace(/\\\$/g, "$");

  if (stripOuterBold && value.startsWith("**") && value.endsWith("**")) {
    value = value.slice(2, -2).trim();
  }

  return value;
}

function parseRevisionGuideMarkdown(filePath: string): ParsedRevisionItem[] {
  const markdown = readFileSync(filePath, "utf8");
  const lines = markdown.split(/\r?\n/);

  const items: ParsedRevisionItem[] = [];
  let currentSection: string | null = null;
  let orderIndex = 0;

  for (const rawLine of lines) {
    const line = rawLine.trim();

    const sectionMatch = line.match(/^##\s+(\d+\.\s+.+)$/);
    if (sectionMatch) {
      currentSection = sectionMatch[1].trim();
      continue;
    }

    if (!currentSection || !line.startsWith("|") || !line.endsWith("|")) {
      continue;
    }

    const cells = line.slice(1, -1).split(/(?<!\\)\|/);
    if (cells.length !== 3) {
      continue;
    }

    const firstCell = cells[0].trim();
    if (
      firstCell === "Concept" ||
      firstCell === "Scenario / Criterion" ||
      firstCell.startsWith(":---") ||
      firstCell.startsWith("---")
    ) {
      continue;
    }

    const concept = cleanMarkdownCell(cells[0], true);
    const definition = cleanMarkdownCell(cells[1]);
    const example = cleanMarkdownCell(cells[2]);

    if (!concept || !definition || !example) {
      continue;
    }

    orderIndex += 1;
    items.push({
      section: currentSection,
      concept,
      definition,
      example,
      orderIndex,
    });
  }

  return items;
}

async function seedUsers() {
  const adminPassword = process.env.ADMIN_PASSWORD ?? "123Admin@";
  const admin = await prisma.user.upsert({
    where: { email: "admin@nextgenqe.dev" },
    update: {
      name: "Platform Admin",
      role: Role.ADMIN,
      passwordHash: hashPassword(adminPassword),
    },
    create: {
      email: "admin@nextgenqe.dev",
      name: "Platform Admin",
      role: Role.ADMIN,
      passwordHash: hashPassword(adminPassword),
    },
  });

  const learner = await prisma.user.upsert({
    where: { email: "learner@nextgenqe.dev" },
    update: {
      name: "Demo Learner",
      role: Role.LEARNER,
    },
    create: {
      email: "learner@nextgenqe.dev",
      name: "Demo Learner",
      role: Role.LEARNER,
      passwordHash: hashPassword("Learner@1234"),
    },
  });

  return { admin, learner };
}

async function upsertLessonQuiz(lessonId: string, quizInput: SeedQuiz) {
  const existingQuizzes = await prisma.quiz.findMany({
    where: { lessonId },
    orderBy: { createdAt: "asc" },
    select: { id: true },
  });

  if (existingQuizzes.length > 0) {
    const [primary, ...duplicates] = existingQuizzes;
    if (duplicates.length > 0) {
      await prisma.quiz.deleteMany({
        where: { id: { in: duplicates.map((d) => d.id) } },
      });
    }

    await prisma.quiz.update({
      where: { id: primary.id },
      data: { title: quizInput.title },
    });
    await prisma.quizQuestion.deleteMany({
      where: { quizId: primary.id },
    });
    await prisma.quizQuestion.createMany({
      data: quizInput.questions.map((q, idx) => ({
        quizId: primary.id,
        orderIndex: idx + 1,
        question: q.question,
        optionsJson: q.options,
        correctIndex: q.correctIndex,
        explanation: q.explanation,
      })),
    });
    return quizInput.questions.length;
  }

  await prisma.quiz.create({
    data: {
      lessonId,
      title: quizInput.title,
      questions: {
        create: quizInput.questions.map((q, idx) => ({
          orderIndex: idx + 1,
          question: q.question,
          optionsJson: q.options,
          correctIndex: q.correctIndex,
          explanation: q.explanation,
        })),
      },
    },
  });

  return quizInput.questions.length;
}

async function seedCurriculum(allTracks: SeedTrack[]) {
  await prisma.track.deleteMany({
    where: {
      slug: {
        in: [
          "playwright-automation",
          "api-performance-devops",
          "cypress-e2e-automation",
          "cloud-qe-aws",
        ],
      },
    },
  });

  // Clean up prototype lesson slugs split into richer dedicated lessons
  await prisma.lesson.deleteMany({
    where: {
      slug: {
        in: [
          "stlc-strategy-plan-and-metrics",
          "js-objects-arrays-immutability",
          "agile-scrum-safe-jira-zephyr",
          "network-interception-files-and-iframes",
          "playwright-anti-flakiness-and-ddt",
          "promptfoo-typescript-cli-evals-and-ci",
        ],
      },
    },
  });

  // Remove legacy Python lessons that were moved from javascript-typescript to python-for-ai-evaluation
  await prisma.lesson.deleteMany({
    where: {
      track: { slug: "javascript-typescript" },
      slug: {
        in: [
          "python-fundamentals-collections-and-comprehensions",
          "python-functions-generators-decorators-and-context",
          "python-oop-type-hints-and-pydantic",
          "python-async-files-env-and-packaging",
          "python-pytest-httpx-and-logging",
        ],
      },
    },
  });

  let trackCount = 0;
  let lessonCount = 0;
  let quizCount = 0;
  let questionCount = 0;

  for (const trackInput of allTracks) {
    const { lessons, ...trackFields } = trackInput;
    const track = await prisma.track.upsert({
      where: { slug: trackFields.slug },
      update: trackFields,
      create: trackFields,
    });
    trackCount += 1;

    for (const lessonInput of lessons) {
      const { quiz, ...lessonFields } = lessonInput;
      const lesson = await prisma.lesson.upsert({
        where: {
          trackId_slug: {
            trackId: track.id,
            slug: lessonFields.slug,
          },
        },
        update: {
          title: lessonFields.title,
          contentMd: lessonFields.contentMd,
          codeSnippet: lessonFields.codeSnippet ?? null,
          orderIndex: lessonFields.orderIndex,
          isPublished: lessonFields.isPublished,
        },
        create: {
          trackId: track.id,
          slug: lessonFields.slug,
          title: lessonFields.title,
          contentMd: lessonFields.contentMd,
          codeSnippet: lessonFields.codeSnippet ?? null,
          orderIndex: lessonFields.orderIndex,
          isPublished: lessonFields.isPublished,
        },
      });
      lessonCount += 1;

      if (quiz) {
        const qCount = await upsertLessonQuiz(lesson.id, quiz);
        quizCount += 1;
        questionCount += qCount;
      }
    }

    // Remove any obsolete/superseded lessons from this seeded track so zero stale lessons leak into Additional Lessons
    await prisma.lesson.deleteMany({
      where: {
        trackId: track.id,
        slug: { notIn: lessons.map((l) => l.slug) },
      },
    });
  }

  return { trackCount, lessonCount, quizCount, questionCount };
}

async function seedRevisionItems() {
  const sourcePath = path.resolve(
    process.cwd(),
    "docs/REVISION-GUIDE-SEED-SOURCE.md"
  );
  const parsedItems = parseRevisionGuideMarkdown(sourcePath);

  const existingItems = await prisma.revisionItem.findMany({
    select: { id: true, section: true, concept: true },
  });

  const existingByKey = new Map<string, string>();
  for (const item of existingItems) {
    existingByKey.set(`${item.section}::${item.concept}`, item.id);
  }

  let created = 0;
  let updated = 0;

  for (const item of parsedItems) {
    const key = `${item.section}::${item.concept}`;
    const existingId = existingByKey.get(key);

    if (existingId) {
      await prisma.revisionItem.update({
        where: { id: existingId },
        data: {
          definition: item.definition,
          example: item.example,
          orderIndex: item.orderIndex,
        },
      });
      updated += 1;
    } else {
      await prisma.revisionItem.create({ data: item });
      created += 1;
    }
  }

  const distinctSections = new Set(parsedItems.map((i) => i.section)).size;
  return { total: parsedItems.length, created, updated, distinctSections };
}

async function seedInterviewQuestions() {
  await prisma.interviewQuestion.deleteMany({
    where: { category: "Cypress E2E Automation" },
  });

  const existing = await prisma.interviewQuestion.findMany({
    select: { id: true, category: true, question: true },
  });

  const existingByKey = new Map<string, string>();
  for (const row of existing) {
    existingByKey.set(`${row.category}::${row.question}`, row.id);
  }

  let created = 0;
  let updated = 0;

  for (let idx = 0; idx < seedInterviewQuestionsList.length; idx += 1) {
    const q = seedInterviewQuestionsList[idx];
    const key = `${q.category}::${q.question}`;
    const existingId = existingByKey.get(key);
    const data = {
      category: q.category,
      difficulty: q.difficulty,
      question: q.question,
      answerMd: q.answerMd,
      followUpTip: q.followUpTip ?? null,
      codeExample: q.codeExample ?? null,
      orderIndex: idx + 1,
    };

    if (existingId) {
      await prisma.interviewQuestion.update({
        where: { id: existingId },
        data,
      });
      updated += 1;
    } else {
      await prisma.interviewQuestion.create({ data });
      created += 1;
    }
  }

  const categories = new Set(seedInterviewQuestionsList.map((q) => q.category))
    .size;
  return {
    total: seedInterviewQuestionsList.length,
    created,
    updated,
    categories,
  };
}

async function seedKnowledgeChunks() {
  const [lessons, revisionItems, interviewQuestions] = await Promise.all([
    prisma.lesson.findMany({
      where: { isPublished: true, track: { isPublished: true } },
      select: {
        id: true,
        slug: true,
        title: true,
        contentMd: true,
        track: { select: { slug: true, title: true } },
      },
    }),
    prisma.revisionItem.findMany({
      select: {
        id: true,
        section: true,
        concept: true,
        definition: true,
        example: true,
      },
    }),
    prisma.interviewQuestion.findMany({
      select: {
        id: true,
        category: true,
        difficulty: true,
        question: true,
        answerMd: true,
      },
    }),
  ]);

  const chunks: {
    sourceType: string;
    sourceId: string;
    title: string;
    href: string;
    content: string;
  }[] = [];

  for (const l of lessons) {
    const plain = l.contentMd
      .replace(/```[\s\S]*?```/g, " ")
      .replace(/[#>*|`_-]+/g, " ")
      .replace(/\s+/g, " ")
      .trim()
      .slice(0, 750);
    chunks.push({
      sourceType: "LESSON",
      sourceId: l.id,
      title: `${l.track.title}: ${l.title}`,
      href: `/tracks/${l.track.slug}/${l.slug}`,
      content: plain,
    });
  }

  for (const r of revisionItems) {
    chunks.push({
      sourceType: "REVISION",
      sourceId: r.id,
      title: `${r.concept} (${r.section})`,
      href: `/revision?q=${encodeURIComponent(r.concept)}`,
      content: `${r.definition} Example: ${r.example}`,
    });
  }

  for (const q of interviewQuestions) {
    const plainAnswer = q.answerMd
      .replace(/[#>*|`_-]+/g, " ")
      .replace(/\s+/g, " ")
      .trim()
      .slice(0, 600);
    chunks.push({
      sourceType: "INTERVIEW",
      sourceId: q.id,
      title: `${q.question} (${q.category} · ${q.difficulty})`,
      href: `/interview-questions?q=${encodeURIComponent(q.question.slice(0, 40))}`,
      content: plainAnswer,
    });
  }

  for (const chunk of chunks) {
    const vectorLiteral = toPgVectorLiteral(
      computeLocalEmbedding(`${chunk.title} ${chunk.content}`)
    );
    await prisma.$executeRaw`
      INSERT INTO knowledge_chunks (id, source_type, source_id, title, href, content, embedding)
      VALUES (${randomUUID()}, ${chunk.sourceType}, ${chunk.sourceId}, ${chunk.title}, ${chunk.href}, ${chunk.content}, ${vectorLiteral}::vector)
      ON CONFLICT (source_type, source_id)
      DO UPDATE SET
        title = EXCLUDED.title,
        href = EXCLUDED.href,
        content = EXCLUDED.content,
        embedding = EXCLUDED.embedding
    `;
  }

  return chunks.length;
}

async function main() {
  console.log("Seeding NextGen QE & SDET full curriculum...");

  const { admin, learner } = await seedUsers();
  console.log(
    `✔ Users ready: ${admin.email} (${admin.role}), ${learner.email} (${learner.role})`
  );

  const allTracks: SeedTrack[] = [
    track01QaFoundations,
    track02JsTs,
    track03Playwright,
    track04MobileMobilewright,
    track04ApiPostmanSwagger,
    ...phase3Tracks,
    track08bGitForQe,
    ...phase4Tracks,
    track01IstqbCtAi,
    track02Python,
    track03cDeepEval,
    track03dPromptfoo,
  ];
  const curriculum = await seedCurriculum(allTracks);
  console.log(
    `✔ Curriculum ready: ${curriculum.trackCount} tracks, ${curriculum.lessonCount} lessons, ${curriculum.quizCount} quizzes (${curriculum.questionCount} questions)`
  );

  const rev = await seedRevisionItems();
  console.log(
    `✔ Revision Guide ready: ${rev.total} items across ${rev.distinctSections} sections (${rev.created} created, ${rev.updated} updated)`
  );

  const iq = await seedInterviewQuestions();
  console.log(
    `✔ Interview Q&A ready: ${iq.total} questions across ${iq.categories} categories (${iq.created} created, ${iq.updated} updated)`
  );

  const chunkCount = await seedKnowledgeChunks();
  console.log(
    `✔ pgvector Knowledge Base indexed: ${chunkCount} semantic vector chunks`
  );
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (error) => {
    console.error("Seed failed:", error);
    await prisma.$disconnect();
    process.exit(1);
  });
