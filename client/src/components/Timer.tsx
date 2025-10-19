import { useEffect, useState } from "react";
import { Card } from "@/components/ui/card";
import { Clock } from "lucide-react";
import { cn } from "@/lib/utils";

interface TimerProps {
  initialSeconds: number;
  onTimeUp: () => void;
  paused?: boolean;
}

export function Timer({ initialSeconds, onTimeUp, paused = false }: TimerProps) {
  const [seconds, setSeconds] = useState(initialSeconds);

  useEffect(() => {
    if (paused) return;

    const interval = setInterval(() => {
      setSeconds((prev) => {
        if (prev <= 1) {
          clearInterval(interval);
          onTimeUp();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [onTimeUp, paused]);

  const minutes = Math.floor(seconds / 60);
  const secs = seconds % 60;
  const isWarning = seconds <= 300 && seconds > 120;
  const isCritical = seconds <= 120;

  return (
    <Card
      data-testid="timer-display"
      className={cn(
        "p-6 transition-all duration-300",
        isWarning && "border-warning animate-pulse",
        isCritical && "border-destructive animate-pulse-glow"
      )}
    >
      <div className="flex items-center gap-3">
        <Clock
          className={cn(
            "h-6 w-6",
            isCritical ? "text-destructive" : isWarning ? "text-warning" : "text-primary"
          )}
        />
        <div className="flex-1">
          <div className="text-xs text-muted-foreground mb-1">Time Remaining</div>
          <div
            className={cn(
              "font-mono text-3xl font-bold tracking-wider",
              isCritical ? "text-destructive" : isWarning ? "text-warning" : "text-foreground"
            )}
          >
            {minutes.toString().padStart(2, "0")}:{secs.toString().padStart(2, "0")}
          </div>
        </div>
      </div>
    </Card>
  );
}
