import { createFileRoute, Link } from "@tanstack/react-router";
import { useState, type CSSProperties, type ReactNode } from "react";
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ComposedChart,
  Line,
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
  Building2,
  CalendarClock,
  CalendarDays,
  Clock,
  Coins,
  Download,
  FileSpreadsheet,
  FileText,
  Filter,
  Leaf,
  Lightbulb,
  Mail,
  PiggyBank,
  Plane,
  Plus,
  ShieldCheck,
  Sparkles,
  TriangleAlert,
  Users,
} from "lucide-react";
import { AppShell } from "@/components/layout/AppShell";
import { carbon, topDestinations } from "@/data/travel";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/reports")({
  head: () => ({
    meta: [
      { title: "Reports & Analytics | TravGenie" },
      {
        name: "description",
        content:
          "Corporate travel reports: spend, bookings, policy compliance, savings, travellers and carbon emissions.",
      },
      { property: "og:title", content: "Reports & Analytics | TravGenie" },
      { property: "og:description", content: "Travel spend and compliance analytics for your organisation." },
    ],
  }),
  component: ReportsPage,
});

/* ------------------------------------------------------------------ data */

const INK = "#0B3A97";
const COBALT = "#1AB0EC";
const LIME = "#5FCAF5";
const GRID = "#E9EEF6";
const TICK = "#8590A6";

type Period = "30d" | "qtd" | "ytd";

const periodLabel: Record<Period, string> = {
  "30d": "Last 30 days",
  qtd: "This quarter",
  ytd: "Year to date",
};

const kpisByPeriod: Record<
  Period,
  { label: string; value: string; delta: number; good: "up" | "down"; spark: number[]; icon: typeof Coins }[]
> = {
  "30d": [
    { label: "Total Spend", value: "USD 3,240", delta: 6.2, good: "down", spark: [4, 6, 5, 7, 6, 8, 7, 9], icon: Coins },
    { label: "Trips", value: "7", delta: 16.7, good: "up", spark: [2, 3, 2, 4, 3, 5, 4, 6], icon: Plane },
    { label: "Avg. Trip Cost", value: "USD 463", delta: -8.9, good: "down", spark: [9, 8, 8, 7, 7, 6, 6, 5], icon: BarChart3 },
    { label: "Compliance", value: "94%", delta: 2.1, good: "up", spark: [6, 7, 7, 8, 7, 8, 9, 9], icon: ShieldCheck },
    { label: "Savings", value: "USD 610", delta: 11.4, good: "up", spark: [3, 4, 4, 5, 6, 6, 7, 8], icon: PiggyBank },
  ],
  qtd: [
    { label: "Total Spend", value: "USD 9,180", delta: 4.8, good: "down", spark: [5, 6, 7, 6, 8, 7, 9, 8], icon: Coins },
    { label: "Trips", value: "19", delta: 11.8, good: "up", spark: [3, 4, 4, 5, 6, 5, 7, 8], icon: Plane },
    { label: "Avg. Trip Cost", value: "USD 483", delta: -6.3, good: "down", spark: [8, 8, 7, 7, 6, 7, 6, 5], icon: BarChart3 },
    { label: "Compliance", value: "92%", delta: 1.5, good: "up", spark: [6, 6, 7, 7, 8, 7, 8, 9], icon: ShieldCheck },
    { label: "Savings", value: "USD 1,520", delta: 9.2, good: "up", spark: [3, 3, 4, 5, 5, 6, 7, 7], icon: PiggyBank },
  ],
  ytd: [
    { label: "Total Spend", value: "USD 18,420", delta: 15, good: "down", spark: [7, 9, 12, 10, 14, 13, 17, 19], icon: Coins },
    { label: "Trips", value: "42", delta: 20, good: "up", spark: [8, 11, 9, 14, 13, 18, 16, 21], icon: Plane },
    { label: "Avg. Trip Cost", value: "USD 439", delta: -4.1, good: "down", spark: [9, 9, 8, 8, 7, 8, 7, 6], icon: BarChart3 },
    { label: "Compliance", value: "92%", delta: 4, good: "up", spark: [5, 6, 6, 7, 7, 8, 8, 9], icon: ShieldCheck },
    { label: "Savings", value: "USD 3,240", delta: 15, good: "up", spark: [2, 3, 4, 4, 5, 6, 7, 8], icon: PiggyBank },
  ],
};

const monthlySpend = [
  { month: "Jan", flights: 1030, hotels: 420, budget: 2000 },
  { month: "Feb", flights: 910, hotels: 340, budget: 2000 },
  { month: "Mar", flights: 1310, hotels: 520, budget: 2000 },
  { month: "Apr", flights: 1130, hotels: 400, budget: 2100 },
  { month: "May", flights: 1210, hotels: 610, budget: 2100 },
  { month: "Jun", flights: 1270, hotels: 710, budget: 2100 },
  { month: "Jul", flights: 1310, hotels: 760, budget: 2400 },
  { month: "Aug", flights: 1350, hotels: 800, budget: 2400 },
  { month: "Sep", flights: 1310, hotels: 770, budget: 2400 },
  { month: "Oct", flights: 1370, hotels: 890, budget: 2400 },
];

const departments = [
  { name: "Management", spend: 7850, trips: 14, budget: 15000 },
  { name: "Sales", spend: 5420, trips: 13, budget: 18000 },
  { name: "Engineering", spend: 3100, trips: 9, budget: 12000 },
  { name: "Finance", spend: 2050, trips: 6, budget: 8000 },
];

const topTravellers = [
  { name: "Ayush Robario", initials: "AR", dept: "Management", trips: 9, spend: 4820, compliance: 100 },
  { name: "John Mathew", initials: "JM", dept: "Sales", trips: 7, spend: 3960, compliance: 86 },
  { name: "Sara Khan", initials: "SK", dept: "Sales", trips: 6, spend: 2710, compliance: 83 },
  { name: "Ravi Menon", initials: "RM", dept: "Engineering", trips: 5, spend: 1980, compliance: 100 },
  { name: "Leena Thomas", initials: "LT", dept: "Finance", trips: 4, spend: 1540, compliance: 100 },
];

const topRoutes = [
  { route: "MCT → DXB", trips: 18, avg: 410 },
  { route: "MCT → BLR", trips: 7, avg: 640 },
  { route: "DXB → LHR", trips: 5, avg: 590 },
  { route: "MCT → SIN", trips: 3, avg: 720 },
];

const topHotels = [
  { name: "Rove Downtown Dubai", nights: 21, rate: 82 },
  { name: "Hyatt Regency Dubai Creek", nights: 9, rate: 285 },
  { name: "Taj MG Road", nights: 8, rate: 140 },
  { name: "Marina Bay Business Hotel", nights: 4, rate: 210 },
];

const leadTime = [
  { bucket: "0–3", trips: 3 },
  { bucket: "4–7", trips: 6 },
  { bucket: "8–14", trips: 12 },
  { bucket: "15–21", trips: 13 },
  { bucket: "22–30", trips: 8 },
];

const violations = [
  { reason: "Fare above sector cap", count: 3, color: "#E2483D" },
  { reason: "Booked < 7 days ahead", count: 2, color: "#E07B0C" },
  { reason: "Cabin class exception", count: 1, color: "#1AB0EC" },
];

const insights = [
  {
    icon: CalendarClock,
    title: "Book MCT → BLR 2 weeks earlier",
    body: "Trips booked 14+ days ahead on this route cost 22% less on average.",
    impact: "Save ~USD 640 / yr",
  },
  {
    icon: Building2,
    title: "Shift Dubai stays to Rove",
    body: "Rove Downtown is USD 203 / night cheaper than Hyatt Creek with similar ratings.",
    impact: "Save ~USD 1,830 / yr",
  },
  {
    icon: Users,
    title: "Sales team late bookings",
    body: "4 of 6 last-minute bookings came from Sales. Consider an approval nudge.",
    impact: "Compliance +3 pts",
  },
];

const savedReports = [
  { name: "Monthly Spend Summary", format: "PDF", schedule: "Monthly · 1st", last: "01 Oct 2026", owner: "Finance" },
  { name: "Policy Violations Log", format: "XLSX", schedule: "Weekly · Mon", last: "07 Oct 2026", owner: "Travel Desk" },
  { name: "Traveller Activity", format: "CSV", schedule: "On demand", last: "28 Sep 2026", owner: "HR" },
  { name: "Carbon Emissions (ESG)", format: "PDF", schedule: "Quarterly", last: "30 Sep 2026", owner: "Sustainability" },
];

/* ---------------------------------------------------------------- shared */

const usd = (n: number) => `USD ${n.toLocaleString()}`;
const enter = (i: number): CSSProperties => ({ animationDelay: `${i * 45}ms` });

function Panel({
  title,
  icon,
  action,
  children,
  className,
  style,
  dark,
}: {
  title: string;
  icon: ReactNode;
  action?: ReactNode;
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
  dark?: boolean;
}) {
  return (
    <section
      className={cn(
        "min-w-0 rounded-[16px] p-5 fade-up",
        dark ? "bg-brand text-white" : "border border-border bg-card",
        className,
      )}
      style={style}
    >
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <h2 className="flex items-center gap-2 text-[15px] font-extrabold tracking-[-0.02em]">
          <span
            className={cn(
              "flex size-7 items-center justify-center rounded-lg [&>svg]:size-3.5",
              dark ? "bg-white/10 text-lime-400" : "bg-muted text-ink",
            )}
          >
            {icon}
          </span>
          {title}
        </h2>
        {action}
      </div>
      {children}
    </section>
  );
}

function Seg<T extends string>({
  value,
  onChange,
  options,
}: {
  value: T;
  onChange: (v: T) => void;
  options: { value: T; label: string }[];
}) {
  return (
    <div className="inline-flex shrink-0 rounded-full bg-muted p-0.5 text-[11.5px] font-bold">
      {options.map((o) => (
        <button
          key={o.value}
          onClick={() => onChange(o.value)}
          className={cn(
            "rounded-full px-3 py-1.5 whitespace-nowrap transition-colors",
            value === o.value ? "bg-brand text-white" : "text-secondary-foreground hover:text-ink",
          )}
        >
          {o.label}
        </button>
      ))}
    </div>
  );
}

function SectionLabel({ children }: { children: ReactNode }) {
  return (
    <p className="eyebrow col-span-full mt-5 flex items-center gap-3 text-muted-foreground after:h-px after:flex-1 after:bg-border">
      {children}
    </p>
  );
}

function ChartTip({ title, rows }: { title: string; rows: { label: string; value: string; color: string }[] }) {
  return (
    <div className="rounded-2xl bg-brand px-3.5 py-2.5 text-[11.5px] text-white shadow-float">
      <p className="mb-1.5 font-bold text-white/60">{title}</p>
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

function downloadCsv() {
  const header = "Traveller,Department,Trips,Spend (USD),Compliance (%)";
  const rows = topTravellers.map((t) => [t.name, t.dept, t.trips, t.spend, t.compliance].join(","));
  const blob = new Blob([[header, ...rows].join("\n")], { type: "text/csv" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = "TravGenie_Traveller_Report.csv";
  document.body.appendChild(a);
  a.click();
  a.remove();
}

/* ------------------------------------------------------------------ page */

function ReportsPage() {
  const [period, setPeriod] = useState<Period>("ytd");
  const [toast, setToast] = useState<string | null>(null);
  const notify = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3200);
  };

  return (
    <AppShell active="reports">
      {/* header */}
      <header className="flex flex-wrap items-end justify-between gap-5 pt-2 fade-up">
        <div>
          <h1 className="font-display text-[24px] leading-tight text-ink sm:text-[26px]">
            Reports <em className="text-ink">&amp; Insights</em>
          </h1>
          <p className="mt-1 text-[14px] text-secondary-foreground">
            Spend, compliance and traveller activity across DCB Bank.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <Seg
            value={period}
            onChange={setPeriod}
            options={[
              { value: "30d", label: "30 days" },
              { value: "qtd", label: "Quarter" },
              { value: "ytd", label: "Year to date" },
            ]}
          />
          <button
            onClick={() => notify("Filters coming soon — showing all departments.")}
            className="flex h-10 items-center gap-2 rounded-full border border-border bg-card px-4 text-[12.5px] font-bold transition-colors hover:border-brand"
          >
            <Filter className="size-4" /> All departments
          </button>
          <button
            onClick={downloadCsv}
            className="flex h-10 items-center gap-2 rounded-full bg-brand px-4 text-[12.5px] font-bold text-white transition-colors hover:bg-brand-2"
          >
            <Download className="size-4 text-lime-400" /> Export CSV
          </button>
        </div>
      </header>

      <div className="mt-6 grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-12">
        <KpiStrip period={period} />

        <SectionLabel>Spend</SectionLabel>
        <SpendChart />
        <InsightsCard />

        <DepartmentCard />
        <ProductSplitCard />

        <SectionLabel>Travellers & Destinations</SectionLabel>
        <TravellersCard />
        <RoutesHotelsCard />

        <SectionLabel>Behaviour & Compliance</SectionLabel>
        <LeadTimeCard />
        <ViolationsCard />
        <CarbonCard />

        <SectionLabel>Report Library</SectionLabel>
        <ReportLibrary onAction={notify} />
        <CustomReportCard onAction={notify} />
      </div>

      {toast ? (
        <div className="fixed right-6 bottom-6 z-50 flex items-center gap-3 rounded-2xl bg-brand px-5 py-3.5 text-white shadow-float animate-in slide-in-from-bottom-5 duration-300">
          <Sparkles className="size-4 text-lime-400" />
          <span className="text-[13.5px] font-medium">{toast}</span>
        </div>
      ) : null}
    </AppShell>
  );
}

/* ------------------------------------------------------------------- KPIs */

function KpiStrip({ period }: { period: Period }) {
  return (
    <div className="grid grid-cols-2 gap-3 md:col-span-2 lg:col-span-12 lg:grid-cols-5">
      {kpisByPeriod[period].map((k, i) => {
        const positive = k.delta >= 0;
        const good = (k.good === "up") === positive;
        const featured = i === 0;
        return (
          <div
            key={k.label}
            className={cn(
              "group flex flex-col gap-3 rounded-[14px] border p-4 fade-up lift",
              featured ? "col-span-2 border-brand bg-brand text-white lg:col-span-1" : "border-border bg-card",
            )}
            style={enter(i)}
          >
            <div className="flex items-center justify-between gap-2">
              <span
                className={cn(
                  "flex items-center gap-2 text-[12px] font-semibold",
                  featured ? "text-white/60" : "text-secondary-foreground",
                )}
              >
                <span
                  className={cn(
                    "flex size-7 items-center justify-center rounded-lg",
                    featured ? "bg-lime-400 text-ink" : "bg-muted text-ink transition-colors group-hover:bg-lime-400",
                  )}
                >
                  <k.icon className="size-3.5" />
                </span>
                {k.label}
              </span>
              <span
                className={cn(
                  "inline-flex items-center gap-0.5 rounded-full px-1.5 py-0.5 text-[10.5px] font-extrabold",
                  good ? "bg-success-bg text-success-text" : "bg-danger-bg text-destructive",
                )}
              >
                {positive ? <ArrowUp className="size-3" /> : <ArrowDown className="size-3" />}
                {Math.abs(k.delta)}%
              </span>
            </div>
            <span className="text-[26px] leading-none font-extrabold tracking-[-0.04em]">{k.value}</span>
            <div className="h-9">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={k.spark.map((v, j) => ({ j, v }))} margin={{ top: 2, bottom: 0, left: 0, right: 0 }}>
                  <defs>
                    <linearGradient id={`k-${i}`} x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor={featured ? LIME : INK} stopOpacity={0.3} />
                      <stop offset="100%" stopColor={featured ? LIME : INK} stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <Area
                    type="monotone"
                    dataKey="v"
                    stroke={featured ? LIME : INK}
                    strokeWidth={2}
                    fill={`url(#k-${i})`}
                    isAnimationActive={false}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
            <span className={cn("-mt-1 text-[10.5px]", featured ? "text-white/45" : "text-muted-foreground")}>
              {periodLabel[period]} · vs. previous
            </span>
          </div>
        );
      })}
    </div>
  );
}

/* ----------------------------------------------------------------- spend */

function SpendChart() {
  const [view, setView] = useState<"stacked" | "trend">("stacked");
  const total = monthlySpend.reduce((s, m) => s + m.flights + m.hotels, 0);
  const budget = monthlySpend.reduce((s, m) => s + m.budget, 0);
  return (
    <Panel
      title="Monthly Spend vs. Budget"
      icon={<Coins />}
      className="md:col-span-2 lg:col-span-8"
      style={enter(5)}
      action={
        <Seg
          value={view}
          onChange={setView}
          options={[
            { value: "stacked", label: "Stacked" },
            { value: "trend", label: "Trend" },
          ]}
        />
      }
    >
      <div className="mb-4 flex flex-wrap gap-x-8 gap-y-2">
        <div>
          <p className="text-[11.5px] font-semibold text-muted-foreground">Spent (Jan – Oct)</p>
          <p className="text-[26px] leading-tight font-extrabold tracking-[-0.04em]">{usd(total)}</p>
        </div>
        <div>
          <p className="text-[11.5px] font-semibold text-muted-foreground">Budget</p>
          <p className="text-[26px] leading-tight font-extrabold tracking-[-0.04em] text-muted-foreground">{usd(budget)}</p>
        </div>
        <div>
          <p className="text-[11.5px] font-semibold text-muted-foreground">Utilisation</p>
          <p className="text-[26px] leading-tight font-extrabold tracking-[-0.04em] text-success-text">
            {Math.round((total / budget) * 100)}%
          </p>
        </div>
      </div>
      <div className="h-[250px]">
        <ResponsiveContainer width="100%" height="100%">
          <ComposedChart data={monthlySpend} margin={{ top: 6, right: 6, left: 0, bottom: 0 }}>
            <defs>
              <linearGradient id="rp-ink" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor={INK} stopOpacity={0.16} />
                <stop offset="100%" stopColor={INK} stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid stroke={GRID} vertical={false} />
            <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fill: TICK, fontSize: 11 }} />
            <YAxis
              axisLine={false}
              tickLine={false}
              width={44}
              tick={{ fill: TICK, fontSize: 10.5 }}
              tickFormatter={(v: number) => (v === 0 ? "0" : `${v / 1000}K`)}
            />
            <Tooltip
              cursor={{ fill: "rgba(18,20,24,0.04)" }}
              content={({ active, payload, label }) => {
                if (!active || !payload?.length) return null;
                const row = monthlySpend.find((m) => m.month === label)!;
                return (
                  <ChartTip
                    title={`${label} 2026`}
                    rows={[
                      { label: "Flights", value: usd(row.flights), color: LIME },
                      { label: "Hotels", value: usd(row.hotels), color: COBALT },
                      { label: "Budget", value: usd(row.budget), color: "#C9C6BD" },
                    ]}
                  />
                );
              }}
            />
            {view === "stacked" ? (
              <>
                <Bar dataKey="flights" stackId="s" fill={INK} maxBarSize={30} isAnimationActive={false} />
                <Bar dataKey="hotels" stackId="s" fill={COBALT} radius={[8, 8, 0, 0]} maxBarSize={30} isAnimationActive={false} />
              </>
            ) : (
              <>
                <Area type="monotone" dataKey="flights" stroke={INK} strokeWidth={2.5} fill="url(#rp-ink)" isAnimationActive={false} />
                <Area type="monotone" dataKey="hotels" stroke={COBALT} strokeWidth={2.5} fill="transparent" isAnimationActive={false} />
              </>
            )}
            <Line
              type="stepAfter"
              dataKey="budget"
              stroke="#C9C6BD"
              strokeWidth={2}
              strokeDasharray="5 4"
              dot={false}
              isAnimationActive={false}
            />
          </ComposedChart>
        </ResponsiveContainer>
      </div>
      <div className="mt-3 flex flex-wrap gap-4 text-[11.5px] font-semibold text-secondary-foreground">
        <span className="flex items-center gap-1.5">
          <span className="size-2.5 rounded-full bg-brand" /> Flights
        </span>
        <span className="flex items-center gap-1.5">
          <span className="size-2.5 rounded-full bg-cobalt" /> Hotels
        </span>
        <span className="flex items-center gap-1.5">
          <span className="h-0 w-4 border-t-2 border-dashed border-[#C9C6BD]" /> Monthly budget
        </span>
      </div>
    </Panel>
  );
}

function InsightsCard() {
  return (
    <section
      className="relative flex flex-col overflow-hidden rounded-[16px] bg-brand p-5 text-white fade-up md:col-span-2 lg:col-span-4"
      style={enter(6)}
    >
      <div className="pointer-events-none absolute inset-0 bg-grid [mask-image:radial-gradient(ellipse_at_top_right,black,transparent_65%)]" />
      <div className="relative mb-4 flex items-center justify-between">
        <h2 className="flex items-center gap-2 text-[15px] font-extrabold tracking-[-0.02em]">
          <span className="flex size-7 items-center justify-center rounded-lg bg-lime-400 text-ink">
            <Lightbulb className="size-3.5" />
          </span>
          Smart Insights
        </h2>
        <span className="rounded-full bg-white/10 px-2 py-0.5 text-[10.5px] font-bold text-white/60">3 new</span>
      </div>
      <ul className="relative flex-1 space-y-2.5">
        {insights.map((s) => (
          <li
            key={s.title}
            className="group rounded-2xl border border-white/10 bg-white/[0.05] p-3.5 transition-colors hover:border-lime-400/40 hover:bg-white/[0.08]"
          >
            <p className="flex items-start gap-2 text-[13px] leading-snug font-extrabold">
              <s.icon className="mt-0.5 size-4 shrink-0 text-lime-400" />
              {s.title}
            </p>
            <p className="mt-1 pl-6 text-[11.5px] leading-snug text-white/55">{s.body}</p>
            <p className="mt-2 ml-6 inline-flex rounded-full bg-lime-400 px-2 py-0.5 text-[10.5px] font-extrabold text-ink">
              {s.impact}
            </p>
          </li>
        ))}
      </ul>
      <p className="relative mt-4 text-[11px] text-white/40">Potential annual impact: USD 2,470 + 3 compliance pts</p>
    </section>
  );
}

function DepartmentCard() {
  const max = Math.max(...departments.map((d) => d.budget));
  return (
    <Panel title="Spend by Department" icon={<Users />} className="lg:col-span-7" style={enter(7)}>
      <ul className="space-y-4">
        {departments.map((d) => {
          const pct = Math.round((d.spend / d.budget) * 100);
          return (
            <li key={d.name}>
              <div className="mb-1.5 flex items-baseline justify-between gap-3">
                <span className="text-[13px] font-extrabold">
                  {d.name} <span className="ml-1 text-[11px] font-semibold text-muted-foreground">{d.trips} trips</span>
                </span>
                <span className="text-[12px] text-secondary-foreground">
                  <span className="font-extrabold text-ink">{usd(d.spend)}</span> / {d.budget / 1000}K ·{" "}
                  <span className={cn("font-bold", pct > 50 ? "text-warning" : "text-success-text")}>{pct}%</span>
                </span>
              </div>
              <span className="relative block h-3 overflow-hidden rounded-full bg-muted" style={{ width: `${(d.budget / max) * 100}%` }}>
                <span
                  className={cn("absolute inset-y-0 left-0 rounded-full", pct > 50 ? "bg-brand" : "bg-lime-500")}
                  style={{ width: `${pct}%` }}
                />
              </span>
            </li>
          );
        })}
      </ul>
      <p className="mt-4 text-[11px] text-muted-foreground">Bar length = annual budget · fill = spent so far</p>
    </Panel>
  );
}

function ProductSplitCard() {
  const data = [
    { name: "Flights", value: 12200, color: INK },
    { name: "Hotels", value: 6220, color: COBALT },
  ];
  const total = data.reduce((s, d) => s + d.value, 0);
  const cabins = [
    { name: "Economy", pct: 78 },
    { name: "Premium Econ.", pct: 14 },
    { name: "Business", pct: 8 },
  ];
  return (
    <Panel title="Spend Mix" icon={<BarChart3 />} className="lg:col-span-5" style={enter(8)}>
      <div className="flex items-center gap-5">
        <div className="relative size-[128px] shrink-0">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={data}
                dataKey="value"
                innerRadius={44}
                outerRadius={62}
                startAngle={90}
                endAngle={-270}
                paddingAngle={3}
                cornerRadius={6}
                stroke="none"
                isAnimationActive={false}
              >
                {data.map((d) => (
                  <Cell key={d.name} fill={d.color} />
                ))}
              </Pie>
            </PieChart>
          </ResponsiveContainer>
          <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-[10px] font-bold text-muted-foreground">YTD</span>
            <span className="text-[16px] font-extrabold tracking-[-0.03em]">18.4K</span>
          </div>
        </div>
        <ul className="flex-1 space-y-2">
          {data.map((d) => (
            <li key={d.name} className="rounded-2xl bg-surface p-3">
              <span className="flex items-center justify-between text-[12px] font-bold">
                <span className="flex items-center gap-2">
                  <span className="size-2.5 rounded-full" style={{ background: d.color }} /> {d.name}
                </span>
                <span className="text-secondary-foreground">{Math.round((d.value / total) * 100)}%</span>
              </span>
              <span className="mt-0.5 block text-[17px] font-extrabold tracking-[-0.03em]">{usd(d.value)}</span>
            </li>
          ))}
        </ul>
      </div>
      <p className="mt-5 mb-2 text-[12px] font-bold text-secondary-foreground">Flights by cabin</p>
      <span className="flex h-3 gap-1 overflow-hidden rounded-full">
        {cabins.map((c, i) => (
          <span
            key={c.name}
            className={cn("rounded-full", i === 0 ? "bg-brand" : i === 1 ? "bg-cobalt" : "bg-lime-400")}
            style={{ width: `${c.pct}%` }}
          />
        ))}
      </span>
      <div className="mt-2 flex justify-between text-[11px] font-semibold text-secondary-foreground">
        {cabins.map((c) => (
          <span key={c.name}>
            {c.name} <span className="font-extrabold text-ink">{c.pct}%</span>
          </span>
        ))}
      </div>
    </Panel>
  );
}

/* ------------------------------------------------------------ travellers */

function TravellersCard() {
  const [sort, setSort] = useState<"spend" | "trips" | "compliance">("spend");
  const rows = [...topTravellers].sort((a, b) => b[sort] - a[sort]);
  const max = Math.max(...topTravellers.map((t) => t.spend));
  return (
    <Panel
      title="Top Travellers"
      icon={<Users />}
      className="overflow-hidden md:col-span-2 lg:col-span-7"
      style={enter(9)}
      action={
        <Seg
          value={sort}
          onChange={setSort}
          options={[
            { value: "spend", label: "Spend" },
            { value: "trips", label: "Trips" },
            { value: "compliance", label: "Compliance" },
          ]}
        />
      }
    >
      <div className="no-scrollbar -mx-5 overflow-x-auto">
        <table className="w-full min-w-[560px] border-collapse text-[12.5px]">
          <thead>
            <tr className="text-left text-[10px] font-bold tracking-[0.1em] text-muted-foreground uppercase">
              {["#", "Traveller", "Trips", "Spend", "Compliance"].map((h) => (
                <th key={h} className="border-y border-divider bg-surface px-3 py-2.5 font-bold first:pl-5 last:pr-5">
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((t, i) => (
              <tr key={t.name} className="border-b border-divider transition-colors last:border-0 hover:bg-surface">
                <td className="py-3 pr-2 pl-5 font-display text-[18px] text-muted-foreground">{i + 1}</td>
                <td className="px-3 py-3">
                  <span className="flex items-center gap-2.5">
                    <span
                      className={cn(
                        "flex size-9 items-center justify-center rounded-xl text-[11px] font-extrabold",
                        i === 0 ? "bg-brand text-lime-400" : "bg-muted",
                      )}
                    >
                      {t.initials}
                    </span>
                    <span>
                      <span className="block font-extrabold">{t.name}</span>
                      <span className="block text-[11px] text-muted-foreground">{t.dept}</span>
                    </span>
                  </span>
                </td>
                <td className="px-3 py-3 font-bold">{t.trips}</td>
                <td className="px-3 py-3">
                  <span className="block font-extrabold">{usd(t.spend)}</span>
                  <span className="mt-1 block h-1 w-24 overflow-hidden rounded-full bg-muted">
                    <span className="block h-full rounded-full bg-brand" style={{ width: `${(t.spend / max) * 100}%` }} />
                  </span>
                </td>
                <td className="px-3 py-3 pr-5">
                  <span
                    className={cn(
                      "rounded-full px-2 py-0.5 text-[11px] font-extrabold",
                      t.compliance === 100 ? "bg-success-bg text-success-text" : "bg-warning-bg text-warning",
                    )}
                  >
                    {t.compliance}%
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Panel>
  );
}

function RoutesHotelsCard() {
  const [tab, setTab] = useState<"routes" | "hotels" | "cities">("routes");
  return (
    <Panel
      title="Where you travel"
      icon={<Plane />}
      className="md:col-span-2 lg:col-span-5"
      style={enter(10)}
      action={
        <Seg
          value={tab}
          onChange={setTab}
          options={[
            { value: "routes", label: "Routes" },
            { value: "hotels", label: "Hotels" },
            { value: "cities", label: "Cities" },
          ]}
        />
      }
    >
      {tab === "routes" ? (
        <ul className="space-y-2">
          {topRoutes.map((r, i) => (
            <li key={r.route} className="flex items-center gap-3 rounded-2xl bg-surface p-3">
              <span className={cn("flex size-9 items-center justify-center rounded-xl", i === 0 ? "bg-lime-400" : "bg-card")}>
                <Plane className="size-4 -rotate-45" />
              </span>
              <span className="flex-1">
                <span className="block text-[13.5px] font-extrabold">{r.route}</span>
                <span className="block text-[11px] text-muted-foreground">Avg. fare {usd(r.avg)}</span>
              </span>
              <span className="text-right">
                <span className="block text-[18px] leading-none font-extrabold">{r.trips}</span>
                <span className="text-[10.5px] text-muted-foreground">trips</span>
              </span>
            </li>
          ))}
        </ul>
      ) : tab === "hotels" ? (
        <ul className="space-y-2">
          {topHotels.map((h, i) => (
            <li key={h.name} className="flex items-center gap-3 rounded-2xl bg-surface p-3">
              <span className={cn("flex size-9 items-center justify-center rounded-xl", i === 0 ? "bg-lime-400" : "bg-card")}>
                <Building2 className="size-4" />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block truncate text-[13.5px] font-extrabold">{h.name}</span>
                <span className="block text-[11px] text-muted-foreground">Avg. {usd(h.rate)} / night</span>
              </span>
              <span className="text-right">
                <span className="block text-[18px] leading-none font-extrabold">{h.nights}</span>
                <span className="text-[10.5px] text-muted-foreground">nights</span>
              </span>
            </li>
          ))}
        </ul>
      ) : (
        <div className="grid grid-cols-2 gap-2">
          {topDestinations.slice(0, 4).map((d) => (
            <div key={d.city} className="group relative h-[92px] overflow-hidden rounded-2xl">
              <img
                src={d.image}
                alt={d.city}
                loading="lazy"
                className="absolute inset-0 size-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/90 to-transparent" />
              <span className="absolute top-2 right-2 rounded-full bg-lime-400 px-1.5 py-px text-[10px] font-extrabold text-ink">
                {d.count}
              </span>
              <span className="absolute bottom-2 left-2.5 text-[12.5px] font-extrabold text-white">{d.city}</span>
            </div>
          ))}
        </div>
      )}
    </Panel>
  );
}

/* ------------------------------------------------------------ behaviour */

function LeadTimeCard() {
  const total = leadTime.reduce((s, b) => s + b.trips, 0);
  return (
    <Panel title="Booking Lead Time" icon={<Clock />} className="lg:col-span-4" style={enter(11)}>
      <div className="flex items-baseline gap-2">
        <span className="text-[32px] leading-none font-extrabold tracking-[-0.04em]">14.6</span>
        <span className="text-[12px] font-semibold text-muted-foreground">days avg. before departure</span>
      </div>
      <div className="mt-4 h-[140px]">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={leadTime} margin={{ top: 4, right: 0, left: 0, bottom: 0 }}>
            <XAxis dataKey="bucket" axisLine={false} tickLine={false} tick={{ fill: TICK, fontSize: 10.5 }} />
            <Tooltip
              cursor={{ fill: "rgba(18,20,24,0.04)" }}
              content={({ active, payload, label }) =>
                active && payload?.length ? (
                  <ChartTip
                    title={`${label} days ahead`}
                    rows={[{ label: "Trips", value: String(payload[0]?.value), color: LIME }]}
                  />
                ) : null
              }
            />
            <Bar dataKey="trips" radius={[8, 8, 8, 8]} isAnimationActive={false}>
              {leadTime.map((b, i) => (
                <Cell key={b.bucket} fill={i < 2 ? "#E07B0C" : i === 3 ? INK : "#D3D0C7"} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
      <p className="mt-3 flex items-start gap-1.5 text-[11.5px] text-secondary-foreground">
        <TriangleAlert className="mt-px size-3.5 shrink-0 text-warning" />
        {Math.round(((leadTime[0]!.trips + leadTime[1]!.trips) / total) * 100)}% of trips were booked within 7 days of
        departure.
      </p>
    </Panel>
  );
}

function ViolationsCard() {
  const total = violations.reduce((s, v) => s + v.count, 0);
  return (
    <Panel
      title="Policy Exceptions"
      icon={<ShieldCheck />}
      className="lg:col-span-4"
      style={enter(12)}
      action={
        <Link
          to="/policies"
          className="flex items-center gap-1 rounded-full border border-border px-2.5 py-1 text-[11.5px] font-bold transition-colors hover:border-brand hover:bg-brand hover:text-white"
        >
          Policy <ArrowUpRight className="size-3.5" />
        </Link>
      }
    >
      <div className="flex items-end gap-2">
        <span className="text-[32px] leading-none font-extrabold tracking-[-0.04em]">{total}</span>
        <span className="mb-0.5 text-[12px] font-semibold text-muted-foreground">of 48 bookings · 92% compliant</span>
      </div>
      <ul className="mt-5 space-y-3">
        {violations.map((v) => (
          <li key={v.reason}>
            <div className="mb-1 flex justify-between text-[12.5px]">
              <span className="font-semibold text-secondary-foreground">{v.reason}</span>
              <span className="font-extrabold">{v.count}</span>
            </div>
            <span className="block h-2 overflow-hidden rounded-full bg-muted">
              <span className="block h-full rounded-full" style={{ width: `${(v.count / total) * 100}%`, background: v.color }} />
            </span>
          </li>
        ))}
      </ul>
      <div className="mt-5 grid grid-cols-2 gap-2 text-center">
        <div className="rounded-2xl bg-success-bg p-2.5">
          <p className="text-[18px] font-extrabold text-success-text">5</p>
          <p className="text-[10.5px] font-bold text-success-text/80">Approved</p>
        </div>
        <div className="rounded-2xl bg-danger-bg p-2.5">
          <p className="text-[18px] font-extrabold text-destructive">1</p>
          <p className="text-[10.5px] font-bold text-destructive/80">Rejected</p>
        </div>
      </div>
    </Panel>
  );
}

function CarbonCard() {
  return (
    <Panel title="Carbon Emissions" icon={<Leaf />} className="md:col-span-2 lg:col-span-4" style={enter(13)} dark>
      <div className="flex items-baseline gap-2">
        <span className="text-[32px] leading-none font-extrabold tracking-[-0.04em]">{carbon.total}</span>
        <span className="text-[12px] font-semibold text-white/50">t CO₂e · 6 months</span>
        <span className="ml-auto inline-flex items-center gap-0.5 rounded-full bg-lime-400 px-2 py-0.5 text-[11px] font-extrabold text-ink">
          <ArrowDown className="size-3" /> {carbon.change.replace("-", "")}
        </span>
      </div>
      <div className="mt-4 h-[130px]">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={carbon.monthly} margin={{ top: 4, right: 4, left: 4, bottom: 0 }}>
            <defs>
              <linearGradient id="rp-co2" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor={LIME} stopOpacity={0.35} />
                <stop offset="100%" stopColor={LIME} stopOpacity={0} />
              </linearGradient>
            </defs>
            <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fill: "rgba(255,255,255,0.45)", fontSize: 10.5 }} />
            <Tooltip
              cursor={{ stroke: LIME, strokeDasharray: "3 3" }}
              content={({ active, payload, label }) =>
                active && payload?.length ? (
                  <ChartTip title={`${label} 2026`} rows={[{ label: "CO₂e", value: `${payload[0]?.value} t`, color: LIME }]} />
                ) : null
              }
            />
            <Area type="monotone" dataKey="value" stroke={LIME} strokeWidth={2.5} fill="url(#rp-co2)" isAnimationActive={false} />
          </AreaChart>
        </ResponsiveContainer>
      </div>
      <div className="mt-3 grid grid-cols-2 gap-2">
        <div className="rounded-2xl bg-white/[0.06] p-3">
          <p className="text-[10.5px] font-bold text-white/45">Flights</p>
          <p className="text-[17px] font-extrabold">{carbon.flights} t</p>
        </div>
        <div className="rounded-2xl bg-white/[0.06] p-3">
          <p className="text-[10.5px] font-bold text-white/45">Hotels</p>
          <p className="text-[17px] font-extrabold">{carbon.hotels} t</p>
        </div>
      </div>
    </Panel>
  );
}

/* --------------------------------------------------------------- library */

function ReportLibrary({ onAction }: { onAction: (msg: string) => void }) {
  const icon = (f: string) => (f === "PDF" ? FileText : FileSpreadsheet);
  return (
    <Panel
      title="Saved & Scheduled Reports"
      icon={<CalendarDays />}
      className="md:col-span-2 lg:col-span-8"
      style={enter(14)}
      action={<span className="text-[11.5px] font-bold text-muted-foreground">{savedReports.length} reports</span>}
    >
      <ul className="grid gap-2 sm:grid-cols-2">
        {savedReports.map((r) => {
          const Icon = icon(r.format);
          return (
            <li
              key={r.name}
              className="group flex flex-col gap-3 rounded-2xl border border-border p-4 transition-colors hover:border-ink/25 hover:bg-surface"
            >
              <div className="flex items-start gap-3">
                <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-muted transition-colors group-hover:bg-lime-400">
                  <Icon className="size-4" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-[13.5px] font-extrabold">{r.name}</span>
                  <span className="block text-[11px] text-muted-foreground">
                    {r.owner} · Last run {r.last}
                  </span>
                </span>
                <span className="rounded-md bg-brand px-1.5 py-0.5 font-mono text-[10px] font-bold text-lime-400">{r.format}</span>
              </div>
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-muted px-2 py-0.5 text-[11px] font-bold text-secondary-foreground">
                  <CalendarClock className="size-3" /> {r.schedule}
                </span>
                <span className="flex gap-1.5">
                  <button
                    aria-label={`Email ${r.name}`}
                    onClick={() => onAction(`"${r.name}" will be emailed to you shortly.`)}
                    className="flex size-8 items-center justify-center rounded-full border border-border text-secondary-foreground transition-colors hover:border-brand hover:text-ink"
                  >
                    <Mail className="size-3.5" />
                  </button>
                  <button
                    aria-label={`Download ${r.name}`}
                    onClick={() => onAction(`Preparing "${r.name}" (${r.format})…`)}
                    className="flex size-8 items-center justify-center rounded-full bg-brand text-lime-400 transition-colors hover:bg-brand-2"
                  >
                    <Download className="size-3.5" />
                  </button>
                </span>
              </div>
            </li>
          );
        })}
      </ul>
    </Panel>
  );
}

function CustomReportCard({ onAction }: { onAction: (msg: string) => void }) {
  const [metrics, setMetrics] = useState<string[]>(["Spend", "Compliance"]);
  const all = ["Spend", "Trips", "Compliance", "Savings", "Carbon", "Lead time"];
  const toggle = (m: string) => setMetrics((p) => (p.includes(m) ? p.filter((x) => x !== m) : [...p, m]));
  return (
    <section
      className="flex flex-col rounded-[16px] border border-lime-400 bg-lime-400 p-5 fade-up md:col-span-2 lg:col-span-4"
      style={enter(15)}
    >
      <span className="flex size-10 items-center justify-center rounded-xl bg-brand text-lime-400">
        <Plus className="size-5" />
      </span>
      <p className="mt-4 font-display text-[24px] leading-[1.05] text-ink">Build a custom report</p>
      <p className="mt-1.5 text-[12.5px] text-ink/70">Pick the metrics you need and we'll schedule it for you.</p>
      <div className="mt-4 mb-6 flex flex-wrap gap-1.5">
        {all.map((m) => {
          const on = metrics.includes(m);
          return (
            <button
              key={m}
              onClick={() => toggle(m)}
              aria-pressed={on}
              className={cn(
                "rounded-full border px-3 py-1.5 text-[12px] font-bold transition-colors",
                on ? "border-brand bg-brand text-white" : "border-ink/20 text-ink hover:border-brand",
              )}
            >
              {m}
            </button>
          );
        })}
      </div>
      <button
        disabled={metrics.length === 0}
        onClick={() => onAction(`Custom report created with ${metrics.join(", ")}.`)}
        className="mt-auto flex h-11 items-center justify-center gap-2 rounded-full bg-brand text-[13px] font-bold text-white transition-colors hover:bg-brand-2 disabled:opacity-40"
      >
        Create report · {metrics.length} metric{metrics.length === 1 ? "" : "s"}
        <ArrowUpRight className="size-4 text-lime-400" />
      </button>
    </section>
  );
}
