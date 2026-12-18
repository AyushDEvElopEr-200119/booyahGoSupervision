import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

/** Linear progress stepper: numbered nodes joined by a progress line. */
export function Stepper({ steps, current = 1 }: { steps: string[]; current?: number }) {
  return (
    <ol className="no-scrollbar flex items-center overflow-x-auto rounded-2xl border border-border bg-card px-4 py-3.5 shadow-card sm:px-6">
      {steps.map((label, i) => {
        const n = i + 1;
        const active = n === current;
        const done = n < current;
        return (
          <li key={label} className={cn("flex shrink-0 items-center", i < steps.length - 1 && "sm:flex-1")}>
            <span className="flex items-center gap-2.5">
              <span
                className={cn(
                  "flex size-8 items-center justify-center rounded-full border-2 text-[12.5px] font-bold transition-colors",
                  active && "border-brand bg-brand text-white shadow-[0_0_0_4px_rgba(26,176,236,0.28)]",
                  done && "border-lime-500 bg-lime-500 text-white",
                  !active && !done && "border-border bg-card text-muted-foreground",
                )}
              >
                {done ? <Check className="size-4" strokeWidth={3} /> : n}
              </span>
              <span
                className={cn(
                  "text-[13.5px] whitespace-nowrap",
                  active ? "font-semibold text-ink" : done ? "font-medium text-ink" : "font-medium text-muted-foreground",
                )}
              >
                {label}
              </span>
            </span>
            {i < steps.length - 1 ? (
              <span
                className={cn(
                  "mx-3 h-[2px] w-8 rounded-full sm:mx-4 sm:w-auto sm:flex-1",
                  done ? "bg-lime-500" : "bg-border",
                )}
              />
            ) : null}
          </li>
        );
      })}
    </ol>
  );
}
