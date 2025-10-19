import { z } from "zod";

export const questionSchema = z.object({
  id: z.number(),
  question: z.string(),
  options: z.array(z.string()).length(4),
  answer: z.string(),
  hint: z.string(),
});

export const participantSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  phoneNumber: z.string().regex(/^\d{10}$/, "Phone number must be 10 digits"),
  email: z.string().email("Invalid email address"),
  collegeName: z.string().min(2, "College name is required"),
  yearOfStudy: z.string().min(1, "Year of study is required"),
});

export const quizResultSchema = z.object({
  name: z.string(),
  phoneNumber: z.string(),
  email: z.string(),
  collegeName: z.string(),
  yearOfStudy: z.string(),
  score: z.number(),
  hintUsed: z.boolean(),
  swapUsed: z.boolean(),
  doubleUsed: z.boolean(),
  correctAnswers: z.number(),
  totalQuestions: z.number(),
  timeSpent: z.number(),
});

export type Question = z.infer<typeof questionSchema>;
export type Participant = z.infer<typeof participantSchema>;
export type QuizResult = z.infer<typeof quizResultSchema>;

export const insertQuizResultSchema = quizResultSchema;
export type InsertQuizResult = z.infer<typeof insertQuizResultSchema>;
