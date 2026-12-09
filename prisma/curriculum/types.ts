export interface SeedQuizQuestion {
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface SeedQuiz {
  title: string;
  questions: SeedQuizQuestion[];
}

export interface SeedLesson {
  slug: string;
  title: string;
  orderIndex: number;
  isPublished: boolean;
  contentMd: string;
  codeSnippet?: string;
  quiz?: SeedQuiz;
}

export interface SeedTrack {
  slug: string;
  title: string;
  description: string;
  orderIndex: number;
  isPublished: boolean;
  lessons: SeedLesson[];
}
