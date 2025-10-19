import { useLocation } from "wouter";
import { LoginForm } from "@/components/LoginForm";
import { Participant } from "@shared/schema";

export default function LoginPage() {
  const [, setLocation] = useLocation();

  const handleLogin = (participant: Participant) => {
    localStorage.setItem("participant", JSON.stringify(participant));
    setLocation("/quiz");
  };

  return <LoginForm onLogin={handleLogin} />;
}
