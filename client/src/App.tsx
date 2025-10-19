import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import LoginPage from "@/pages/login";
import QuizPage from "@/pages/quiz";
import ResultsPage from "@/pages/results";

function Router() {
  return (
    <Switch>
      <Route path="/" component={LoginPage} />
      <Route path="/quiz" component={QuizPage} />
      <Route path="/results" component={ResultsPage} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Router />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
