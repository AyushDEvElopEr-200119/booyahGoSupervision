import { createFileRoute, Link } from "@tanstack/react-router";
import { useState, type CSSProperties, type ReactNode } from "react";
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import {
  ArrowDown,
  ArrowUp,
  ArrowUpRight,
  BarChart3,
  Briefcase,
  Building2,
  CalendarDays,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  CircleCheckBig,
  Coins,
  FileText,
  Hourglass,
  Info,
  Leaf,
  PiggyBank,
  Plane,
  QrCode,
  ShieldCheck,
  Sparkles,
  Tag,
  TriangleAlert,
  X,
} from "lucide-react";
import { AppShell } from "@/components/layout/AppShell";
import { Card } from "@/components/ui/primitives";
import {
  bookingTrend,
  calendarEvents,
  carbon,
  importantUpdates,
  kpis,
  nextTrip,
  pendingApprovals,
  policyCompliance,
  recentBookings,
  savings,
  spendBreakdown,
  spendTrend,
  teamOnTheMove,
  topDestinations,
  travelAdvisories,
  travelBudget,
  upcomingTrips,
  type Approval,
} from "@/data/travel";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/dashboard")({
  validateSearch: (search: Record<string, unknown>) => ({
    variant: (search["variant"] === "B" ? "B" : "A") as "A" | "B",
  }),
  head: () => ({
    meta: [
      { title: "Travel Dashboard | TravGenie" },
      {
        name: "description",
        content:
          "Corporate travel dashboard: flight and hotel bookings, spend trends, policy compliance, approvals and upcoming trips.",
      },
      { property: "og:title", content: "Travel Dashboard | TravGenie" },
      {
        property: "og:description",
        content: "See bookings, spend, policy compliance and upcoming business trips at a glance.",
      },
    ],
  }),
  component: DashboardPage,
});

const kpiIcons = { plane: Plane, building: Building2, coins: Coins, hourglass: Hourglass };
const updateIcons = { tag: Tag, doc: FileText, building: Building2 };

const INK = "#0B3A97";
const COBALT = "#1AB0EC";
const LIME = "#5FCAF5";
const GRID = "#E9EEF6";
const TICK = "#8590A6";

const usd = (n: number) => `USD ${n.toLocaleString()}`;

/* ------------------------------------------------------------------ shared */

function ViewAllLink({ label = "View All", to }: { label?: string; to?: string }) {
  const content = (
    <>
      {label}
      <ArrowUpRight className="size-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
    </>
  );
  const cls =
    "group flex shrink-0 items-center gap-1 rounded-md px-2 py-1 text-[12.5px] font-semibold text-brand transition-colors hover:bg-brand-50";
  return to ? (
    <Link to={to} search={{} as any} className={cls}>
      {content}
    </Link>
  ) : (
    <button className={cls}>{content}</button>
  );
}

function CardHead({
  title,
  sub,
  icon,
  action,
  dark,
}: {
  title: string;
  sub?: string;
  icon?: ReactNode;
  action?: ReactNode;
  dark?: boolean;
}) {
  return (
    <div className="mb-4 flex items-center justify-between gap-3">
      <h2
        className={cn(
          "flex min-w-0 items-center gap-2.5 truncate font-display text-[16px] font-semibold",
          dark ? "text-white" : "text-ink",
        )}
      >
        {icon ? (
          <span
            className={cn(
              "flex size-8 shrink-0 items-center justify-center rounded-lg [&>svg]:size-4",
              dark ? "bg-white/15 text-white" : "bg-brand-50 text-brand",
            )}
          >
            {icon}
          </span>
        ) : null}
        <span className="truncate">{title}</span>
        {sub ? (
          <span className={cn("text-[12px] font-medium", dark ? "text-white/45" : "text-muted-foreground")}>
            {sub}
          </span>
        ) : null}
      </h2>
      {action}
    </div>
  );
}

function Segmented<T extends string>({
  value,
  onChange,
  options,
}: {
  value: T;
  onChange: (v: T) => void;
  options: { value: T; label: string }[];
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

function ChartTooltip({
  title,
  rows,
}: {
  title: string;
  rows: { label: string; value: string; color: string }[];
}) {
  return (
    <div className="rounded-xl border border-border bg-card px-3.5 py-2.5 text-[12px] text-ink shadow-float">
      <p className="mb-1.5 font-semibold text-muted-foreground">{title}</p>
      {rows.map((r) => (
        <div key={r.label} className="flex items-center justify-between gap-4">
          <span className="flex items-center gap-1.5">
            <span className="size-2 rounded-full" style={{ background: r.color }} /> {r.label}
          </span>
          <span className="font-extrabold">{r.value}</span>
        </div>
      ))}
    </div>
  );
}

/** Staggered entrance for bento tiles. */
const enter = (i: number): CSSProperties => ({ animationDelay: `${i * 45}ms` });

/* ---------------------------------------------------------------- greeting */

function Greeting() {
  return (
    <div className="flex flex-wrap items-end justify-between gap-4 fade-up">
      <div>
        <h1 className="font-display text-[24px] leading-tight text-ink sm:text-[26px]">Good evening, Ayush</h1>
        <p className="mt-1 text-[14px] text-secondary-foreground">
          Here's your travel overview for DCB Bank · Tue, 12 Nov 2026
        </p>
      </div>
      <div className="flex flex-wrap items-center gap-2">
        <span className="flex h-9 items-center gap-2 rounded-lg border border-border bg-card px-3 text-[13px] font-medium text-secondary-foreground">
          <CalendarDays className="size-4" /> Apr – Sep 2026
        </span>
        <Link
          to="/hotels"
          className="flex h-9 items-center gap-2 rounded-lg border border-border bg-card px-3 text-[13px] font-semibold text-ink transition-colors hover:border-brand-200 hover:text-brand"
        >
          <Building2 className="size-4" /> Book hotel
        </Link>
        <Link
          to="/flights"
          className="flex h-9 items-center gap-2 rounded-lg bg-brand px-3.5 text-[13px] font-semibold text-white transition-colors hover:bg-brand-2"
        >
          <Plane className="size-4" /> Book flight
        </Link>
      </div>
    </div>
  );
}

/* --------------------------------------------------------------- next trip */

function NextTripCard() {
  const t = nextTrip;
  return (
    <div
      className="group relative flex flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-card fade-up md:flex-row lg:col-span-8"
      style={enter(1)}
    >
      {/* main ticket */}
      <div className="relative flex-1 p-6 sm:p-7">
        <div className="flex flex-wrap items-center gap-2">
          <span className="flex size-8 items-center justify-center rounded-lg bg-brand-50 text-brand">
            <Plane className="size-4" />
          </span>
          <span className="text-[14px] font-semibold text-ink">Your next trip</span>
          <span className="rounded-md bg-success-bg px-2 py-0.5 text-[11.5px] font-semibold text-success-text">
            {t.status}
          </span>
          <span className="ml-auto rounded-md bg-surface px-2 py-0.5 font-mono text-[11.5px] text-secondary-foreground">
            PNR {t.pnr}
          </span>
        </div>

        <div className="mt-6 flex items-center gap-4">
          <div>
            <p className="font-display text-[44px] leading-none text-ink sm:text-[52px]">{t.from.code}</p>
            <p className="mt-2 text-[13px] text-secondary-foreground">
              {t.from.city} · <span className="font-semibold text-ink">{t.from.time}</span>
            </p>
          </div>
          <div className="flex flex-1 flex-col items-center gap-1.5 px-2">
            <span className="text-[11.5px] font-medium text-muted-foreground">{t.duration}</span>
            <span className="relative flex w-full items-center">
              <span className="size-2.5 rounded-full border-2 border-brand bg-card" />
              <span className="h-0 flex-1 border-t-2 border-dashed border-brand-200" />
              <span className="flex size-9 items-center justify-center rounded-full bg-brand text-white shadow-[0_6px_14px_-4px_rgba(20,20,20,0.55)] transition-transform duration-500 group-hover:translate-x-3">
                <Plane className="size-4 rotate-45" />
              </span>
              <span className="h-0 flex-1 border-t-2 border-dashed border-brand-200" />
              <span className="size-2.5 rounded-full bg-brand" />
            </span>
            <span className="text-[11.5px] font-semibold text-lime-500">Direct</span>
          </div>
          <div className="text-right">
            <p className="font-display text-[44px] leading-none text-ink sm:text-[52px]">{t.to.code}</p>
            <p className="mt-2 text-[13px] text-secondary-foreground">
              {t.to.city} · <span className="font-semibold text-ink">{t.to.time}</span>
            </p>
          </div>
        </div>

        <dl className="mt-7 grid grid-cols-3 gap-2 2xl:grid-cols-6">
          {[
            ["Date", t.date.replace(/^\w+, /, "").replace(" 2026", "")],
            ["Flight", t.flight],
            ["Seat", t.seat],
            ["Gate", t.gate],
            ["Terminal", t.terminal],
            ["Boarding", t.boarding],
          ].map(([k, v]) => (
            <div key={k} className="rounded-xl bg-surface px-3 py-2.5">
              <dt className="text-[11px] font-medium text-muted-foreground">{k}</dt>
              <dd className="mt-0.5 truncate text-[13.5px] font-semibold text-ink">{v}</dd>
            </div>
          ))}
        </dl>
      </div>

      {/* perforation */}
      <div className="relative hidden w-0 md:block">
        <span className="absolute -top-3 -left-3 size-6 rounded-full border border-border bg-canvas" />
        <span className="absolute -bottom-3 -left-3 size-6 rounded-full border border-border bg-canvas" />
        <span className="absolute inset-y-5 left-0 border-l-2 border-dashed border-border" />
      </div>

      {/* stub */}
      <div className="relative flex flex-col justify-between gap-5 border-t border-dashed border-border bg-brand p-6 text-white md:w-[240px] md:border-t-0">
        <div className="pointer-events-none absolute inset-0 bg-grid [mask-image:linear-gradient(to_bottom,black,transparent)]" />
        <div className="relative">
          <p className="text-[12px] font-medium text-white/70">Stay</p>
          <p className="mt-1 font-display text-[22px] leading-[1.1]">{t.hotel}</p>
          <p className="mt-1 text-[12.5px] text-white/70">
            {t.nights} nights · {t.airline} {t.cabin}
          </p>
        </div>
        <div className="relative flex items-end justify-between gap-3">
          <span className="flex size-16 items-center justify-center rounded-xl bg-white text-ink">
            <QrCode className="size-10" strokeWidth={1.5} />
          </span>
          <Link
            to="/trips"
            search={{ ticket: t.pnr, view: "flight" } as any}
            className="flex h-10 items-center gap-1.5 rounded-lg bg-white px-3.5 text-[13px] font-semibold text-brand transition-colors hover:bg-brand-50"
          >
            View trip <ArrowUpRight className="size-3.5" />
          </Link>
        </div>
      </div>
    </div>
  );
}

/* ----------------------------------------------------------- quick actions */

function QuickActions() {
  const actions = [
    { to: "/flights", icon: Plane, title: "Book a Flight", sub: "Domestic & International", tone: "bg-brand-50 text-brand" },
    { to: "/hotels", icon: Building2, title: "Book a Hotel", sub: "Worldwide stays", tone: "bg-lime-50 text-lime-700" },
    { to: "/trips", icon: Briefcase, title: "My Trips", sub: "Vouchers & e-tickets", tone: "bg-coral-50 text-coral" },
    { to: "/policies", icon: ShieldCheck, title: "Travel Policy", sub: "Limits & rules", tone: "bg-warning-bg text-warning" },
    { to: "/approvals", icon: CircleCheckBig, title: "Approvals", sub: "3 waiting", badge: "3", tone: "bg-success-bg text-success-text" },
    { to: "/reports", icon: BarChart3, title: "Reports", sub: "Spend analytics", tone: "bg-muted text-ink" },
  ];
  return (
    <div
      className="rounded-2xl border border-border bg-card p-5 shadow-card fade-up lg:col-span-4"
      style={enter(2)}
    >
      <p className="font-display text-[16px] font-semibold text-ink">Quick actions</p>
      <div className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-2">
        {actions.map((a) => (
          <Link
            key={a.title}
            to={a.to}
            search={{} as any}
            className="group relative flex flex-col gap-3 rounded-2xl border border-border p-3.5 transition-[border-color,background-color] hover:border-brand-200 hover:bg-brand-50/40"
          >
            <span className={cn("flex size-10 items-center justify-center rounded-xl", a.tone)}>
              <a.icon className="size-[18px]" />
            </span>
            {a.badge ? (
              <span className="absolute top-3 right-3 flex size-5 items-center justify-center rounded-full bg-coral text-[11px] font-bold text-white">
                {a.badge}
              </span>
            ) : (
              <ArrowUpRight className="absolute top-3.5 right-3.5 size-4 text-muted-foreground transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-brand" />
            )}
            <span>
              <span className="block text-[14px] leading-tight font-semibold text-ink">{a.title}</span>
              <span className="mt-0.5 block text-[12px] text-muted-foreground">{a.sub}</span>
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------- KPIs */

function Sparkline({
  data,
  chart,
  tone,
}: {
  data: number[];
  chart: "area" | "bar";
  tone: "gold" | "blue" | "grey" | "red";
}) {
  const colors = { gold: INK, blue: COBALT, grey: "#C9C6BD", red: "#E2483D" } as const;
  const color = colors[tone];
  const rows = data.map((v, i) => ({ i, v }));
  return (
    <div className="h-10 w-full">
      <ResponsiveContainer width="100%" height="100%">
        {chart === "area" ? (
          <AreaChart data={rows} margin={{ top: 2, bottom: 0, left: 0, right: 0 }}>
            <defs>
              <linearGradient id={`spark-${tone}`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor={color} stopOpacity={0.2} />
                <stop offset="100%" stopColor={color} stopOpacity={0} />
              </linearGradient>
            </defs>
            <Area
              type="monotone"
              dataKey="v"
              stroke={color}
              strokeWidth={2}
              fill={`url(#spark-${tone})`}
              isAnimationActive={false}
            />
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

function KpiRow() {
  return (
    <div className="grid grid-cols-2 gap-3 lg:col-span-12 xl:grid-cols-4">
      {kpis.map((kpi, i) => {
        const Icon = kpiIcons[kpi.icon];
        return (
          <div
            key={kpi.label}
            className="group flex flex-col gap-4 rounded-[14px] border border-border bg-card p-4 fade-up lift"
            style={enter(3 + i)}
          >
            <div className="flex items-center justify-between gap-2">
              <span className="flex items-center gap-2 text-[12.5px] font-semibold text-secondary-foreground">
                <span className="flex size-8 items-center justify-center rounded-xl bg-muted text-ink transition-colors group-hover:bg-lime-400">
                  <Icon className="size-4" />
                </span>
                {kpi.label}
              </span>
              <button
                aria-label={`Open ${kpi.label}`}
                className="flex size-7 items-center justify-center rounded-full border border-border text-secondary-foreground transition-colors hover:border-brand hover:bg-brand hover:text-white"
              >
                <ArrowUpRight className="size-3.5" />
              </button>
            </div>
            <div className="flex items-end justify-between gap-3">
              <span className="text-[30px] leading-none font-extrabold tracking-[-0.04em] text-ink">
                {kpi.value}
              </span>
              <span
                className={cn(
                  "mb-0.5 inline-flex items-center gap-0.5 rounded-full px-1.5 py-0.5 text-[11px] font-extrabold",
                  kpi.tone === "red" ? "bg-danger-bg text-destructive" : "bg-success-bg text-success-text",
                )}
              >
                <ArrowUp className="size-3" />
                {kpi.trend}
              </span>
            </div>
            <div>
              <Sparkline data={kpi.spark} chart={kpi.chart} tone={kpi.tone} />
              <span className="mt-1 block text-[10.5px] text-muted-foreground">vs. last month</span>
            </div>
          </div>
        );
      })}
    </div>
  );
}

/* ------------------------------------------------------------- spend trend */

function TrendCard() {
  const [metric, setMetric] = useState<"spend" | "bookings">("spend");
  const [series, setSeries] = useState<"flights" | "hotels">("flights");
  const data = metric === "spend" ? spendTrend : bookingTrend;
  const fmt = (v: number) => (metric === "spend" ? usd(v) : `${v} bookings`);
  const total = data.reduce((s, d) => s + d.flights + d.hotels, 0);
  const last = data[data.length - 1]!;
  const prev = data[data.length - 2]!;
  const delta = ((last.flights + last.hotels) / (prev.flights + prev.hotels) - 1) * 100;

  return (
    <Card className="p-5 fade-up lg:col-span-8" style={enter(7)}>
      <div className="mb-4 flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="text-[13px] font-bold text-secondary-foreground">
            {metric === "spend" ? "Travel Spend Trend" : "Booking Activity"}
          </p>
          <div className="mt-1 flex items-baseline gap-2">
            <span className="text-[32px] leading-none font-extrabold tracking-[-0.04em]">
              {metric === "spend" ? usd(total) : total}
            </span>
            <span
              className={cn(
                "inline-flex items-center gap-0.5 rounded-full px-1.5 py-0.5 text-[11px] font-extrabold",
                delta >= 0 ? "bg-success-bg text-success-text" : "bg-danger-bg text-destructive",
              )}
            >
              {delta >= 0 ? <ArrowUp className="size-3" /> : <ArrowDown className="size-3" />}
              {Math.abs(delta).toFixed(1)}%
            </span>
          </div>
          <p className="mt-1 text-[11.5px] text-muted-foreground">Last 6 months · Apr – Sep 2026</p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <Segmented
            value={metric}
            onChange={setMetric}
            options={[
              { value: "spend", label: "Spend" },
              { value: "bookings", label: "Bookings" },
            ]}
          />
          <Segmented
            value={series}
            onChange={setSeries}
            options={[
              { value: "flights", label: "Flights" },
              { value: "hotels", label: "Hotels" },
            ]}
          />
          <span className="relative">
            <select
              aria-label="Period"
              className="h-8 cursor-pointer appearance-none rounded-full border border-border bg-card pr-7 pl-3 text-[11.5px] font-bold outline-none transition-colors hover:border-brand"
            >
              <option>Last 6 Months</option>
              <option>Last 12 Months</option>
            </select>
            <ChevronDown className="pointer-events-none absolute top-1/2 right-2.5 size-3.5 -translate-y-1/2 text-secondary-foreground" />
          </span>
        </div>
      </div>

      <div className="h-[230px]">
        <ResponsiveContainer width="100%" height="100%">
          {metric === "spend" ? (
            <AreaChart data={spendTrend} margin={{ top: 6, right: 8, left: 8, bottom: 0 }}>
              <defs>
                <linearGradient id="fill-brand" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor={INK} stopOpacity={0.14} />
                  <stop offset="100%" stopColor={INK} stopOpacity={0} />
                </linearGradient>
                <linearGradient id="fill-cobalt" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor={COBALT} stopOpacity={0.14} />
                  <stop offset="100%" stopColor={COBALT} stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid stroke={GRID} vertical={false} />
              <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fill: TICK, fontSize: 11 }} />
              <YAxis
                axisLine={false}
                tickLine={false}
                width={62}
                tickMargin={6}
                tick={{ fill: TICK, fontSize: 10.5 }}
                domain={[0, 30000]}
                ticks={[0, 10000, 20000, 30000]}
                tickFormatter={(v: number) => (v === 0 ? "0" : `USD ${v / 1000}K`)}
              />
              <Tooltip
                cursor={{ stroke: INK, strokeDasharray: "3 3" }}
                content={({ active, payload, label }) =>
                  active && payload?.length ? (
                    <ChartTooltip
                      title={`${label} 2026`}
                      rows={[
                        { label: "Flights:", value: fmt(Number(payload[0]?.value)), color: LIME },
                        { label: "Hotels:", value: fmt(Number(payload[1]?.value)), color: COBALT },
                      ]}
                    />
                  ) : null
                }
              />
              <Area
                type="monotone"
                dataKey="flights"
                stroke={INK}
                strokeWidth={series === "flights" ? 2.5 : 1.5}
                strokeOpacity={series === "flights" ? 1 : 0.3}
                fill="url(#fill-brand)"
                dot={false}
                activeDot={{ r: 5, stroke: INK, strokeWidth: 2, fill: LIME }}
                isAnimationActive={false}
              />
              <Area
                type="monotone"
                dataKey="hotels"
                stroke={COBALT}
                strokeWidth={series === "hotels" ? 2.5 : 1.5}
                strokeOpacity={series === "hotels" ? 1 : 0.3}
                fill="url(#fill-cobalt)"
                dot={false}
                activeDot={{ r: 5, stroke: COBALT, strokeWidth: 2, fill: "#FFFFFF" }}
                isAnimationActive={false}
              />
            </AreaChart>
          ) : (
            <BarChart data={bookingTrend} margin={{ top: 6, right: 8, left: 0, bottom: 0 }} barGap={4}>
              <CartesianGrid stroke={GRID} vertical={false} />
              <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fill: TICK, fontSize: 11 }} />
              <YAxis axisLine={false} tickLine={false} width={32} tick={{ fill: TICK, fontSize: 10.5 }} />
              <Tooltip
                cursor={{ fill: "rgba(18,20,24,0.04)" }}
                content={({ active, payload, label }) =>
                  active && payload?.length ? (
                    <ChartTooltip
                      title={`${label} 2026`}
                      rows={[
                        { label: "Flights:", value: fmt(Number(payload[0]?.value)), color: LIME },
                        { label: "Hotels:", value: fmt(Number(payload[1]?.value)), color: COBALT },
                      ]}
                    />
                  ) : null
                }
              />
              <Bar
                dataKey="flights"
                fill={INK}
                fillOpacity={series === "flights" ? 1 : 0.25}
                radius={[8, 8, 8, 8]}
                maxBarSize={22}
                isAnimationActive={false}
              />
              <Bar
                dataKey="hotels"
                fill={COBALT}
                fillOpacity={series === "hotels" ? 1 : 0.25}
                radius={[8, 8, 8, 8]}
                maxBarSize={22}
                isAnimationActive={false}
              />
            </BarChart>
          )}
        </ResponsiveContainer>
      </div>

      <div className="mt-3 flex gap-4 text-[11.5px] font-semibold text-secondary-foreground">
        <span className="flex items-center gap-1.5">
          <span className="size-2.5 rounded-full bg-brand" /> Flights
        </span>
        <span className="flex items-center gap-1.5">
          <span className="size-2.5 rounded-full bg-cobalt" /> Hotels
        </span>
      </div>
    </Card>
  );
}

/* ------------------------------------------------------------------ budget */

function BudgetCard() {
  const { annual, used, departments } = travelBudget;
  const pct = Math.round((used / annual) * 100);
  const gauge = [
    { name: "used", value: used },
    { name: "left", value: annual - used },
  ];
  return (
    <div className="rounded-[14px] bg-brand p-5 text-white fade-up lg:col-span-4" style={enter(8)}>
      <CardHead
        dark
        title="Travel Budget"
        sub="FY 2026"
        icon={<Coins />}
        action={
          <span className="rounded-full bg-white/10 px-2.5 py-1 text-[11px] font-bold text-white/70">
            {usd(annual - used)} left
          </span>
        }
      />
      <div className="relative mx-auto h-[118px] w-[236px]">
        <ResponsiveContainer width="100%" height="200%">
          <PieChart>
            <Pie
              data={gauge}
              dataKey="value"
              startAngle={180}
              endAngle={0}
              cy="50%"
              innerRadius={84}
              outerRadius={108}
              cornerRadius={10}
              paddingAngle={2}
              stroke="none"
              isAnimationActive={false}
            >
              <Cell fill={LIME} />
              <Cell fill="rgba(255,255,255,0.1)" />
            </Pie>
          </PieChart>
        </ResponsiveContainer>
        <div className="absolute inset-x-0 bottom-0 text-center">
          <p className="text-[34px] leading-none font-extrabold tracking-[-0.04em]">{pct}%</p>
          <p className="mt-1 text-[11px] text-white/50">
            {usd(used)} of {usd(annual)}
          </p>
        </div>
      </div>
      <ul className="mt-5 space-y-3">
        {departments.map((d) => {
          const p = Math.round((d.used / d.budget) * 100);
          return (
            <li key={d.name}>
              <div className="mb-1 flex items-baseline justify-between text-[12px]">
                <span className="font-bold">{d.name}</span>
                <span className="text-white/55">
                  {usd(d.used)} <span className="text-white/30">/ {d.budget / 1000}K</span>
                </span>
              </div>
              <span className="block h-1.5 overflow-hidden rounded-full bg-white/10">
                <span
                  className={cn("block h-full rounded-full", p > 50 ? "bg-lime-400" : "bg-white/70")}
                  style={{ width: `${p}%` }}
                />
              </span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

/* --------------------------------------------------------------- approvals */

function ApprovalsCard() {
  const [items, setItems] = useState<(Approval & { decision?: "approved" | "declined" })[]>(pendingApprovals);
  const open = items.filter((i) => !i.decision).length;
  const decide = (id: string, decision: "approved" | "declined") =>
    setItems((prev) => prev.map((i) => (i.id === id ? { ...i, decision } : i)));

  return (
    <Card className="p-5 fade-up lg:col-span-6" style={enter(9)}>
      <CardHead
        title="Pending Approvals"
        icon={<CircleCheckBig />}
        sub={`(${open})`}
        action={<ViewAllLink to="/approvals" />}
      />
      <ul className="space-y-2">
        {items.map((a) => (
          <li
            key={a.id}
            className={cn(
              "flex flex-wrap items-center gap-3 rounded-2xl border p-3 transition-all duration-300",
              a.decision ? "border-transparent bg-surface opacity-70" : "border-border hover:border-ink/25",
            )}
          >
            <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-muted text-[12px] font-extrabold">
              {a.initials}
            </span>
            <div className="min-w-[150px] flex-1">
              <p className="flex items-center gap-2 text-[13px] font-extrabold">
                <span className="min-w-0 truncate">{a.traveller}</span>
                <span className="flex shrink-0 items-center gap-1 rounded-full bg-muted px-1.5 py-0.5 text-[10px] font-bold text-secondary-foreground">
                  {a.kind === "Flight" ? <Plane className="size-2.5" /> : <Building2 className="size-2.5" />}
                  {a.kind}
                </span>
              </p>
              <p className="truncate text-[12px] text-secondary-foreground">
                {a.trip} · {a.date}
              </p>
              <p className="mt-0.5 flex items-center gap-1 text-[11px] font-semibold text-warning">
                <TriangleAlert className="size-3" /> {a.reason}
              </p>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-[14px] font-extrabold tracking-[-0.02em]">{a.amount}</span>
              {a.decision ? (
                <span
                  className={cn(
                    "rounded-full px-2.5 py-1 text-[11px] font-extrabold capitalize",
                    a.decision === "approved" ? "bg-success-bg text-success-text" : "bg-danger-bg text-destructive",
                  )}
                >
                  {a.decision}
                </span>
              ) : (
                <>
                  <button
                    onClick={() => decide(a.id, "declined")}
                    aria-label={`Decline ${a.id}`}
                    className="flex size-8 items-center justify-center rounded-full border border-border text-secondary-foreground transition-colors hover:border-destructive hover:bg-danger-bg hover:text-destructive"
                  >
                    <X className="size-4" />
                  </button>
                  <button
                    onClick={() => decide(a.id, "approved")}
                    aria-label={`Approve ${a.id}`}
                    className="flex size-8 items-center justify-center rounded-full bg-brand text-lime-400 transition-colors hover:bg-brand-2"
                  >
                    <Check className="size-4" strokeWidth={3} />
                  </button>
                </>
              )}
            </div>
          </li>
        ))}
      </ul>
    </Card>
  );
}

/* ----------------------------------------------------------------- savings */

function SavingsCard() {
  const max = Math.max(...savings.items.map((i) => i.value));
  return (
    <div
      className="flex flex-col justify-between rounded-[14px] border border-lime-200 bg-lime-50 p-5 fade-up md:col-span-1 lg:col-span-3"
      style={enter(10)}
    >
      <div>
        <div className="flex items-center justify-between">
          <span className="flex size-9 items-center justify-center rounded-xl bg-lime-500 text-white">
            <PiggyBank className="size-[18px]" />
          </span>
          <span className="rounded-md bg-card px-2 py-0.5 text-[11.5px] font-semibold text-lime-700">
            {savings.pct} saved
          </span>
        </div>
        <p className="mt-4 text-[13px] font-semibold text-lime-800">Corporate Savings</p>
        <p className="text-[32px] leading-none font-display font-semibold text-ink">{usd(savings.total)}</p>
        <p className="mt-1 text-[11.5px] text-ink/60">vs. public fares this year</p>
      </div>
      <ul className="mt-5 space-y-2.5">
        {savings.items.map((i) => (
          <li key={i.label}>
            <div className="mb-1 flex justify-between text-[11.5px] font-bold text-ink">
              <span>{i.label}</span>
              <span>{usd(i.value)}</span>
            </div>
            <span className="block h-1.5 overflow-hidden rounded-full bg-lime-200/70">
              <span className="block h-full rounded-full bg-lime-500" style={{ width: `${(i.value / max) * 100}%` }} />
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

/* ------------------------------------------------------------------ carbon */

function CarbonCard() {
  const flightPct = Math.round((carbon.flights / (carbon.flights + carbon.hotels)) * 100);
  return (
    <Card className="flex flex-col justify-between p-5 fade-up md:col-span-1 lg:col-span-3" style={enter(11)}>
      <div>
        <div className="flex items-center justify-between">
          <span className="flex size-9 items-center justify-center rounded-xl bg-success-bg text-success-text">
            <Leaf className="size-[18px]" />
          </span>
          <span className="inline-flex items-center gap-0.5 rounded-full bg-success-bg px-2 py-0.5 text-[11px] font-extrabold text-success-text">
            <ArrowDown className="size-3" /> {carbon.change.replace("-", "")}
          </span>
        </div>
        <p className="mt-4 text-[12.5px] font-bold text-secondary-foreground">Carbon Footprint</p>
        <p className="text-[32px] leading-none font-extrabold tracking-[-0.04em]">
          {carbon.total}
          <span className="ml-1 text-[14px] font-bold text-muted-foreground">t CO₂e</span>
        </p>
        <p className="mt-1 text-[11.5px] text-muted-foreground">Last 6 months · vs. previous period</p>
      </div>
      <div className="mt-4 h-[64px]">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={carbon.monthly} margin={{ top: 0, bottom: 0, left: 0, right: 0 }}>
            <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fill: TICK, fontSize: 9.5 }} height={14} />
            <Bar dataKey="value" radius={[5, 5, 5, 5]} isAnimationActive={false}>
              {carbon.monthly.map((m, i) => (
                <Cell key={m.month} fill={i === carbon.monthly.length - 1 ? "#16A35A" : "#D5EBDD"} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
      <div className="mt-3">
        <span className="flex h-2 overflow-hidden rounded-full">
          <span className="bg-brand" style={{ width: `${flightPct}%` }} />
          <span className="flex-1 bg-cobalt" />
        </span>
        <div className="mt-1.5 flex justify-between text-[10.5px] font-semibold text-secondary-foreground">
          <span>Flights {carbon.flights}t</span>
          <span>Hotels {carbon.hotels}t</span>
        </div>
      </div>
    </Card>
  );
}

/* -------------------------------------------------------- recent bookings */

function BookingsCard() {
  const [tab, setTab] = useState<"all" | "flights" | "hotels">("all");
  const rows = recentBookings.filter((b) =>
    tab === "all" ? true : tab === "flights" ? b.type === "Flight" : b.type === "Hotel",
  );

  return (
    <Card className="min-w-0 overflow-hidden p-5 fade-up lg:col-span-8" style={enter(12)}>
      <CardHead
        title="Recent Bookings"
        icon={<Briefcase />}
        action={
          <div className="flex items-center gap-2">
            <Segmented
              value={tab}
              onChange={setTab}
              options={[
                { value: "all", label: "All" },
                { value: "flights", label: "Flights" },
                { value: "hotels", label: "Hotels" },
              ]}
            />
            <ViewAllLink />
          </div>
        }
      />
      <div className="no-scrollbar -mx-5 overflow-x-auto">
        <table className="w-full border-collapse text-[12.5px]">
          <thead>
            <tr className="text-left text-[10px] font-bold tracking-[0.1em] text-muted-foreground uppercase">
              {["Booking ID", "Traveller(s)", "Route / Hotel", "Travel Date", "Amount", "Status"].map((h) => (
                <th key={h} className="border-y border-divider bg-surface px-3 py-2.5 font-bold whitespace-nowrap first:pl-5">
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((b) => (
              <tr
                key={b.id}
                className="group cursor-pointer border-b border-divider transition-colors last:border-0 hover:bg-surface"
              >
                <td className="px-3 py-3 pl-5 whitespace-nowrap">
                  <span className="inline-flex items-center gap-2">
                    <span title={b.type} className="flex size-7 items-center justify-center rounded-lg bg-muted">
                      {b.type === "Flight" ? <Plane className="size-3.5" /> : <Building2 className="size-3.5" />}
                    </span>
                    <span className="font-mono text-[11.5px] font-semibold">{b.id}</span>
                  </span>
                </td>
                <td className="px-3 py-3 font-semibold whitespace-nowrap">{b.traveller}</td>
                <td className="max-w-[150px] truncate px-3 py-3 text-secondary-foreground" title={b.route}>
                  {b.route}
                </td>
                <td className="px-3 py-3 whitespace-nowrap text-secondary-foreground">{b.date}</td>
                <td className="px-3 py-3 font-extrabold whitespace-nowrap">{b.amount}</td>
                <td className="px-3 py-3 pr-5 whitespace-nowrap">
                  <span
                    className={cn(
                      "inline-flex items-center gap-1.5 rounded-full px-2 py-0.5 text-[11px] font-bold",
                      b.status === "Confirmed" && "bg-success-bg text-success-text",
                      b.status === "Pending Approval" && "bg-warning-bg text-warning",
                      b.status === "On Hold" && "bg-muted text-secondary-foreground",
                    )}
                  >
                    <span
                      className={cn(
                        "size-1.5 rounded-full",
                        b.status === "Confirmed" && "bg-success",
                        b.status === "Pending Approval" && "bg-warning",
                        b.status === "On Hold" && "bg-hold",
                      )}
                    />
                    {b.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  );
}

/* --------------------------------------------------------- upcoming trips */

function UpcomingTripsCard() {
  return (
    <Card className="p-5 fade-up lg:col-span-4" style={enter(13)}>
      <CardHead title="Upcoming Trips" icon={<Plane />} action={<ViewAllLink to="/trips" />} />
      <ol className="relative space-y-1.5 before:absolute before:top-5 before:bottom-5 before:left-[19px] before:border-l-2 before:border-dashed before:border-border">
        {upcomingTrips.map((trip) => (
          <li key={trip.title} className="relative">
            <Link
              to="/trips"
              search={{} as any}
              className="group flex w-full items-center gap-3 rounded-2xl p-1.5 text-left transition-colors hover:bg-surface"
            >
              <span className="relative z-10 flex size-[26px] shrink-0 translate-x-[0px] items-center justify-center rounded-full border-2 border-card bg-brand text-lime-400 ring-1 ring-border">
                {trip.kind === "flight" ? <Plane className="size-3" /> : <Building2 className="size-3" />}
              </span>
              <span className="min-w-0 flex-1 rounded-xl bg-surface p-2.5 transition-colors group-hover:bg-muted">
                <span className="flex items-baseline justify-between gap-2">
                  <span className="truncate text-[13px] leading-tight font-extrabold">{trip.title}</span>
                  <span className="shrink-0 text-[10.5px] font-bold text-muted-foreground">{trip.date}</span>
                </span>
                <span className="block text-[11.5px] font-semibold text-secondary-foreground">{trip.range}</span>
                <span className="block truncate text-[11px] text-muted-foreground">{trip.sub}</span>
              </span>
            </Link>
          </li>
        ))}
      </ol>
    </Card>
  );
}

/* --------------------------------------------------------- spend breakdown */

function BreakdownCard() {
  const [tab, setTab] = useState("product");
  return (
    <Card className="min-w-0 p-5 fade-up md:col-span-1 lg:col-span-4" style={enter(14)}>
      <CardHead title="Spend Breakdown" sub="(USD)" icon={<BarChart3 />} />
      <Segmented
        value={tab}
        onChange={setTab}
        options={[
          { value: "product", label: "By Product" },
          { value: "department", label: "By Department" },
          { value: "policy", label: "By Policy" },
        ]}
      />
      <div className="mt-5 flex items-center gap-5">
        <div className="relative size-[132px] shrink-0">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={spendBreakdown}
                dataKey="value"
                innerRadius={48}
                outerRadius={64}
                startAngle={90}
                endAngle={-270}
                paddingAngle={3}
                cornerRadius={6}
                stroke="none"
                isAnimationActive={false}
              >
                {spendBreakdown.map((d) => (
                  <Cell key={d.name} fill={d.color} />
                ))}
              </Pie>
            </PieChart>
          </ResponsiveContainer>
          <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-[10px] font-bold tracking-[0.12em] text-muted-foreground">USD</span>
            <span className="text-[19px] leading-tight font-extrabold tracking-[-0.03em]">18,420</span>
            <span className="text-[10px] text-muted-foreground">Total Spend</span>
          </div>
        </div>
        <div className="flex-1 space-y-2">
          {spendBreakdown.map((d) => (
            <div key={d.name} className="rounded-2xl bg-surface p-3">
              <div className="flex items-center justify-between gap-2">
                <span className="flex items-center gap-2 text-[12.5px] font-bold">
                  <span className="size-2.5 rounded-full" style={{ background: d.color }} />
                  {d.name}
                </span>
                <span className="text-[11px] font-bold text-secondary-foreground">{d.pct}</span>
              </div>
              <span className="mt-1 block text-[19px] font-extrabold tracking-[-0.03em]">
                {d.value.toLocaleString()}
              </span>
            </div>
          ))}
        </div>
      </div>
    </Card>
  );
}

/* ------------------------------------------------------- policy compliance */

function PolicyComplianceCard() {
  const total = policyCompliance.reduce((s, d) => s + d.value, 0);
  return (
    <Card className="p-5 fade-up md:col-span-1 lg:col-span-4" style={enter(15)}>
      <CardHead title="Policy Compliance" icon={<ShieldCheck />} action={<ViewAllLink label="View Details" to="/policies" />} />
      <div className="flex items-end gap-2">
        <span className="text-[44px] leading-none font-extrabold tracking-[-0.05em]">92%</span>
        <span className="mb-1 text-[12px] font-semibold text-muted-foreground">Within Policy</span>
      </div>
      <span className="mt-4 flex h-3 gap-1 overflow-hidden rounded-full">
        {policyCompliance.map((d) => (
          <span key={d.name} className="rounded-full" style={{ width: `${(d.value / total) * 100}%`, background: d.color }} />
        ))}
      </span>
      <ul className="mt-4 space-y-2 text-[12.5px]">
        {policyCompliance.map((d) => (
          <li key={d.name} className="flex items-center justify-between gap-2">
            <span className="flex items-center gap-2 font-medium text-secondary-foreground">
              <span className="size-2.5 rounded-full" style={{ background: d.color }} />
              {d.name}
            </span>
            <span className="font-extrabold">{d.value}</span>
          </li>
        ))}
      </ul>
    </Card>
  );
}

/* --------------------------------------------------------------- calendar */

function CalendarCard() {
  const days = Array.from({ length: 30 }, (_, i) => i + 1);
  return (
    <div className="rounded-[14px] bg-brand p-5 text-white fade-up md:col-span-1 lg:col-span-4" style={enter(16)}>
      <div className="mb-3 flex items-center justify-between">
        <h2 className="text-[15px] font-extrabold tracking-[-0.02em]">My Travel Calendar</h2>
        <div className="flex gap-1">
          <button
            aria-label="Previous month"
            className="flex size-7 items-center justify-center rounded-full bg-white/10 transition-colors hover:bg-lime-400 hover:text-ink"
          >
            <ChevronLeft className="size-3.5" />
          </button>
          <button
            aria-label="Next month"
            className="flex size-7 items-center justify-center rounded-full bg-white/10 transition-colors hover:bg-lime-400 hover:text-ink"
          >
            <ChevronRight className="size-3.5" />
          </button>
        </div>
      </div>
      <p className="mb-2 font-display text-[20px] leading-none">November 2026</p>
      <div className="mb-1 grid grid-cols-7 text-center text-[10px] font-bold text-white/40">
        {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((d) => (
          <span key={d} className="py-1">
            {d}
          </span>
        ))}
      </div>
      <div className="grid grid-cols-7 gap-y-0.5 text-center">
        {days.map((day) => {
          const today = day === 12;
          const dot = calendarEvents[day];
          return (
            <span key={day} className="relative">
              <span
                className={cn(
                  "mx-auto flex size-7 cursor-pointer items-center justify-center rounded-full text-[11.5px] font-semibold transition-colors",
                  today ? "bg-lime-400 font-extrabold text-ink" : "text-white/85 hover:bg-white/10",
                )}
              >
                {day}
              </span>
              {dot ? (
                <span
                  className={cn(
                    "absolute bottom-0 left-1/2 size-1 -translate-x-1/2 rounded-full",
                    dot === "gold" ? "bg-lime-400" : "bg-[#7C9BFF]",
                  )}
                />
              ) : null}
            </span>
          );
        })}
      </div>
    </div>
  );
}

/* --------------------------------------------------------- top destinations */

function TopDestinationsCard() {
  const max = Math.max(...topDestinations.map((d) => d.count));
  return (
    <Card className="p-5 fade-up md:col-span-1 lg:col-span-4" style={enter(17)}>
      <CardHead title="Top Destinations" sub="(This Year)" action={<ViewAllLink />} />
      <ul className="space-y-2.5">
        {topDestinations.map((d, i) => (
          <li key={d.city} className="flex items-center gap-3">
            <span className="w-3 text-[11px] font-bold text-muted-foreground">{i + 1}</span>
            <img src={d.image} alt="" loading="lazy" className="size-8 rounded-xl object-cover" />
            <span className="min-w-0 flex-1">
              <span className="flex justify-between text-[12.5px] font-bold">
                <span className="truncate">{d.city}</span>
                <span>{d.count}</span>
              </span>
              <span className="mt-1 block h-1.5 overflow-hidden rounded-full bg-muted">
                <span
                  className={cn("block h-full rounded-full", i === 0 ? "bg-lime-500" : "bg-brand")}
                  style={{ width: `${(d.count / max) * 100}%` }}
                />
              </span>
            </span>
          </li>
        ))}
      </ul>
    </Card>
  );
}

/* ----------------------------------------------------------- team on move */

function TeamCard() {
  const tone = (s: string) =>
    s === "In transit" ? "bg-cobalt-50 text-cobalt" : s === "Checked in" ? "bg-success-bg text-success-text" : "bg-muted text-secondary-foreground";
  return (
    <Card className="p-5 fade-up md:col-span-1 lg:col-span-4" style={enter(18)}>
      <CardHead
        title="Team on the Move"
        icon={<Sparkles />}
        action={
          <div className="flex -space-x-2">
            {teamOnTheMove.map((m) => (
              <span
                key={m.initials}
                className="flex size-7 items-center justify-center rounded-full border-2 border-card bg-brand text-[9.5px] font-extrabold text-lime-400"
              >
                {m.initials}
              </span>
            ))}
          </div>
        }
      />
      <ul className="divide-y divide-dashed divide-border">
        {teamOnTheMove.map((m) => (
          <li key={m.name} className="flex items-center gap-3 py-2.5 first:pt-0 last:pb-0">
            <span className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-muted text-[11px] font-extrabold">
              {m.initials}
            </span>
            <span className="min-w-0 flex-1">
              <span className="block truncate text-[13px] font-extrabold">{m.name}</span>
              <span className="block truncate text-[11.5px] text-muted-foreground">{m.where}</span>
            </span>
            <span className={cn("shrink-0 rounded-full px-2 py-0.5 text-[10.5px] font-bold", tone(m.status))}>
              {m.status}
            </span>
          </li>
        ))}
      </ul>
    </Card>
  );
}

/* ----------------------------------------------------------- advisories */

function AdvisoriesCard() {
  return (
    <Card className="p-5 fade-up md:col-span-1 lg:col-span-4" style={enter(19)}>
      <CardHead title="Travel Advisories" icon={<TriangleAlert />} action={<ViewAllLink />} />
      <ul className="space-y-2">
        {travelAdvisories.map((a) => (
          <li
            key={a.city}
            className={cn(
              "rounded-2xl border-l-[3px] p-3",
              a.level === "warn" ? "border-warning bg-warning-bg" : "border-cobalt bg-surface",
            )}
          >
            <p className="flex items-center justify-between gap-2 text-[12.5px] font-extrabold">
              <span className="flex items-center gap-1.5">
                {a.level === "warn" ? (
                  <TriangleAlert className="size-3.5 text-warning" />
                ) : (
                  <Info className="size-3.5 text-cobalt" />
                )}
                {a.city}
              </span>
              <span className="text-[10.5px] font-bold text-secondary-foreground">{a.type}</span>
            </p>
            <p className="mt-1 text-[12px] leading-snug text-secondary-foreground">{a.text}</p>
          </li>
        ))}
      </ul>
    </Card>
  );
}

/* ------------------------------------------------------------------- page */

function SectionLabel({ children }: { children: ReactNode }) {
  return (
    <p className="col-span-full mt-3 flex items-center gap-3 text-[12px] font-semibold tracking-[0.06em] text-muted-foreground uppercase after:h-px after:flex-1 after:bg-border">
      {children}
    </p>
  );
}

function DashboardPage() {
  return (
    <AppShell active="dashboard" search>
      <Greeting />
      <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-12">
        <KpiRow />
        <TrendCard />
        <BudgetCard />

        <SectionLabel>Upcoming</SectionLabel>
        <NextTripCard />
        <QuickActions />

        <SectionLabel>Action Centre</SectionLabel>
        <ApprovalsCard />
        <SavingsCard />
        <CarbonCard />

        <SectionLabel>Trips & Bookings</SectionLabel>
        <BookingsCard />
        <UpcomingTripsCard />
        <BreakdownCard />
        <PolicyComplianceCard />
        <CalendarCard />

        <SectionLabel>Team & Insights</SectionLabel>
        <TopDestinationsCard />
        <TeamCard />
        <AdvisoriesCard />
        <div className="md:col-span-2 lg:col-span-12">
          <UpdatesStrip />
        </div>
      </div>
    </AppShell>
  );
}

/** Wide variant of Important Updates for the bottom of the page. */
function UpdatesStrip() {
  return (
    <div className="grid gap-3 md:grid-cols-3">
      {importantUpdates.map((u, i) => {
        const Icon = updateIcons[u.icon];
        return (
          <div
            key={u.title}
            className="group flex gap-3 rounded-[14px] border border-border bg-card p-4 fade-up lift"
            style={enter(20 + i)}
          >
            <span
              className={cn(
                "flex size-10 shrink-0 items-center justify-center rounded-xl",
                u.icon === "doc" ? "bg-cobalt-50 text-cobalt" : "bg-lime-100 text-lime-800",
              )}
            >
              <Icon className="size-4" />
            </span>
            <span className="min-w-0 flex-1">
              <span className="flex items-baseline justify-between gap-2">
                <span className="text-[13px] leading-tight font-extrabold">{u.title}</span>
                <span className="shrink-0 text-[10.5px] font-semibold text-muted-foreground">{u.date}</span>
              </span>
              <span className="mt-0.5 block text-[12px] leading-snug text-secondary-foreground">{u.body}</span>
            </span>
          </div>
        );
      })}
    </div>
  );
}

