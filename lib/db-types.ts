import type { PaperShift } from "@/lib/shifts";

// Row shapes of the MySQL tables in db/migrations. Column names match these fields exactly.
// TINYINT(1) arrives as boolean, JSON columns arrive parsed, DATETIME arrives as Date (see lib/db.ts).

export type QuestionSection = "GA" | "CORE";
export type QuestionType = "MCQ" | "MSQ" | "NAT";
export type Difficulty = "EASY" | "MEDIUM" | "HARD";
export type AttemptKind = "PAPER" | "PRACTICE" | "MOCK";
export type AttemptStatus = "IN_PROGRESS" | "SUBMITTED";

export interface Branch {
  id: string;
  code: string;
  name: string;
  order: number;
  isActive: boolean;
}

export interface User {
  id: string;
  phone: string;
  name: string | null;
  selectedBranchId: string | null;
  createdAt: Date;
  updatedAt: Date;
}

export interface OtpRequest {
  id: string;
  phone: string;
  codeHash: string;
  expiresAt: Date;
  attempts: number;
  consumedAt: Date | null;
  createdAt: Date;
}

export interface AdminUser {
  id: string;
  email: string;
  name: string;
  passwordHash: string;
  createdAt: Date;
}

export interface Paper {
  id: string;
  branchId: string;
  year: number;
  shift: PaperShift;
  totalQuestions: number;
  totalMarks: number;
  durationMin: number;
  isPublished: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface Question {
  id: string;
  paperId: string;
  number: number;
  section: QuestionSection;
  type: QuestionType;
  marks: number;
  negativeMarks: number;
  text: string;
  imageUrl: string | null;
  options: string[];
  /** Figure URL per option (aligned with `options`), or null when no option has a figure. */
  optionImages: (string | null)[] | null;
  correctOptions: string[];
  natMin: number | null;
  natMax: number | null;
  solution: string | null;
  topicId: string | null;
  createdAt: Date;
  updatedAt: Date;
}

export interface Course {
  id: string;
  branchId: string;
  examYear: number;
  title: string;
  /** Price in paise (100 paise = ₹1). 0 means free. */
  price: number;
  isPublished: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface CourseSection {
  id: string;
  courseId: string;
  name: string;
  order: number;
}

export interface Subject {
  id: string;
  sectionId: string;
  name: string;
  order: number;
}

export interface Topic {
  id: string;
  subjectId: string;
  name: string;
  group: string | null;
  order: number;
  isPublished: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface Lesson {
  id: string;
  topicId: string;
  blocks: unknown;
  updatedAt: Date;
}

export interface PracticeMcq {
  id: string;
  topicId: string;
  difficulty: Difficulty;
  order: number;
  text: string;
  imageUrl: string | null;
  options: string[];
  correctOption: string;
  explanation: string;
  tag: string | null;
  createdAt: Date;
  updatedAt: Date;
}

export interface Attempt {
  id: string;
  userId: string;
  kind: AttemptKind;
  status: AttemptStatus;
  paperId: string | null;
  mockTestId: string | null;
  topicId: string | null;
  title: string | null;
  score: number;
  maxScore: number;
  correctCount: number;
  wrongCount: number;
  skippedCount: number;
  timeTakenSec: number;
  startedAt: Date;
  submittedAt: Date | null;
}

export interface AttemptAnswer {
  id: string;
  attemptId: string;
  questionId: string | null;
  practiceMcqId: string | null;
  selectedOptions: string[];
  natValue: number | null;
  isCorrect: boolean | null;
  marksAwarded: number;
  timeTakenSec: number | null;
  answeredAt: Date;
}

export interface Bookmark {
  id: string;
  userId: string;
  questionId: string | null;
  practiceMcqId: string | null;
  createdAt: Date;
}
