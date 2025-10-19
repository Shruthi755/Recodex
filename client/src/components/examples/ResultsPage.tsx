import { ResultsPage } from "../ResultsPage";

export default function ResultsPageExample() {
  const mockResult = {
    name: "John Doe",
    registerNo: "REG123456",
    score: 130,
    hintUsed: true,
    swapUsed: false,
    doubleUsed: true,
    correctAnswers: 8,
    totalQuestions: 10,
    timeSpent: 1245,
  };

  return (
    <ResultsPage 
      result={mockResult} 
      onRestart={() => console.log("Restart quiz")} 
    />
  );
}
