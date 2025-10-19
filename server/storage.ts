import { type QuizResult, type InsertQuizResult } from "@shared/schema";

// Storage interface for quiz results
export interface IStorage {
  saveQuizResult(result: InsertQuizResult): Promise<QuizResult>;
}

export class MemStorage implements IStorage {
  private results: QuizResult[] = [];

  async saveQuizResult(result: InsertQuizResult): Promise<QuizResult> {
    const quizResult: QuizResult = { ...result };
    this.results.push(quizResult);
    return quizResult;
  }
}

export const storage = new MemStorage();
