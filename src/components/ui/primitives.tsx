import type { ButtonHTMLAttributes, InputHTMLAttributes, ReactNode } from "react";
import { Check, ChevronDown, Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";

/* ------------------------------------------------------------------ Button */

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "outline" | "link" | "ghost" | "lime";
  size?: "lg" | "md" | "sm";
  loading?: boolean;
  icon?: ReactNode;
};

export function Button({
  variant = "primary",
  size = "md",
  loading,
  icon,
  className,
  children,
  disabled,
  ...rest
}: ButtonProps) {
  return (
    <button
      {...rest}
      disabled={disabled || loading}
      className={cn(
        "group/btn inline-flex items-center justify-center gap-2 rounded-lg font-semibold tracking-[-0.005em] transition-[background-color,transform,box-shadow,color] duration-200 ease-out",
        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand",
        "disabled:cursor-not-allowed disabled:opacity-50",
        size === "lg" && "h-[52px] px-7 text-[15px]",
        size === "md" && "h-11 px-5 text-[14px]",
        size === "sm" && "h-9 px-4 text-[13px]",
        variant === "primary" &&
          "bg-brand text-white shadow-[0_1px_2px_rgba(20,20,20,0.12)] hover:bg-brand-2 active:scale-[0.98] [&_svg]:transition-transform hover:[&_svg]:translate-x-0.5",
        variant === "lime" &&
          "bg-brand text-white shadow-[0_8px_20px_-8px_rgba(20,20,20,0.65)] hover:bg-brand-2 active:scale-[0.98]",
        variant === "outline" &&
          "border border-border bg-card text-ink hover:border-brand-200 hover:bg-brand-50 hover:text-brand",
        variant === "ghost" && "text-secondary-foreground hover:bg-muted hover:text-ink",
        variant === "link" &&
          "h-auto rounded-none px-0 font-semibold text-brand underline decoration-brand-200 decoration-2 underline-offset-4 hover:decoration-brand",
        className,
      )}
    >
      {loading ? <Loader2 className="size-4 animate-spin" /> : null}
      {children}
      {!loading && icon}
    </button>
  );
}

/* ------------------------------------------------------------------- Card */

export function Card({
  className,
  children,
  ...rest
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      {...rest}
      className={cn("rounded-2xl border border-border bg-card card-hover", className)}
    >
      {children}
    </div>
  );
}

/* ---------------------------------------------------------------- Section */

export function SectionTitle({
  eyebrow,
  title,
  action,
  className,
}: {
  eyebrow?: string;
  title: ReactNode;
  action?: ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("flex items-end justify-between gap-3", className)}>
      <div className="min-w-0">
        {eyebrow ? <p className="eyebrow mb-1 text-muted-foreground">{eyebrow}</p> : null}
        <h2 className="truncate font-display text-[17px] font-semibold text-ink">{title}</h2>
      </div>
      {action}
    </div>
  );
}

/* ------------------------------------------------------------------ Input */

export function TextInput({
  leading,
  className,
  invalid,
  ...rest
}: InputHTMLAttributes<HTMLInputElement> & {
  leading?: ReactNode;
  invalid?: boolean;
}) {
  return (
    <div
      className={cn(
        "flex h-12 items-center gap-3 rounded-lg border bg-card px-4 transition-[box-shadow,border-color] duration-150",
        invalid ? "border-destructive" : "border-border",
        "focus-within:border-brand focus-within:shadow-[0_0_0_4px_rgba(26,176,236,0.28)]",
        className,
      )}
    >
      {leading ? (
        <span className="text-muted-foreground [&>svg]:size-[18px]">{leading}</span>
      ) : null}
      <input
        {...rest}
        className="h-full w-full bg-transparent text-[15px] font-medium outline-none placeholder:font-normal placeholder:text-muted-foreground"
      />
    </div>
  );
}

export function Field({
  label,
  children,
  className,
  error,
}: {
  label: string;
  children: ReactNode;
  className?: string;
  error?: string;
}) {
  return (
    <label className={cn("block", className)}>
      <span className="mb-1.5 block text-[13px] font-semibold text-ink">{label}</span>
      {children}
      {error ? (
        <span className="mt-1.5 block text-xs font-medium text-destructive">{error}</span>
      ) : null}
    </label>
  );
}

const fieldBase =
  "h-12 w-full rounded-lg border bg-card px-3.5 text-[15px] font-medium outline-none transition-[box-shadow,border-color,background-color] duration-150 focus:border-brand focus:bg-card focus:shadow-[0_0_0_4px_rgba(26,176,236,0.28)]";

export function FormInput({
  invalid,
  className,
  ...rest
}: InputHTMLAttributes<HTMLInputElement> & { invalid?: boolean }) {
  return (
    <input
      {...rest}
      className={cn(fieldBase, invalid ? "border-destructive" : "border-border", className)}
    />
  );
}

export function Select({
  className,
  children,
  ...rest
}: React.SelectHTMLAttributes<HTMLSelectElement>) {
  return (
    <div className="relative">
      <select {...rest} className={cn(fieldBase, "appearance-none border-border pr-9", className)}>
        {children}
      </select>
      <ChevronDown className="pointer-events-none absolute top-1/2 right-3 size-4 -translate-y-1/2 text-secondary-foreground" />
    </div>
  );
}

/* --------------------------------------------------------------- Checkbox */

export function Checkbox({
  checked,
  onChange,
  label,
  className,
}: {
  checked: boolean;
  onChange: (next: boolean) => void;
  label: ReactNode;
  className?: string;
}) {
  return (
    <button
      type="button"
      role="checkbox"
      aria-checked={checked}
      onClick={() => onChange(!checked)}
      className={cn(
        "group inline-flex items-center gap-2.5 text-[14px] font-medium text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand",
        className,
      )}
    >
      <span
        className={cn(
          "flex size-5 shrink-0 items-center justify-center rounded-md border-[1.5px] transition-all duration-150",
          checked
            ? "border-brand bg-brand text-white"
            : "border-[#c3cddc] bg-card group-hover:border-brand",
        )}
      >
        {checked ? <Check className="size-3.5" strokeWidth={3.2} /> : null}
      </span>
      <span>{label}</span>
    </button>
  );
}

export function Radio({
  checked,
  onChange,
  label,
  sub,
}: {
  checked: boolean;
  onChange: () => void;
  label: ReactNode;
  sub?: ReactNode;
}) {
  return (
    <button
      type="button"
      role="radio"
      aria-checked={checked}
      onClick={onChange}
      className={cn(
        "flex w-full items-start gap-3 rounded-xl border px-3 py-2.5 text-left transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand",
        checked ? "border-brand bg-brand-50" : "border-transparent hover:bg-surface",
      )}
    >
      <span
        className={cn(
          "mt-0.5 flex size-[18px] shrink-0 items-center justify-center rounded-full border-[1.5px] transition-colors",
          checked ? "border-brand bg-brand" : "border-[#c3cddc]",
        )}
      >
        {checked ? <span className="size-1.5 rounded-full bg-white" /> : null}
      </span>
      <span className="text-[14px]">
        <span className="block font-semibold">{label}</span>
        {sub ? <span className="block text-xs text-muted-foreground">{sub}</span> : null}
      </span>
    </button>
  );
}

/* ------------------------------------------------------------------- Tabs */

export function PillTabs<T extends string>({
  options,
  value,
  onChange,
  style = "solid",
  className,
}: {
  options: readonly { value: T; label: string }[];
  value: T;
  onChange: (next: T) => void;
  style?: "solid" | "outline" | "muted";
  className?: string;
}) {
  return (
    <div
      className={cn("inline-flex items-center gap-1 rounded-lg border border-border bg-surface p-1", className)}
      role="tablist"
    >
      {options.map((opt) => {
        const active = opt.value === value;
        return (
          <button
            key={opt.value}
            role="tab"
            aria-selected={active}
            onClick={() => onChange(opt.value)}
            className={cn(
              "h-8 rounded-md px-3.5 text-[13.5px] font-semibold transition-all duration-200",
              !active && "text-secondary-foreground hover:text-ink",
              active && style === "solid" && "bg-brand text-white shadow-[0_1px_2px_rgba(20,20,20,0.15)]",
              active && style === "outline" && "bg-card text-brand shadow-[0_1px_3px_rgba(20,20,20,0.12)]",
              active && style === "muted" && "bg-brand-100 text-brand",
            )}
          >
            {opt.label}
          </button>
        );
      })}
    </div>
  );
}

export function UnderlineTabs<T extends string>({
  options,
  value,
  onChange,
}: {
  options: readonly { value: T; label: string }[];
  value: T;
  onChange: (next: T) => void;
}) {
  return (
    <div className="flex items-center gap-1 overflow-x-auto no-scrollbar" role="tablist">
      {options.map((opt) => {
        const active = opt.value === value;
        return (
          <button
            key={opt.value}
            role="tab"
            aria-selected={active}
            onClick={() => onChange(opt.value)}
            className={cn(
              "relative h-11 shrink-0 px-4 text-[14px] transition-colors duration-150",
              active ? "font-semibold text-brand" : "font-medium text-muted-foreground hover:text-ink",
            )}
          >
            {opt.label}
            <span
              className={cn(
                "absolute inset-x-4 bottom-0 h-[3px] rounded-full transition-all duration-200",
                active ? "bg-brand" : "bg-transparent",
              )}
            />
          </button>
        );
      })}
    </div>
  );
}

/* ----------------------------------------------------------------- Slider */

export function RangeSlider({
  value,
  onChange,
  min = 0,
  max = 24,
  label,
}: {
  value: [number, number];
  onChange: (next: [number, number]) => void;
  min?: number;
  max?: number;
  label: string;
}) {
  const pct = (v: number) => ((v - min) / (max - min)) * 100;
  return (
    <div className="pt-2">
      <div className="relative h-5">
        <div className="absolute top-2 h-1 w-full rounded-full bg-muted" />
        <div
          className="absolute top-2 h-1 rounded-full bg-brand"
          style={{ left: `${pct(value[0])}%`, right: `${100 - pct(value[1])}%` }}
        />
        {[0, 1].map((i) => (
          <input
            key={i}
            type="range"
            aria-label={`${label} ${i === 0 ? "minimum" : "maximum"}`}
            min={min}
            max={max}
            value={value[i]}
            onChange={(e) => {
              const n = Number(e.target.value);
              const next: [number, number] = [...value] as [number, number];
              next[i] = n;
              if (next[0] <= next[1]) onChange(next);
            }}
            className="pointer-events-none absolute inset-x-0 top-0 h-5 w-full appearance-none bg-transparent [&::-webkit-slider-thumb]:pointer-events-auto [&::-webkit-slider-thumb]:size-5 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:border-[3px] [&::-webkit-slider-thumb]:border-brand [&::-webkit-slider-thumb]:bg-white"
          />
        ))}
      </div>
    </div>
  );
}

/* ----------------------------------------------------------------- Badges */

export function PolicyBadge({ kind }: { kind: "within" | "approval" | "out" }) {
  const map = {
    within: { text: "Within Policy", cls: "bg-success-bg text-success-text", dot: "bg-success" },
    approval: { text: "Needs Approval", cls: "bg-warning-bg text-warning", dot: "bg-warning" },
    out: { text: "Out of Policy", cls: "bg-danger-bg text-destructive", dot: "bg-destructive" },
  } as const;
  const item = map[kind];
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-md px-2 py-1 text-[12px] font-semibold",
        item.cls,
      )}
    >
      <span className={cn("size-1.5 rounded-full", item.dot)} />
      {item.text}
    </span>
  );
}

export function Chip({ children }: { children: ReactNode }) {
  return (
    <span className="rounded-md border border-border bg-surface px-2.5 py-1 text-[12.5px] font-medium text-secondary-foreground">
      {children}
    </span>
  );
}

export function Stars({ count }: { count: number }) {
  return (
    <span className="flex items-center gap-0.5" aria-label={`${count} star hotel`}>
      {Array.from({ length: count }).map((_, i) => (
        <svg key={i} viewBox="0 0 24 24" className="size-3.5 fill-[#f5a524]">
          <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
        </svg>
      ))}
    </span>
  );
}
