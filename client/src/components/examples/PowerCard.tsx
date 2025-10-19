import { PowerCard } from "../PowerCard";

export default function PowerCardExample() {
  return (
    <div className="p-8 bg-background">
      <div className="grid grid-cols-3 gap-4 max-w-2xl">
        <PowerCard type="hint" used={false} onUse={() => console.log("Hint used")} />
        <PowerCard type="swap" used={false} onUse={() => console.log("Swap used")} />
        <PowerCard type="double" used={true} onUse={() => console.log("Double used")} />
      </div>
    </div>
  );
}
