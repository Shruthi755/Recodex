import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { participantSchema, type Participant } from "@shared/schema";
import { Code2, Trophy } from "lucide-react";

interface LoginFormProps {
  onLogin: (participant: Participant) => void;
}

export function LoginForm({ onLogin }: LoginFormProps) {
  const [name, setName] = useState("");
  const [registerNo, setRegisterNo] = useState("");
  const [errors, setErrors] = useState<{ name?: string; registerNo?: string }>({});

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const result = participantSchema.safeParse({ name, registerNo });
    
    if (!result.success) {
      const fieldErrors: { name?: string; registerNo?: string } = {};
      result.error.errors.forEach((err) => {
        if (err.path[0] === "name") fieldErrors.name = err.message;
        if (err.path[0] === "registerNo") fieldErrors.registerNo = err.message;
      });
      setErrors(fieldErrors);
      return;
    }
    
    setErrors({});
    onLogin(result.data);
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-gradient-to-br from-primary/10 via-background to-background">
      <Card className="w-full max-w-md p-8 space-y-6">
        <div className="text-center space-y-2">
          <div className="flex items-center justify-center gap-2 mb-4">
            <Code2 className="h-10 w-10 text-primary" />
            <Trophy className="h-10 w-10 text-amber-500" />
          </div>
          <h1 className="font-display text-5xl font-bold tracking-tight" data-testid="title-login">
            ALGO HUNT
          </h1>
          <p className="text-muted-foreground text-lg">RECODEX Coding Competition</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="name">Full Name</Label>
            <Input
              id="name"
              type="text"
              placeholder="John Doe"
              value={name}
              onChange={(e) => setName(e.target.value)}
              data-testid="input-name"
              className="h-12"
            />
            {errors.name && (
              <p className="text-sm text-destructive" data-testid="error-name">{errors.name}</p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="registerNo">Register Number</Label>
            <Input
              id="registerNo"
              type="text"
              placeholder="REG123456"
              value={registerNo}
              onChange={(e) => setRegisterNo(e.target.value)}
              data-testid="input-register-no"
              className="h-12 font-mono"
            />
            {errors.registerNo && (
              <p className="text-sm text-destructive" data-testid="error-register-no">{errors.registerNo}</p>
            )}
          </div>

          <Button
            type="submit"
            className="w-full h-12 text-base font-semibold"
            data-testid="button-start-quiz"
          >
            Start Quiz
          </Button>
        </form>

        <div className="text-center text-sm text-muted-foreground pt-4 border-t">
          <p>30 minutes • 10 questions • 3 power cards</p>
        </div>
      </Card>
    </div>
  );
}
