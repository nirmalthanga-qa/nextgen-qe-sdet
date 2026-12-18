import { GraphQLError } from "graphql";
import { createSchema } from "graphql-yoga";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { getServerSession } from "@/lib/session";

const CreateQuestionInputSchema = z.object({
  category: z.string().trim().min(2).max(120),
  difficulty: z.enum(["FOUNDATIONAL", "SENIOR", "LEAD"]),
  question: z.string().trim().min(5).max(500),
  answerMd: z.string().trim().min(5).max(5000),
  followUpTip: z.string().trim().max(500).optional().nullable(),
  codeExample: z.string().trim().max(3000).optional().nullable(),
});

const typeDefs = /* GraphQL */ `
  enum Role {
    ADMIN
    LEARNER
  }

  enum Difficulty {
    FOUNDATIONAL
    SENIOR
    LEAD
  }

  type User {
    id: ID!
    email: String!
    name: String!
    role: Role!
  }

  type Lesson {
    id: ID!
    trackId: ID!
    slug: String!
    title: String!
    contentMd: String!
    codeSnippet: String
    orderIndex: Int!
  }

  type Track {
    id: ID!
    slug: String!
    title: String!
    description: String!
    orderIndex: Int!
    lessonCount: Int!
    lessons: [Lesson!]!
  }

  type RevisionItem {
    id: ID!
    section: String!
    concept: String!
    definition: String!
    example: String!
    orderIndex: Int!
  }

  type InterviewQuestion {
    id: ID!
    category: String!
    difficulty: Difficulty!
    question: String!
    answerMd: String!
    followUpTip: String
    codeExample: String
    orderIndex: Int!
  }

  type LessonProgress {
    id: ID!
    lessonId: ID!
    completedAt: String
  }

  input CreateInterviewQuestionInput {
    category: String!
    difficulty: Difficulty!
    question: String!
    answerMd: String!
    followUpTip: String
    codeExample: String
  }

  type Query {
    health: String!
    me: User
    tracks(search: String): [Track!]!
    track(slug: String!): Track
    lessons(trackSlug: String, search: String): [Lesson!]!
    revisionItems(section: String, search: String, limit: Int): [RevisionItem!]!
    interviewQuestions(
      category: String
      difficulty: Difficulty
      search: String
      limit: Int
    ): [InterviewQuestion!]!
  }

  type Mutation {
    toggleLessonProgress(lessonId: ID!, completed: Boolean!): LessonProgress!
    createInterviewQuestion(
      input: CreateInterviewQuestionInput!
    ): InterviewQuestion!
    deleteInterviewQuestion(id: ID!): Boolean!
  }
`;

export const schema = createSchema({
  typeDefs,
  resolvers: {
    Track: {
      lessons: async (parent: { id: string; lessons?: unknown[] }) => {
        if (Array.isArray(parent.lessons)) {
          return parent.lessons;
        }
        return prisma.lesson.findMany({
          where: { trackId: parent.id, isPublished: true },
          orderBy: { orderIndex: "asc" },
        });
      },
      lessonCount: async (parent: { id: string; lessons?: unknown[] }) => {
        if (Array.isArray(parent.lessons)) {
          return parent.lessons.length;
        }
        return prisma.lesson.count({
          where: { trackId: parent.id, isPublished: true },
        });
      },
    },
    Query: {
      health: () => "ok",
      me: async () => {
        const user = await getServerSession();
        if (!user) return null;
        return {
          id: user.id,
          email: user.email,
          name: user.name,
          role: user.role,
        };
      },
      tracks: async (_parent, args: { search?: string | null }) => {
        const q = args.search?.trim();
        return prisma.track.findMany({
          where: {
            isPublished: true,
            ...(q
              ? {
                  OR: [
                    { title: { contains: q, mode: "insensitive" } },
                    { description: { contains: q, mode: "insensitive" } },
                  ],
                }
              : {}),
          },
          orderBy: { orderIndex: "asc" },
        });
      },
      track: async (_parent, args: { slug: string }) => {
        return prisma.track.findFirst({
          where: { slug: args.slug, isPublished: true },
        });
      },
      lessons: async (
        _parent,
        args: { trackSlug?: string | null; search?: string | null }
      ) => {
        const q = args.search?.trim();
        return prisma.lesson.findMany({
          where: {
            isPublished: true,
            ...(args.trackSlug
              ? { track: { slug: args.trackSlug, isPublished: true } }
              : {}),
            ...(q
              ? {
                  OR: [
                    { title: { contains: q, mode: "insensitive" } },
                    { contentMd: { contains: q, mode: "insensitive" } },
                  ],
                }
              : {}),
          },
          orderBy: { orderIndex: "asc" },
        });
      },
      revisionItems: async (
        _parent,
        args: {
          section?: string | null;
          search?: string | null;
          limit?: number | null;
        }
      ) => {
        const q = args.search?.trim();
        const take = args.limit ? Math.min(Math.max(args.limit, 1), 100) : 50;
        return prisma.revisionItem.findMany({
          where: {
            ...(args.section ? { section: args.section } : {}),
            ...(q
              ? {
                  OR: [
                    { concept: { contains: q, mode: "insensitive" } },
                    { definition: { contains: q, mode: "insensitive" } },
                  ],
                }
              : {}),
          },
          orderBy: { orderIndex: "asc" },
          take,
        });
      },
      interviewQuestions: async (
        _parent,
        args: {
          category?: string | null;
          difficulty?: "FOUNDATIONAL" | "SENIOR" | "LEAD" | null;
          search?: string | null;
          limit?: number | null;
        }
      ) => {
        const q = args.search?.trim();
        const take = args.limit ? Math.min(Math.max(args.limit, 1), 100) : 50;
        return prisma.interviewQuestion.findMany({
          where: {
            ...(args.category ? { category: args.category } : {}),
            ...(args.difficulty ? { difficulty: args.difficulty } : {}),
            ...(q
              ? {
                  OR: [
                    { question: { contains: q, mode: "insensitive" } },
                    { answerMd: { contains: q, mode: "insensitive" } },
                  ],
                }
              : {}),
          },
          orderBy: { orderIndex: "asc" },
          take,
        });
      },
    },
    Mutation: {
      toggleLessonProgress: async (
        _parent,
        args: { lessonId: string; completed: boolean }
      ) => {
        const user = await getServerSession();
        if (!user) {
          throw new GraphQLError("Authentication required", {
            extensions: { code: "UNAUTHENTICATED" },
          });
        }

        const lesson = await prisma.lesson.findUnique({
          where: { id: args.lessonId },
          select: { id: true },
        });
        if (!lesson) {
          throw new GraphQLError("Lesson not found", {
            extensions: { code: "NOT_FOUND" },
          });
        }

        const progress = await prisma.userProgress.upsert({
          where: {
            userId_lessonId: {
              userId: user.id,
              lessonId: args.lessonId,
            },
          },
          create: {
            userId: user.id,
            lessonId: args.lessonId,
            completedAt: args.completed ? new Date() : null,
          },
          update: {
            completedAt: args.completed ? new Date() : null,
          },
        });

        return {
          id: progress.id,
          lessonId: progress.lessonId,
          completedAt: progress.completedAt
            ? progress.completedAt.toISOString()
            : null,
        };
      },
      createInterviewQuestion: async (
        _parent,
        args: { input: z.infer<typeof CreateQuestionInputSchema> }
      ) => {
        const user = await getServerSession();
        if (!user) {
          throw new GraphQLError("Authentication required", {
            extensions: { code: "UNAUTHENTICATED" },
          });
        }
        if (user.role !== "ADMIN") {
          throw new GraphQLError("Admin access required", {
            extensions: { code: "FORBIDDEN" },
          });
        }

        const parsed = CreateQuestionInputSchema.safeParse(args.input);
        if (!parsed.success) {
          throw new GraphQLError(
            parsed.error.issues[0]?.message ?? "Invalid input",
            {
              extensions: { code: "BAD_USER_INPUT" },
            }
          );
        }

        return prisma.interviewQuestion.create({
          data: {
            category: parsed.data.category,
            difficulty: parsed.data.difficulty,
            question: parsed.data.question,
            answerMd: parsed.data.answerMd,
            followUpTip: parsed.data.followUpTip ?? null,
            codeExample: parsed.data.codeExample ?? null,
          },
        });
      },
      deleteInterviewQuestion: async (_parent, args: { id: string }) => {
        const user = await getServerSession();
        if (!user) {
          throw new GraphQLError("Authentication required", {
            extensions: { code: "UNAUTHENTICATED" },
          });
        }
        if (user.role !== "ADMIN") {
          throw new GraphQLError("Admin access required", {
            extensions: { code: "FORBIDDEN" },
          });
        }

        const existing = await prisma.interviewQuestion.findUnique({
          where: { id: args.id },
          select: { id: true },
        });
        if (!existing) {
          throw new GraphQLError("Interview question not found", {
            extensions: { code: "NOT_FOUND" },
          });
        }

        await prisma.interviewQuestion.delete({ where: { id: args.id } });
        return true;
      },
    },
  },
});
