import { Check } from "lucide-react";

const STEPS = ["Check Availability", "Event Details", "Services", "Summary", "Payment"];

export default function BookingSteps({ current }) {
  return (
    <div className="flex items-center gap-2 sm:gap-3 overflow-x-auto pb-1">
      {STEPS.map((s, i) => {
        const state = i < current ? "done" : i === current ? "active" : "todo";
        return (
          <div key={s} className="flex items-center gap-2 sm:gap-3 shrink-0">
            <div
              className={`flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium ${
                state === "active"
                  ? "bg-forest text-cream"
                  : state === "done"
                  ? "bg-forest-soft text-forest"
                  : "bg-cream-deep text-ink/40"
              }`}
            >
              <span className={`flex h-5 w-5 items-center justify-center rounded-full text-[11px] ${
                state === "active" ? "bg-cream text-forest" : state === "done" ? "bg-forest text-cream" : "bg-white text-ink/40"
              }`}>
                {state === "done" ? <Check size={12} /> : i + 1}
              </span>
              {s}
            </div>
            {i < STEPS.length - 1 && <span className="h-px w-4 sm:w-8 bg-cream-line" />}
          </div>
        );
      })}
    </div>
  );
}
