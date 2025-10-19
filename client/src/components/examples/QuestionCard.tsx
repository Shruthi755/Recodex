import { useState } from "react";
import { QuestionCard } from "../QuestionCard";

export default function QuestionCardExample() {
  const [selected, setSelected] = useState<string | null>(null);

  return (
    <div className="p-8 bg-background">
      <div className="max-w-3xl">
        <QuestionCard
          questionNumber={1}
          totalQuestions={10}
          question="A farmer must cross a river with a wolf, a goat, and a cabbage. The boat can only carry the farmer and one item. If left alone, the wolf will eat the goat, and the goat will eat the cabbage. Which algorithmic approach best models this problem?"
          options={["Backtracking", "Greedy Algorithm", "Depth-First Search", "Dynamic Programming"]}
          selectedOption={selected}
          onSelectOption={setSelected}
          hint="Think recursive choices and constraints - you need to explore different orderings and undo bad choices."
          showHint={false}
          doublePoints={false}
        />
      </div>
    </div>
  );
}
