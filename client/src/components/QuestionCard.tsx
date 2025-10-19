import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { CheckCircle2, XCircle } from "lucide-react";

interface QuestionCardProps {
  questionNumber: number;
  totalQuestions: number;
  question: string;
  options: string[];
  selectedOption: string | null;
  onSelectOption: (option: string) => void;
  showResult?: boolean;
  correctAnswer?: string;
  hint?: string;
  showHint?: boolean;
  doublePoints?: boolean;
}

export function QuestionCard({
  questionNumber,
  totalQuestions,
  question,
  options,
  selectedOption,
  onSelectOption,
  showResult = false,
  correctAnswer,
  hint,
  showHint = false,
  doublePoints = false,
}: QuestionCardProps) {
  const optionLabels = ["A", "B", "C", "D"];

  return (
    <Card className="p-8 relative" data-testid="question-card">
      <div className="flex items-center justify-between mb-6">
        <Badge variant="secondary" className="text-sm font-mono" data-testid="question-number">
          Question {questionNumber} / {totalQuestions}
        </Badge>
        {doublePoints && (
          <Badge className="bg-amber-500 hover:bg-amber-600 text-white" data-testid="badge-double-points">
            2x POINTS
          </Badge>
        )}
      </div>

      <h2 className="text-xl font-medium leading-relaxed mb-6" data-testid="question-text">
        {question}
      </h2>

      {showHint && hint && (
        <div className="mb-6 p-4 bg-purple-500/10 border border-purple-500/30 rounded-xl" data-testid="hint-display">
          <div className="flex items-start gap-2">
            <Badge className="bg-purple-500 hover:bg-purple-600 text-white shrink-0">HINT</Badge>
            <p className="text-sm text-muted-foreground mt-0.5">{hint}</p>
          </div>
        </div>
      )}

      <div className="space-y-3">
        {options.map((option, index) => {
          const isSelected = selectedOption === option;
          const isCorrect = showResult && option === correctAnswer;
          const isWrong = showResult && isSelected && option !== correctAnswer;

          return (
            <Button
              key={index}
              onClick={() => !showResult && onSelectOption(option)}
              variant="outline"
              disabled={showResult}
              data-testid={`option-${optionLabels[index]}`}
              className={cn(
                "w-full h-auto p-6 text-left justify-start font-normal text-base hover-elevate active-elevate-2",
                isSelected && !showResult && "border-primary bg-primary/10 border-2",
                isCorrect && "border-success bg-success/10 border-2",
                isWrong && "border-destructive bg-destructive/10 border-2"
              )}
            >
              <span className="flex items-center gap-4 w-full">
                <Badge
                  variant={isSelected && !showResult ? "default" : "secondary"}
                  className={cn(
                    "shrink-0 w-8 h-8 flex items-center justify-center font-semibold",
                    isCorrect && "bg-success hover:bg-success",
                    isWrong && "bg-destructive hover:bg-destructive"
                  )}
                >
                  {optionLabels[index]}
                </Badge>
                <span className="flex-1">{option}</span>
                {isCorrect && <CheckCircle2 className="h-5 w-5 text-success shrink-0" />}
                {isWrong && <XCircle className="h-5 w-5 text-destructive shrink-0" />}
              </span>
            </Button>
          );
        })}
      </div>
    </Card>
  );
}
