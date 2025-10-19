import { Timer } from "../Timer";

export default function TimerExample() {
  return (
    <div className="p-8 bg-background">
      <div className="max-w-sm">
        <Timer 
          initialSeconds={1500} 
          onTimeUp={() => console.log("Time is up!")} 
        />
      </div>
    </div>
  );
}
