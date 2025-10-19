import { LucideBrain, Shuffle, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface PowerCardProps {
  type: "hint" | "swap" | "double";
  used: boolean;
  onUse: () => void;
  disabled?: boolean;
}

const cardConfig = {
  hint: {
    icon: LucideBrain,
    label: "HINT",
    description: "Reveal a clue",
    gradient: "from-purple-500 to-purple-600",
    bgColor: "bg-purple-500/10",
    borderColor: "border-purple-500/30",
    glowColor: "shadow-purple-500/30",
  },
  swap: {
    icon: Shuffle,
    label: "SWAP",
    description: "Skip question",
    gradient: "from-orange-500 to-orange-600",
    bgColor: "bg-orange-500/10",
    borderColor: "border-orange-500/30",
    glowColor: "shadow-orange-500/30",
  },
  double: {
    icon: Zap,
    label: "DOUBLE",
    description: "2x points",
    gradient: "from-amber-500 to-yellow-500",
    bgColor: "bg-amber-500/10",
    borderColor: "border-amber-500/30",
    glowColor: "shadow-amber-500/30",
  },
};

export function PowerCard({ type, used, onUse, disabled }: PowerCardProps) {
  const config = cardConfig[type];
  const Icon = config.icon;

  return (
    <Button
      onClick={onUse}
      disabled={used || disabled}
      variant="outline"
      data-testid={`button-powercard-${type}`}
      className={cn(
        "relative flex flex-col items-center justify-center h-28 w-full rounded-2xl border-2 transition-all",
        !used && !disabled && [
          config.bgColor,
          config.borderColor,
          "hover-elevate active-elevate-2",
          "hover:scale-105",
        ],
        used && "opacity-40 grayscale cursor-not-allowed",
        !used && !disabled && "animate-pulse-glow"
      )}
    >
      <Icon className={cn("h-8 w-8 mb-2", used ? "text-muted-foreground" : "")} />
      <span className="font-display font-semibold text-sm">{config.label}</span>
      <span className="text-xs text-muted-foreground mt-1">{config.description}</span>
      {used && (
        <div className="absolute inset-0 flex items-center justify-center bg-background/60 rounded-2xl">
          <span className="font-bold text-sm">USED</span>
        </div>
      )}
    </Button>
  );
}
