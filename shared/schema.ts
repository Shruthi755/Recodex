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
  registerNo: z.string().min(3, "Register number is required"),
});

export const quizResultSchema = z.object({
  name: z.string(),
  registerNo: z.string(),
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
