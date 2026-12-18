import { useEffect, useMemo, useState, type CSSProperties, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { Area, AreaChart, Bar, BarChart, ResponsiveContainer } from "recharts";
import { ArrowDown, ArrowUp, ChevronLeft, ChevronRight, Download, Search, X } from "lucide-react";
import { cn } from "@/lib/utils";

/* ------------------------------------------------------------------ tokens */

export const C = {
  brand: "#0B3A97",
  sky: "#1AB0EC",
  mid: "#1565D8",
  soft: "#5FCAF5",
  pale: "#A9C9F6",
  grid: "#E9EEF6",
  tick: "#8590A6",
  success: "#12A35E",
  warning: "#D9730D",
  danger: "#E0443A",
  coral: "#F2694B",
};
export const palette = [C.brand, C.sky, C.mid, C.soft, C.pale, C.coral];
export const pc = (i: number): string => palette[i % palette.length]!;

export const usd = (n: number) => `USD ${Math.round(n).toLocaleString()}`;
export const usdK = (n: number) =>
  Math.abs(n) >= 1_000_000 ? `USD ${(n / 1_000_000).toFixed(2)}M` : Math.abs(n) >= 1000 ? `USD ${(n / 1000).toFixed(n >= 100000 ? 0 : 1)}k` : usd(n);
export const enter = (i: number): CSSProperties => ({ animationDelay: `${i * 40}ms` });

export function downloadCsv(filename: string, header: string[], rows: (string | number)[][]) {
  const esc = (v: string | number) => {
    const s = String(v);
    return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
  };
  const blob = new Blob([[header, ...rows].map((r) => r.map(esc).join(",")).join("\n")], { type: "text/csv" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
}

/* ------------------------------------------------------------------ layout */

export function PageIntro({ title, subtitle, actions }: { title: ReactNode; subtitle?: ReactNode; actions?: ReactNode }) {
  return (
    <header className="flex flex-wrap items-end justify-between gap-4 pt-1 fade-up">
      <div className="min-w-0">
        <h1 className="font-display text-[24px] leading-tight text-ink sm:text-[26px]">{title}</h1>
        {subtitle ? <p className="mt-1 text-[14px] text-secondary-foreground">{subtitle}</p> : null}
      </div>
      {actions ? <div className="flex flex-wrap items-center gap-2">{actions}</div> : null}
    </header>
  );
}

export function Panel({
  title,
  icon,
  sub,
  action,
  children,
  className,
  style,
  dark,
  flush,
}: {
  title?: string;
  icon?: ReactNode;
  sub?: string;
  action?: ReactNode;
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
  dark?: boolean;
  flush?: boolean;
}) {
  return (
    <section
      className={cn(
        "min-w-0 rounded-[16px] fade-up",
        flush ? "overflow-hidden" : "p-5",
        dark ? "bg-brand text-white" : "border border-border bg-card",
        className,
      )}
      style={style}
    >
      {title ? (
        <div className={cn("flex flex-wrap items-center justify-between gap-3", flush ? "px-5 pt-5 pb-4" : "mb-4")}>
          <h2 className="flex min-w-0 items-center gap-2 text-[15px] font-extrabold tracking-[-0.02em]">
            {icon ? (
              <span
                className={cn(
                  "flex size-7 shrink-0 items-center justify-center rounded-lg [&>svg]:size-3.5",
                  dark ? "bg-white/10 text-lime-300" : "bg-muted text-ink",
                )}
              >
                {icon}
              </span>
            ) : null}
            <span className="truncate">{title}</span>
            {sub ? (
              <span className={cn("text-[12px] font-medium", dark ? "text-white/55" : "text-muted-foreground")}>{sub}</span>
            ) : null}
          </h2>
          {action}
        </div>
      ) : null}
      {children}
    </section>
  );
}

export function SectionLabel({ children }: { children: ReactNode }) {
  return (
    <p className="eyebrow col-span-full mt-4 flex items-center gap-3 text-muted-foreground after:h-px after:flex-1 after:bg-border">
      {children}
    </p>
  );
}

/* ------------------------------------------------------------------ controls */

export function Seg<T extends string>({
  value,
  onChange,
  options,
}: {
  value: T;
  onChange: (v: T) => void;
  options: readonly { value: T; label: string }[];
}) {
  return (
    <div className="inline-flex shrink-0 rounded-lg border border-border bg-surface p-0.5 text-[12px] font-semibold">
      {options.map((o) => (
        <button
          key={o.value}
          onClick={() => onChange(o.value)}
          className={cn(
            "rounded-md px-2.5 py-1 whitespace-nowrap transition-colors",
            value === o.value ? "bg-card text-brand shadow-[0_1px_2px_rgba(20,20,20,0.12)]" : "text-secondary-foreground hover:text-ink",
          )}
        >
          {o.label}
        </button>
      ))}
    </div>
  );
}

export function Btn({
  children,
  onClick,
  variant = "outline",
  icon,
  className,
  type = "button",
  disabled,
  title,
}: {
  children?: ReactNode;
  onClick?: (() => void) | undefined;
  variant?: "primary" | "outline" | "ghost" | "danger";
  icon?: ReactNode;
  className?: string | undefined;
  type?: "button" | "submit";
  disabled?: boolean | undefined;
  title?: string | undefined;
}) {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      title={title}
      className={cn(
        "flex h-9 shrink-0 items-center justify-center gap-2 rounded-lg px-3.5 text-[13px] font-semibold whitespace-nowrap transition-colors disabled:cursor-not-allowed disabled:opacity-50 [&>svg]:size-4",
        variant === "primary" && "bg-brand text-white hover:bg-brand-2",
        variant === "outline" && "border border-border bg-card text-ink hover:border-brand-200 hover:text-brand",
        variant === "ghost" && "text-secondary-foreground hover:bg-surface hover:text-ink",
        variant === "danger" && "border border-border bg-card text-destructive hover:border-destructive hover:bg-danger-bg",
        className,
      )}
    >
      {icon}
      {children}
    </button>
  );
}

export function IconBtn({
  label,
  onClick,
  children,
  tone = "default",
}: {
  label: string;
  onClick?: () => void;
  children: ReactNode;
  tone?: "default" | "danger";
}) {
  return (
    <button
      onClick={onClick}
      title={label}
      aria-label={label}
      className={cn(
        "flex size-8 items-center justify-center rounded-lg border border-transparent text-secondary-foreground transition-colors [&>svg]:size-4",
        tone === "danger" ? "hover:border-border hover:bg-danger-bg hover:text-destructive" : "hover:border-border hover:bg-card hover:text-brand",
      )}
    >
      {children}
    </button>
  );
}

export function SearchBox({
  value,
  onChange,
  placeholder = "Search…",
  className,
}: {
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  className?: string;
}) {
  return (
    <label
      className={cn(
        "flex h-9 min-w-[200px] items-center gap-2 rounded-lg border border-border bg-card px-3 transition-[border-color,box-shadow] focus-within:border-brand focus-within:shadow-[0_0_0_4px_rgba(26,176,236,0.28)]",
        className,
      )}
    >
      <Search className="size-4 shrink-0 text-muted-foreground" />
      <input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        aria-label={placeholder}
        className="h-full w-full bg-transparent text-[13px] outline-none placeholder:text-muted-foreground"
      />
      {value ? (
        <button onClick={() => onChange("")} aria-label="Clear search" className="text-muted-foreground hover:text-ink">
          <X className="size-3.5" />
        </button>
      ) : null}
    </label>
  );
}

export function MiniSelect<T extends string>({
  value,
  onChange,
  options,
  label,
}: {
  value: T;
  onChange: (v: T) => void;
  options: readonly { value: T; label: string }[];
  label: string;
}) {
  return (
    <select
      aria-label={label}
      value={value}
      onChange={(e) => onChange(e.target.value as T)}
      className="h-9 cursor-pointer rounded-lg border border-border bg-card px-3 pr-8 text-[13px] font-semibold text-ink outline-none transition-colors hover:border-brand-200 focus:border-brand"
    >
      {options.map((o) => (
        <option key={o.value} value={o.value}>
          {o.label}
        </option>
      ))}
    </select>
  );
}

export function Toggle({
  checked,
  onChange,
  label,
  size = "md",
}: {
  checked: boolean;
  onChange: (v: boolean) => void;
  label: string;
  size?: "sm" | "md";
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      title={label}
      onClick={() => onChange(!checked)}
      className={cn(
        "relative inline-flex shrink-0 items-center rounded-full transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand",
        size === "md" ? "h-6 w-11" : "h-5 w-9",
        checked ? "bg-brand" : "bg-[#c9d3e3]",
      )}
    >
      <span
        className={cn(
          "inline-block rounded-full bg-white shadow-[0_1px_3px_rgba(20,20,20,0.25)] transition-transform duration-200",
          size === "md" ? "size-5" : "size-4",
          checked ? (size === "md" ? "translate-x-[22px]" : "translate-x-[18px]") : "translate-x-0.5",
        )}
      />
    </button>
  );
}

/* ------------------------------------------------------------------ status */

export type Tone = "success" | "warning" | "danger" | "info" | "neutral" | "brand";

const toneCls: Record<Tone, { pill: string; dot: string }> = {
  success: { pill: "bg-success-bg text-success-text", dot: "bg-success" },
  warning: { pill: "bg-warning-bg text-warning", dot: "bg-warning" },
  danger: { pill: "bg-danger-bg text-destructive", dot: "bg-destructive" },
  info: { pill: "bg-lime-50 text-lime-700", dot: "bg-lime-400" },
  brand: { pill: "bg-brand-50 text-brand", dot: "bg-brand" },
  neutral: { pill: "bg-muted text-secondary-foreground", dot: "bg-hold" },
};

export function Pill({ tone, children, dot = true }: { tone: Tone; children: ReactNode; dot?: boolean }) {
  return (
    <span className={cn("inline-flex items-center gap-1.5 rounded-md px-2 py-0.5 text-[11.5px] font-semibold whitespace-nowrap", toneCls[tone].pill)}>
      {dot ? <span className={cn("size-1.5 rounded-full", toneCls[tone].dot)} /> : null}
      {children}
    </span>
  );
}

export const statusTone = (s: string): Tone => {
  const k = s.toLowerCase();
  if (["confirmed", "active", "approved", "healthy", "operational", "completed", "paid", "success", "live", "refunded", "online", "resolved"].includes(k)) return "success";
  if (["pending", "on hold", "degraded", "warning", "processing", "review", "scheduled", "draft", "partial", "requested"].includes(k)) return "warning";
  if (["cancelled", "failed", "rejected", "inactive", "down", "error", "expired", "suspended", "critical", "offline", "blocked"].includes(k)) return "danger";
  if (["info", "debug", "new"].includes(k)) return "info";
  return "neutral";
};

export function Status({ value }: { value: string }) {
  return <Pill tone={statusTone(value)}>{value}</Pill>;
}

export function Avatar({ initials, highlight }: { initials: string; highlight?: boolean }) {
  return (
    <span
      className={cn(
        "flex size-9 shrink-0 items-center justify-center rounded-xl text-[11px] font-extrabold",
        highlight ? "bg-brand text-lime-300" : "bg-muted text-ink",
      )}
    >
      {initials}
    </span>
  );
}

export function Meter({ value, tone = "brand", className }: { value: number; tone?: "brand" | "sky" | "success" | "warning" | "danger"; className?: string }) {
  const bg = { brand: "bg-brand", sky: "bg-lime-400", success: "bg-success", warning: "bg-warning", danger: "bg-destructive" }[tone];
  return (
    <span className={cn("block h-1.5 overflow-hidden rounded-full bg-muted", className)}>
      <span className={cn("block h-full rounded-full transition-[width] duration-500", bg)} style={{ width: `${Math.min(100, Math.max(0, value))}%` }} />
    </span>
  );
}

/* ------------------------------------------------------------------ KPIs */

export function Spark({ data, tone = "brand", chart = "area", id }: { data: number[]; tone?: "brand" | "sky" | "danger"; chart?: "area" | "bar"; id: string }) {
  const color = tone === "brand" ? C.brand : tone === "sky" ? C.sky : C.danger;
  const rows = data.map((v, i) => ({ i, v }));
  return (
    <div className="h-10 w-full">
      <ResponsiveContainer width="100%" height="100%">
        {chart === "area" ? (
          <AreaChart data={rows} margin={{ top: 2, bottom: 0, left: 0, right: 0 }}>
            <defs>
              <linearGradient id={`spk-${id}`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor={color} stopOpacity={0.22} />
                <stop offset="100%" stopColor={color} stopOpacity={0} />
              </linearGradient>
            </defs>
            <Area type="monotone" dataKey="v" stroke={color} strokeWidth={2} fill={`url(#spk-${id})`} isAnimationActive={false} />
          </AreaChart>
        ) : (
          <BarChart data={rows} margin={{ top: 2, bottom: 0, left: 0, right: 0 }}>
            <Bar dataKey="v" fill={color} radius={[3, 3, 3, 3]} isAnimationActive={false} />
          </BarChart>
        )}
      </ResponsiveContainer>
    </div>
  );
}

export type Kpi = {
  label: string;
  value: string;
  trend?: string;
  down?: boolean;
  bad?: boolean;
  icon: ReactNode;
  spark?: number[];
  chart?: "area" | "bar";
  note?: string;
};

export function KpiGrid({ items, cols = 4, className }: { items: Kpi[]; cols?: 3 | 4 | 5 | 6; className?: string }) {
  const grid = { 3: "xl:grid-cols-3", 4: "xl:grid-cols-4", 5: "xl:grid-cols-5", 6: "xl:grid-cols-6" }[cols];
  return (
    <div className={cn("grid grid-cols-2 gap-3", grid, className)}>
      {items.map((k, i) => (
        <div key={k.label} className="group flex flex-col gap-3 rounded-[14px] border border-border bg-card p-4 fade-up lift" style={enter(i)}>
          <div className="flex items-center justify-between gap-2">
            <span className="flex min-w-0 items-center gap-2 text-[12.5px] font-semibold text-secondary-foreground">
              <span className="flex size-8 shrink-0 items-center justify-center rounded-xl bg-muted text-ink transition-colors group-hover:bg-lime-400 group-hover:text-white [&>svg]:size-4">
                {k.icon}
              </span>
              <span className="truncate">{k.label}</span>
            </span>
          </div>
          <div className="flex items-end justify-between gap-2">
            <span className="truncate text-[26px] leading-none font-extrabold tracking-[-0.04em] text-ink">{k.value}</span>
            {k.trend ? (
              <span
                className={cn(
                  "mb-0.5 inline-flex shrink-0 items-center gap-0.5 rounded-full px-1.5 py-0.5 text-[11px] font-extrabold",
                  k.bad ? "bg-danger-bg text-destructive" : "bg-success-bg text-success-text",
                )}
              >
                {k.down ? <ArrowDown className="size-3" /> : <ArrowUp className="size-3" />}
                {k.trend}
              </span>
            ) : null}
          </div>
          {k.spark ? (
            <div>
              <Spark data={k.spark} id={k.label.replace(/\W/g, "")} tone={k.bad ? "danger" : i % 2 ? "sky" : "brand"} chart={k.chart ?? "area"} />
              <span className="mt-1 block text-[10.5px] text-muted-foreground">{k.note ?? "vs. previous period"}</span>
            </div>
          ) : k.note ? (
            <span className="text-[11px] text-muted-foreground">{k.note}</span>
          ) : null}
        </div>
      ))}
    </div>
  );
}

export function ChartTip({ active, payload, label, fmt }: { active?: boolean; payload?: any[]; label?: string; fmt?: (v: number, name: string) => string }) {
  if (!active || !payload?.length) return null;
  return (
    <div className="rounded-xl border border-border bg-card px-3.5 py-2.5 text-[12px] text-ink shadow-float">
      {label ? <p className="mb-1.5 font-semibold text-muted-foreground">{label}</p> : null}
      {payload.map((p: any) => (
        <div key={p.dataKey ?? p.name} className="flex items-center justify-between gap-4">
          <span className="flex items-center gap-1.5">
            <span className="size-2 rounded-full" style={{ background: p.color ?? p.payload?.fill }} /> {p.name}
          </span>
          <span className="font-extrabold">{fmt ? fmt(Number(p.value), String(p.name)) : Number(p.value).toLocaleString()}</span>
        </div>
      ))}
    </div>
  );
}

export const axis = {
  tick: { fill: C.tick, fontSize: 11 },
  axisLine: false,
  tickLine: false,
} as const;

/* ------------------------------------------------------------------ table */

export type Column<T> = {
  key: string;
  header: ReactNode;
  render: (row: T) => ReactNode;
  className?: string;
  sort?: (row: T) => number | string;
};

export function DataTable<T>({
  rows,
  columns,
  rowKey,
  pageSize = 8,
  empty = "No records match your filters.",
  onRowClick,
  minWidth = 760,
}: {
  rows: T[];
  columns: Column<T>[];
  rowKey: (row: T) => string;
  pageSize?: number;
  empty?: string;
  onRowClick?: (row: T) => void;
  minWidth?: number;
}) {
  const [page, setPage] = useState(0);
  const [sortKey, setSortKey] = useState<string | null>(null);
  const [asc, setAsc] = useState(false);

  const sorted = useMemo(() => {
    const col = columns.find((c) => c.key === sortKey);
    if (!col?.sort) return rows;
    const get = col.sort;
    return [...rows].sort((a, b) => {
      const x = get(a);
      const y = get(b);
      const r = typeof x === "number" && typeof y === "number" ? x - y : String(x).localeCompare(String(y));
      return asc ? r : -r;
    });
  }, [rows, columns, sortKey, asc]);

  const pages = Math.max(1, Math.ceil(sorted.length / pageSize));
  useEffect(() => {
    if (page > pages - 1) setPage(0);
  }, [pages, page]);
  const slice = sorted.slice(page * pageSize, page * pageSize + pageSize);

  return (
    <div>
      <div className="no-scrollbar overflow-x-auto">
        <table className="w-full border-collapse text-[12.5px]" style={{ minWidth }}>
          <thead>
            <tr className="text-left text-[10px] font-bold tracking-[0.1em] text-muted-foreground uppercase">
              {columns.map((c) => (
                <th key={c.key} className={cn("border-y border-divider bg-surface px-3 py-2.5 font-bold whitespace-nowrap first:pl-5 last:pr-5", c.className)}>
                  {c.sort ? (
                    <button
                      onClick={() => {
                        if (sortKey === c.key) setAsc((a) => !a);
                        else {
                          setSortKey(c.key);
                          setAsc(false);
                        }
                      }}
                      className="inline-flex items-center gap-1 uppercase hover:text-ink"
                    >
                      {c.header}
                      {sortKey === c.key ? asc ? <ArrowUp className="size-3" /> : <ArrowDown className="size-3" /> : null}
                    </button>
                  ) : (
                    c.header
                  )}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {slice.length === 0 ? (
              <tr>
                <td colSpan={columns.length} className="px-5 py-12 text-center text-[13px] text-muted-foreground">
                  {empty}
                </td>
              </tr>
            ) : (
              slice.map((row) => (
                <tr
                  key={rowKey(row)}
                  onClick={onRowClick ? () => onRowClick(row) : undefined}
                  className={cn("border-b border-divider transition-colors last:border-0 hover:bg-surface", onRowClick && "cursor-pointer")}
                >
                  {columns.map((c) => (
                    <td key={c.key} className={cn("px-3 py-3 align-middle first:pl-5 last:pr-5", c.className)}>
                      {c.render(row)}
                    </td>
                  ))}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-divider px-5 py-3 text-[12px] text-muted-foreground">
        <span>
          Showing <b className="text-ink">{sorted.length ? page * pageSize + 1 : 0}</b>–
          <b className="text-ink">{Math.min(sorted.length, (page + 1) * pageSize)}</b> of <b className="text-ink">{sorted.length}</b>
        </span>
        <div className="flex items-center gap-1">
          <IconBtn label="Previous page" onClick={() => setPage((p) => Math.max(0, p - 1))}>
            <ChevronLeft />
          </IconBtn>
          <span className="px-2 font-semibold text-ink">
            {page + 1} / {pages}
          </span>
          <IconBtn label="Next page" onClick={() => setPage((p) => Math.min(pages - 1, p + 1))}>
            <ChevronRight />
          </IconBtn>
        </div>
      </div>
    </div>
  );
}

export function Toolbar({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cn("flex flex-wrap items-center gap-2 px-5 pb-4", className)}>{children}</div>;
}

export function ExportBtn({ onClick }: { onClick: () => void }) {
  return (
    <Btn onClick={onClick} icon={<Download />}>
      Export CSV
    </Btn>
  );
}

/* ------------------------------------------------------------------ overlays */

function Portal({ children }: { children: ReactNode }) {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  return mounted ? createPortal(children, document.body) : null;
}

function useEsc(onClose: () => void) {
  useEffect(() => {
    const h = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", h);
    return () => document.removeEventListener("keydown", h);
  }, [onClose]);
}

export function Modal({
  open,
  onClose,
  title,
  sub,
  children,
  footer,
  width = 560,
}: {
  open: boolean;
  onClose: () => void;
  title: string;
  sub?: string;
  children: ReactNode;
  footer?: ReactNode;
  width?: number;
}) {
  if (!open) return null;
  return (
    <Portal>
      <ModalInner onClose={onClose} title={title} sub={sub} footer={footer} width={width}>
        {children}
      </ModalInner>
    </Portal>
  );
}

function ModalInner({ onClose, title, sub, children, footer, width }: { onClose: () => void; title: string; sub?: string | undefined; children: ReactNode; footer?: ReactNode; width: number }) {
  useEsc(onClose);
  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4" role="dialog" aria-modal="true" aria-label={title}>
      <div className="absolute inset-0 bg-ink/40 backdrop-blur-sm animate-in fade-in duration-150" onClick={onClose} />
      <div
        className="relative flex max-h-[90dvh] w-full flex-col overflow-hidden rounded-[18px] border border-border bg-card shadow-float animate-in fade-in zoom-in-95 duration-150"
        style={{ maxWidth: width }}
      >
        <div className="flex items-start justify-between gap-3 border-b border-border px-6 py-4">
          <div>
            <h3 className="font-display text-[19px] text-ink">{title}</h3>
            {sub ? <p className="mt-0.5 text-[13px] text-secondary-foreground">{sub}</p> : null}
          </div>
          <IconBtn label="Close" onClick={onClose}>
            <X />
          </IconBtn>
        </div>
        <div className="overflow-y-auto px-6 py-5">{children}</div>
        {footer ? <div className="flex items-center justify-end gap-2 border-t border-border bg-surface px-6 py-3.5">{footer}</div> : null}
      </div>
    </div>
  );
}

export function Drawer({
  open,
  onClose,
  title,
  sub,
  children,
  footer,
}: {
  open: boolean;
  onClose: () => void;
  title: string;
  sub?: string;
  children: ReactNode;
  footer?: ReactNode;
}) {
  if (!open) return null;
  return (
    <Portal>
      <DrawerInner onClose={onClose} title={title} sub={sub} footer={footer}>
        {children}
      </DrawerInner>
    </Portal>
  );
}

function DrawerInner({ onClose, title, sub, children, footer }: { onClose: () => void; title: string; sub?: string | undefined; children: ReactNode; footer?: ReactNode }) {
  useEsc(onClose);
  return (
    <div className="fixed inset-0 z-[60]" role="dialog" aria-modal="true" aria-label={title}>
      <div className="absolute inset-0 bg-ink/30 backdrop-blur-sm animate-in fade-in duration-150" onClick={onClose} />
      <div className="absolute inset-y-0 right-0 flex w-full max-w-[520px] flex-col border-l border-border bg-card shadow-float animate-in slide-in-from-right-8 duration-200">
        <div className="flex items-start justify-between gap-3 border-b border-border px-6 py-4">
          <div className="min-w-0">
            <h3 className="truncate font-display text-[19px] text-ink">{title}</h3>
            {sub ? <p className="mt-0.5 text-[13px] text-secondary-foreground">{sub}</p> : null}
          </div>
          <IconBtn label="Close" onClick={onClose}>
            <X />
          </IconBtn>
        </div>
        <div className="flex-1 overflow-y-auto px-6 py-5">{children}</div>
        {footer ? <div className="flex items-center justify-end gap-2 border-t border-border bg-surface px-6 py-3.5">{footer}</div> : null}
      </div>
    </div>
  );
}

export function Confirm({
  open,
  onClose,
  onConfirm,
  title,
  body,
  confirmLabel = "Confirm",
  danger,
}: {
  open: boolean;
  onClose: () => void;
  onConfirm: () => void;
  title: string;
  body: ReactNode;
  confirmLabel?: string;
  danger?: boolean;
}) {
  return (
    <Modal
      open={open}
      onClose={onClose}
      title={title}
      width={440}
      footer={
        <>
          <Btn onClick={onClose}>Cancel</Btn>
          <Btn
            variant="primary"
            className={danger ? "bg-destructive hover:bg-destructive/90" : undefined}
            onClick={() => {
              onConfirm();
              onClose();
            }}
          >
            {confirmLabel}
          </Btn>
        </>
      }
    >
      <div className="text-[14px] leading-relaxed text-secondary-foreground">{body}</div>
    </Modal>
  );
}

/* ------------------------------------------------------------------ form bits */

export function FieldRow({ label, hint, children, className }: { label: string; hint?: string; children: ReactNode; className?: string }) {
  return (
    <label className={cn("block", className)}>
      <span className="mb-1.5 block text-[12.5px] font-semibold text-ink">{label}</span>
      {children}
      {hint ? <span className="mt-1 block text-[11.5px] text-muted-foreground">{hint}</span> : null}
    </label>
  );
}

const inputCls =
  "h-10 w-full rounded-lg border border-border bg-card px-3 text-[13.5px] font-medium text-ink outline-none transition-[box-shadow,border-color] placeholder:font-normal placeholder:text-muted-foreground focus:border-brand focus:shadow-[0_0_0_4px_rgba(26,176,236,0.28)]";

export function In(props: React.InputHTMLAttributes<HTMLInputElement>) {
  return <input {...props} className={cn(inputCls, props.className)} />;
}

export function Sel({ children, ...props }: React.SelectHTMLAttributes<HTMLSelectElement>) {
  return (
    <select {...props} className={cn(inputCls, "cursor-pointer pr-8", props.className)}>
      {children}
    </select>
  );
}

export function Area2(props: React.TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return <textarea {...props} className={cn(inputCls, "h-auto min-h-[88px] py-2.5", props.className)} />;
}

export function KV({ k, v }: { k: string; v: ReactNode }) {
  return (
    <div className="flex items-start justify-between gap-4 border-b border-divider py-2.5 text-[13px] last:border-0">
      <span className="text-muted-foreground">{k}</span>
      <span className="text-right font-semibold text-ink">{v}</span>
    </div>
  );
}

export function Empty({ icon, title, body, action }: { icon: ReactNode; title: string; body?: string; action?: ReactNode }) {
  return (
    <div className="flex flex-col items-center justify-center gap-2 rounded-xl border border-dashed border-border bg-surface px-6 py-10 text-center">
      <span className="flex size-11 items-center justify-center rounded-xl bg-card text-brand [&>svg]:size-5">{icon}</span>
      <p className="text-[14px] font-semibold text-ink">{title}</p>
      {body ? <p className="max-w-sm text-[12.5px] text-muted-foreground">{body}</p> : null}
      {action}
    </div>
  );
}
