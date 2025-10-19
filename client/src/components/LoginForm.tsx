import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { participantSchema, type Participant } from "@shared/schema";
import { Code2, Trophy } from "lucide-react";

interface LoginFormProps {
  onLogin: (participant: Participant) => void;
}

export function LoginForm({ onLogin }: LoginFormProps) {
  const [formData, setFormData] = useState({
    name: "",
    phoneNumber: "",
    email: "",
    collegeName: "",
    yearOfStudy: "",
  });
  const [errors, setErrors] = useState<Partial<Record<keyof Participant, string>>>({});

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const result = participantSchema.safeParse(formData);
    
    if (!result.success) {
      const fieldErrors: Partial<Record<keyof Participant, string>> = {};
      result.error.errors.forEach((err) => {
        const field = err.path[0] as keyof Participant;
        fieldErrors[field] = err.message;
      });
      setErrors(fieldErrors);
      return;
    }
    
    setErrors({});
    onLogin(result.data);
  };

  const updateField = (field: keyof Participant, value: string) => {
    setFormData({ ...formData, [field]: value });
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-gradient-to-br from-primary/10 via-background to-background">
      <Card className="w-full max-w-lg p-8 space-y-6">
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
              value={formData.name}
              onChange={(e) => updateField("name", e.target.value)}
              data-testid="input-name"
              className="h-12"
            />
            {errors.name && (
              <p className="text-sm text-destructive" data-testid="error-name">{errors.name}</p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="phoneNumber">Phone Number</Label>
            <Input
              id="phoneNumber"
              type="tel"
              placeholder="9876543210"
              value={formData.phoneNumber}
              onChange={(e) => updateField("phoneNumber", e.target.value.replace(/\D/g, ""))}
              data-testid="input-phone"
              className="h-12 font-mono"
              maxLength={10}
            />
            {errors.phoneNumber && (
              <p className="text-sm text-destructive" data-testid="error-phone">{errors.phoneNumber}</p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="email">Email Address</Label>
            <Input
              id="email"
              type="email"
              placeholder="johndoe@example.com"
              value={formData.email}
              onChange={(e) => updateField("email", e.target.value)}
              data-testid="input-email"
              className="h-12"
            />
            {errors.email && (
              <p className="text-sm text-destructive" data-testid="error-email">{errors.email}</p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="collegeName">College Name</Label>
            <Input
              id="collegeName"
              type="text"
              placeholder="ABC University"
              value={formData.collegeName}
              onChange={(e) => updateField("collegeName", e.target.value)}
              data-testid="input-college"
              className="h-12"
            />
            {errors.collegeName && (
              <p className="text-sm text-destructive" data-testid="error-college">{errors.collegeName}</p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="yearOfStudy">Year of Study</Label>
            <Select 
              value={formData.yearOfStudy} 
              onValueChange={(value) => updateField("yearOfStudy", value)}
            >
              <SelectTrigger className="h-12" data-testid="select-year">
                <SelectValue placeholder="Select year" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="1">1st Year</SelectItem>
                <SelectItem value="2">2nd Year</SelectItem>
                <SelectItem value="3">3rd Year</SelectItem>
                <SelectItem value="4">4th Year</SelectItem>
                <SelectItem value="5">5th Year</SelectItem>
              </SelectContent>
            </Select>
            {errors.yearOfStudy && (
              <p className="text-sm text-destructive" data-testid="error-year">{errors.yearOfStudy}</p>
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
          <p>30 minutes • 15 questions • 3 power cards</p>
        </div>
      </Card>
    </div>
  );
}
