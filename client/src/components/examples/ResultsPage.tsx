import { ResultsPage } from "../ResultsPage";

export default function ResultsPageExample() {
  const mockResult = {
    name: "John Doe",
    phoneNumber: "9876543210",
    email: "john@example.com",
    collegeName: "ABC University",
    yearOfStudy: "3",
    score: 130,
    hintUsed: true,
    swapUsed: false,
    doubleUsed: true,
    correctAnswers: 12,
    totalQuestions: 15,
    timeSpent: 1245,
  };

  return (
    <ResultsPage 
      result={mockResult} 
      onRestart={() => console.log("Restart quiz")} 
    />
  );
}
