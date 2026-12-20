import { Minus, Plus } from "lucide-react";
import { MAX_QUANTITY_PER_ITEM } from "@/lib/shipping";

export default function QuantityStepper({ value, onChange, label = "Quantity", tone = "dark" }) {
  const border = tone === "light" ? "border-ink/30" : "border-line";

  return (
    <div className={`inline-flex items-center border ${border}`} role="group" aria-label={label}>
      <button
        type="button"
        onClick={() => onChange(value - 1)}
        disabled={value <= 1}
        aria-label="Decrease quantity"
        className="flex h-10 w-10 items-center justify-center transition-colors hover:bg-accent hover:text-ink disabled:cursor-not-allowed disabled:opacity-30 disabled:hover:bg-transparent"
      >
        <Minus className="h-4 w-4" />
      </button>
      <span className="w-10 text-center text-sm font-bold" aria-live="polite">
        {value}
      </span>
      <button
        type="button"
        onClick={() => onChange(value + 1)}
        disabled={value >= MAX_QUANTITY_PER_ITEM}
        aria-label="Increase quantity"
        className="flex h-10 w-10 items-center justify-center transition-colors hover:bg-accent hover:text-ink disabled:cursor-not-allowed disabled:opacity-30 disabled:hover:bg-transparent"
      >
        <Plus className="h-4 w-4" />
      </button>
    </div>
  );
}
