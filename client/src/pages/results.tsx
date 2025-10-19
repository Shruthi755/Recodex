import { useEffect, useState } from "react";
import { useLocation } from "wouter";
import { ResultsPage } from "@/components/ResultsPage";
import { QuizResult } from "@shared/schema";

export default function ResultsPageWrapper() {
  const [, setLocation] = useLocation();
  const [result, setResult] = useState<QuizResult | null>(null);

  useEffect(() => {
    const storedResult = localStorage.getItem("quizResult");
    if (!storedResult) {
      setLocation("/");
      return;
    }
    setResult(JSON.parse(storedResult));
  }, [setLocation]);

  const handleRestart = () => {
    localStorage.removeItem("participant");
    localStorage.removeItem("quizResult");
    setLocation("/");
  };

  if (!result) return null;

  return <ResultsPage result={result} onRestart={handleRestart} />;
}
