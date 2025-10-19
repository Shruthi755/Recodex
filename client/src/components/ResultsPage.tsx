import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Trophy, CheckCircle2, Clock, Zap, Shuffle, LucideBrain } from "lucide-react";
import { QuizResult } from "@shared/schema";
import { cn } from "@/lib/utils";

interface ResultsPageProps {
  result: QuizResult;
  onRestart?: () => void;
}

export function ResultsPage({ result, onRestart }: ResultsPageProps) {
  const percentage = (result.correctAnswers / result.totalQuestions) * 100;
  const grade = percentage >= 80 ? "Excellent" : percentage >= 60 ? "Good" : percentage >= 40 ? "Fair" : "Keep Practicing";
  const gradeColor = percentage >= 80 ? "text-success" : percentage >= 60 ? "text-primary" : percentage >= 40 ? "text-warning" : "text-destructive";

  const minutes = Math.floor(result.timeSpent / 60);
  const seconds = result.timeSpent % 60;

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-gradient-to-br from-primary/10 via-background to-background">
      <Card className="w-full max-w-2xl p-8 space-y-6">
        <div className="text-center space-y-4">
          <div className="flex justify-center">
            <div className={cn(
              "relative",
              percentage >= 80 && "animate-pulse-glow"
            )}>
              <Trophy className={cn("h-20 w-20", gradeColor)} />
            </div>
          </div>
          
          <h1 className="font-display text-4xl font-bold" data-testid="title-results">
            Quiz Completed!
          </h1>
          
          <div className="space-y-1">
            <p className="text-muted-foreground text-lg">
              Great job, <span className="font-semibold text-foreground">{result.name}</span>!
            </p>
            <p className="text-sm text-muted-foreground">{result.email}</p>
          </div>
        </div>

        <div className="flex items-center justify-center gap-8 py-6">
          <div className="text-center">
            <div className="font-mono text-6xl font-bold text-primary" data-testid="score-display">
              {result.score}
            </div>
            <p className="text-sm text-muted-foreground mt-2">Total Points</p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <Card className="p-4 bg-card/50">
            <div className="flex items-center gap-3">
              <CheckCircle2 className="h-8 w-8 text-success" />
              <div>
                <div className="font-mono text-2xl font-bold" data-testid="correct-answers">
                  {result.correctAnswers}/{result.totalQuestions}
                </div>
                <p className="text-sm text-muted-foreground">Correct</p>
              </div>
            </div>
          </Card>

          <Card className="p-4 bg-card/50">
            <div className="flex items-center gap-3">
              <Clock className="h-8 w-8 text-primary" />
              <div>
                <div className="font-mono text-2xl font-bold" data-testid="time-spent">
                  {minutes}:{seconds.toString().padStart(2, "0")}
                </div>
                <p className="text-sm text-muted-foreground">Time Used</p>
              </div>
            </div>
          </Card>
        </div>

        <div className="space-y-3">
          <h3 className="font-semibold text-sm text-muted-foreground">Power Cards Used</h3>
          <div className="grid grid-cols-3 gap-3">
            <Badge 
              variant={result.hintUsed ? "default" : "secondary"} 
              className={cn("py-3 justify-center", result.hintUsed && "bg-purple-500 hover:bg-purple-600")}
              data-testid="badge-hint-used"
            >
              <LucideBrain className="h-4 w-4 mr-2" />
              Hint
            </Badge>
            <Badge 
              variant={result.swapUsed ? "default" : "secondary"} 
              className={cn("py-3 justify-center", result.swapUsed && "bg-orange-500 hover:bg-orange-600")}
              data-testid="badge-swap-used"
            >
              <Shuffle className="h-4 w-4 mr-2" />
              Swap
            </Badge>
            <Badge 
              variant={result.doubleUsed ? "default" : "secondary"} 
              className={cn("py-3 justify-center", result.doubleUsed && "bg-amber-500 hover:bg-amber-600")}
              data-testid="badge-double-used"
            >
              <Zap className="h-4 w-4 mr-2" />
              Double
            </Badge>
          </div>
        </div>

        <div className="pt-6 border-t">
          <div className="text-center mb-4">
            <Badge variant="outline" className={cn("text-lg py-2 px-4", gradeColor)}>
              {grade}
            </Badge>
          </div>
          <p className="text-center text-sm text-muted-foreground mb-6">
            Your results have been saved. Thank you for participating in ALGO HUNT!
          </p>
          
          {onRestart && (
            <Button 
              onClick={onRestart} 
              variant="outline" 
              className="w-full"
              data-testid="button-restart"
            >
              Take Another Quiz
            </Button>
          )}
        </div>
      </Card>
    </div>
  );
}
