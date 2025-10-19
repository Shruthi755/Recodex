import { useState, useEffect } from "react";
import { useLocation } from "wouter";
import { QuestionCard } from "@/components/QuestionCard";
import { PowerCard } from "@/components/PowerCard";
import { Timer } from "@/components/Timer";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { questions } from "@shared/questions";
import { Participant, QuizResult, participantSchema } from "@shared/schema";
import { ChevronRight } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const QUIZ_TIME = 1800;

export default function QuizPage() {
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [answers, setAnswers] = useState<{ [key: number]: string }>({});
  const [score, setScore] = useState(0);
  const [correctCount, setCorrectCount] = useState(0);
  
  const [hintUsed, setHintUsed] = useState(false);
  const [swapUsed, setSwapUsed] = useState(false);
  const [doubleUsed, setDoubleUsed] = useState(false);
  
  const [showHint, setShowHint] = useState(false);
  const [doubleActive, setDoubleActive] = useState(false);
  const [startTime] = useState(Date.now());
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    const participantData = localStorage.getItem("participant");
    if (!participantData) {
      toast({
        title: "Session Error",
        description: "Please log in to start the quiz.",
        variant: "destructive",
      });
      setLocation("/");
      return;
    }

    try {
      const participant = JSON.parse(participantData);
      const validation = participantSchema.safeParse(participant);
      
      if (!validation.success) {
        toast({
          title: "Invalid Session",
          description: "Please log in again to continue.",
          variant: "destructive",
        });
        localStorage.removeItem("participant");
        setLocation("/");
      }
    } catch (error) {
      toast({
        title: "Session Error",
        description: "Please log in to start the quiz.",
        variant: "destructive",
      });
      localStorage.removeItem("participant");
      setLocation("/");
    }
  }, [setLocation, toast]);

  const currentQuestion = questions[currentIndex];

  const handleUseHint = () => {
    if (!hintUsed) {
      setHintUsed(true);
      setShowHint(true);
    }
  };

  const handleUseSwap = () => {
    if (!swapUsed) {
      setSwapUsed(true);
      handleNext();
    }
  };

  const handleUseDouble = () => {
    if (!doubleUsed) {
      setDoubleUsed(true);
      setDoubleActive(true);
    }
  };

  const handleNext = () => {
    if (selectedOption) {
      setAnswers({ ...answers, [currentQuestion.id]: selectedOption });
      
      const isCorrect = selectedOption === currentQuestion.answer;
      if (isCorrect) {
        const points = doubleActive ? 20 : 10;
        setScore(score + points);
        setCorrectCount(correctCount + 1);
      }
    }
    
    setDoubleActive(false);
    setShowHint(false);
    setSelectedOption(null);
    
    if (currentIndex < questions.length - 1) {
      setCurrentIndex(currentIndex + 1);
    } else {
      finishQuiz();
    }
  };

  const finishQuiz = async () => {
    if (isSubmitting) return;
    
    setIsSubmitting(true);

    // Validate participant data exists
    const participantData = localStorage.getItem("participant");
    if (!participantData) {
      toast({
        title: "Session Error",
        description: "Your session has expired. Please log in again.",
        variant: "destructive",
      });
      setIsSubmitting(false);
      setLocation("/");
      return;
    }

    let participant: Participant;
    try {
      participant = JSON.parse(participantData);
      
      // Validate participant data structure
      const validation = participantSchema.safeParse(participant);
      if (!validation.success) {
        toast({
          title: "Invalid Session Data",
          description: "Please log in again to submit your quiz.",
          variant: "destructive",
        });
        localStorage.removeItem("participant");
        setIsSubmitting(false);
        setLocation("/");
        return;
      }
      
      participant = validation.data;
    } catch (error) {
      toast({
        title: "Session Error",
        description: "Unable to read your session data. Please log in again.",
        variant: "destructive",
      });
      localStorage.removeItem("participant");
      setIsSubmitting(false);
      setLocation("/");
      return;
    }

    const timeSpent = Math.floor((Date.now() - startTime) / 1000);
    
    const result: QuizResult = {
      name: participant.name,
      phoneNumber: participant.phoneNumber,
      email: participant.email,
      collegeName: participant.collegeName,
      yearOfStudy: participant.yearOfStudy,
      score,
      hintUsed,
      swapUsed,
      doubleUsed,
      correctAnswers: correctCount,
      totalQuestions: questions.length,
      timeSpent,
    };
    
    try {
      // Submit to backend API
      const response = await fetch('/api/quiz/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(result),
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({ error: 'Unknown error' }));
        throw new Error(errorData.error || 'Failed to submit quiz results');
      }

      // Also save to localStorage as backup
      localStorage.setItem("quizResult", JSON.stringify(result));
      
      toast({
        title: "Quiz Submitted!",
        description: "Your results have been saved successfully.",
      });
      
      setLocation("/results");
    } catch (error) {
      console.error('Error submitting quiz:', error);
      
      toast({
        title: "Submission Error",
        description: "Your results were saved locally. Please contact support.",
        variant: "destructive",
      });
      
      // Save to localStorage as fallback
      localStorage.setItem("quizResult", JSON.stringify(result));
      setLocation("/results");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-background p-4 md:p-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            <QuestionCard
              questionNumber={currentIndex + 1}
              totalQuestions={questions.length}
              question={currentQuestion.question}
              options={currentQuestion.options}
              selectedOption={selectedOption}
              onSelectOption={setSelectedOption}
              hint={currentQuestion.hint}
              showHint={showHint}
              doublePoints={doubleActive}
            />
            
            <div className="flex justify-end">
              <Button
                onClick={handleNext}
                size="lg"
                className="min-w-32"
                data-testid="button-next"
                disabled={isSubmitting}
              >
                {isSubmitting ? "Submitting..." : currentIndex < questions.length - 1 ? "Next" : "Finish"}
                <ChevronRight className="ml-2 h-4 w-4" />
              </Button>
            </div>
          </div>

          <div className="space-y-6">
            <Timer
              initialSeconds={QUIZ_TIME}
              onTimeUp={finishQuiz}
              paused={isSubmitting}
            />

            <Card className="p-6">
              <h3 className="font-display font-semibold mb-4" data-testid="title-power-cards">
                Power Cards
              </h3>
              <div className="space-y-3">
                <PowerCard type="hint" used={hintUsed} onUse={handleUseHint} disabled={isSubmitting} />
                <PowerCard type="swap" used={swapUsed} onUse={handleUseSwap} disabled={isSubmitting} />
                <PowerCard type="double" used={doubleUsed} onUse={handleUseDouble} disabled={isSubmitting} />
              </div>
            </Card>

            <Card className="p-6" data-testid="score-tracker">
              <div className="text-center">
                <div className="text-sm text-muted-foreground mb-2">Current Score</div>
                <div className="font-mono text-4xl font-bold text-primary">{score}</div>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
