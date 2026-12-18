import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Line,
  LineChart,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import {
  ArrowUpRight,
  BadgePercent,
  Building2,
  CalendarDays,
  CircleDollarSign,
  Gauge,
  Globe2,
  HeartPulse,
  MousePointerClick,
  Network,
  PenLine,
  RefreshCw,
  ShoppingCart,
  Smartphone,
  Sparkles,
  Ticket,
  TrendingUp,
  Users,
  XCircle,
} from "lucide-react";
import { useToast } from "@/components/admin/AdminShell";
import {
  C,
  ChartTip,
  KpiGrid,
  Meter,
  PageIntro,
  Panel,
  SectionLabel,
  Seg,
  Status,
  axis,
  enter,
  pc,
  usd,
  usdK,
} from "@/components/admin/kit";
import {
  activityCategoryRevenue,
  amendments,
  apiConnections,
  bookings,
  cancellations,
  dailyTraffic,
  destinationRevenue,
  deviceSplit,
  funnel,
  hotelInventory,
  activityInventory,
  revenueSeries,
  services,
  suppliers,
} from "@/data/admin";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/admin/")({
  head: () => ({ meta: [{ title: "Admin Dashboard | BooyahGo" }] }),
  component: AdminDashboard,
});

type Range = "7d" | "30d" | "qtd" | "ytd";
const rangeFactor: Record<Range, number> = { "7d": 0.07, "30d": 0.28, qtd: 0.82, ytd: 3.1 };

function AdminDashboard() {
  const toast = useToast();
  const [range, setRange] = useState<Range>("30d");
  const f = rangeFactor[range];

  const kpis = [
    { label: "Gross booking value", value: usdK(1_284_000 * f), trend: "12.4%", icon: <CircleDollarSign />, spark: [40, 44, 41, 52, 58, 55, 63, 70] },
    { label: "Net revenue (margin)", value: usdK(182_300 * f), trend: "9.1%", icon: <TrendingUp />, spark: [12, 14, 13, 16, 18, 17, 19, 21] },
    { label: "Bookings", value: Math.round(4140 * f).toLocaleString(), trend: "7.8%", icon: <Ticket />, spark: [30, 28, 35, 33, 40, 42, 41, 46], chart: "bar" as const },
    { label: "Conversion rate", value: "2.10%", trend: "0.3 pts", icon: <MousePointerClick />, spark: [1.7, 1.8, 1.8, 1.9, 2.0, 1.9, 2.1, 2.1] },
    { label: "Avg. order value", value: usd(310), trend: "4.2%", icon: <ShoppingCart />, spark: [280, 290, 286, 300, 296, 305, 308, 310] },
    { label: "Cancellation rate", value: "6.4%", trend: "0.8 pts", bad: true, icon: <XCircle />, spark: [5, 5.4, 5.8, 6.1, 5.9, 6.2, 6.6, 6.4] },
  ];

  return (
    <div className="space-y-3">
      <PageIntro
        title="Good evening, Ayush"
        subtitle="Live performance of BooyahGo hotels & activities · Sat, 19 Dec 2026"
        actions={
          <>
            <Seg
              value={range}
              onChange={setRange}
              options={[
                { value: "7d", label: "7 days" },
                { value: "30d", label: "30 days" },
                { value: "qtd", label: "Quarter" },
                { value: "ytd", label: "Year" },
              ]}
            />
            <button
              onClick={() => toast("Dashboard refreshed — data as of a few seconds ago.")}
              className="flex h-9 items-center gap-2 rounded-lg border border-border bg-card px-3 text-[13px] font-semibold text-ink transition-colors hover:border-brand-200 hover:text-brand"
            >
              <RefreshCw className="size-4" /> Refresh
            </button>
            <Link
              to={"/admin/reports" as any}
              className="flex h-9 items-center gap-2 rounded-lg bg-brand px-3.5 text-[13px] font-semibold text-white transition-colors hover:bg-brand-2"
            >
              <CalendarDays className="size-4" /> Full reports
            </Link>
          </>
        }
      />

      <AttentionStrip />

      <KpiGrid items={kpis} cols={6} />

      <div className="grid grid-cols-1 gap-3 lg:grid-cols-12">
        <SectionLabel>Revenue</SectionLabel>
        <RevenueCard />
        <ProductMixCard />

        <TrafficCard />
        <FunnelCard />

        <SectionLabel>Products & Destinations</SectionLabel>
        <DestinationsCard />
        <CategoryCard />
        <DeviceCard />

        <SectionLabel>Operations</SectionLabel>
        <RecentBookingsCard />
        <OpsQueueCard />

        <SectionLabel>Supply & Platform</SectionLabel>
        <TopSuppliersCard />
        <ApiHealthCard />
        <InventoryCard />
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ attention */

function AttentionStrip() {
  const pendingCx = cancellations.filter((c) => c.status === "Requested").length;
  const pendingAm = amendments.filter((a) => a.status === "Requested").length;
  const degraded = apiConnections.filter((a) => a.active && a.health !== "Healthy").length;
  const failed = bookings.filter((b) => b.status === "Failed" || b.status === "On hold").length;
  const items = [
    { icon: <XCircle />, text: `${pendingCx} cancellation requests awaiting review`, to: "/admin/cancellations" },
    { icon: <PenLine />, text: `${pendingAm} amendment requests pending`, to: "/admin/amendments" },
    { icon: <Network />, text: `${degraded} supplier APIs degraded`, to: "/admin/api-hub" },
    { icon: <Ticket />, text: `${failed} bookings failed or on hold`, to: "/admin/bookings" },
  ];
  return (
    <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 xl:grid-cols-4">
      {items.map((it, i) => (
        <Link
          key={it.to}
          to={it.to as any}
          className="group flex items-center gap-3 rounded-xl border border-border bg-card px-3.5 py-3 text-[13px] font-semibold text-ink fade-up lift"
          style={enter(i)}
        >
          <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-warning-bg text-warning [&>svg]:size-4">{it.icon}</span>
          <span className="min-w-0 flex-1 truncate">{it.text}</span>
          <ArrowUpRight className="size-4 shrink-0 text-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-brand" />
        </Link>
      ))}
    </div>
  );
}

/* ------------------------------------------------------------------ revenue */

function RevenueCard() {
  const [metric, setMetric] = useState<"gbv" | "margin" | "bookings">("gbv");
  const data = revenueSeries;
  return (
    <Panel
      title="Revenue trend"
      sub="2026"
      icon={<TrendingUp />}
      className="lg:col-span-8"
      style={enter(6)}
      action={
        <Seg
          value={metric}
          onChange={setMetric}
          options={[
            { value: "gbv", label: "GBV" },
            { value: "margin", label: "Margin" },
            { value: "bookings", label: "Bookings" },
          ]}
        />
      }
    >
      <div className="h-[280px]">
        <ResponsiveContainer width="100%" height="100%">
          {metric === "gbv" ? (
            <BarChart data={data} margin={{ top: 8, right: 4, left: -8, bottom: 0 }}>
              <CartesianGrid vertical={false} stroke={C.grid} />
              <XAxis dataKey="m" {...axis} />
              <YAxis {...axis} tickFormatter={(v) => `${Math.round(v / 1000)}k`} />
              <Tooltip cursor={{ fill: "rgba(11,58,151,0.04)" }} content={<ChartTip fmt={(v) => usd(v)} />} />
              <Bar dataKey="hotel" name="Hotels" stackId="a" fill={C.brand} radius={[0, 0, 4, 4]} />
              <Bar dataKey="activity" name="Activities" stackId="a" fill={C.sky} radius={[4, 4, 0, 0]} />
            </BarChart>
          ) : metric === "margin" ? (
            <AreaChart data={data} margin={{ top: 8, right: 4, left: -8, bottom: 0 }}>
              <defs>
                <linearGradient id="mg" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor={C.sky} stopOpacity={0.35} />
                  <stop offset="100%" stopColor={C.sky} stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid vertical={false} stroke={C.grid} />
              <XAxis dataKey="m" {...axis} />
              <YAxis {...axis} tickFormatter={(v) => `${Math.round(v / 1000)}k`} />
              <Tooltip content={<ChartTip fmt={(v) => usd(v)} />} />
              <Area type="monotone" dataKey="margin" name="Margin" stroke={C.brand} strokeWidth={2.5} fill="url(#mg)" />
            </AreaChart>
          ) : (
            <LineChart data={data} margin={{ top: 8, right: 4, left: -8, bottom: 0 }}>
              <CartesianGrid vertical={false} stroke={C.grid} />
              <XAxis dataKey="m" {...axis} />
              <YAxis {...axis} />
              <Tooltip content={<ChartTip />} />
              <Line type="monotone" dataKey="bookings" name="Bookings" stroke={C.brand} strokeWidth={2.5} dot={{ r: 3, fill: C.sky, stroke: "#fff" }} />
            </LineChart>
          )}
        </ResponsiveContainer>
      </div>
      <div className="mt-3 flex flex-wrap gap-4 text-[12px] text-secondary-foreground">
        <span className="flex items-center gap-1.5"><span className="size-2 rounded-full bg-brand" /> Hotels</span>
        <span className="flex items-center gap-1.5"><span className="size-2 rounded-full bg-lime-400" /> Activities</span>
      </div>
    </Panel>
  );
}

function ProductMixCard() {
  const hotel = revenueSeries.reduce((s, r) => s + r.hotel, 0);
  const activity = revenueSeries.reduce((s, r) => s + r.activity, 0);
  const total = hotel + activity;
  const data = [
    { name: "Hotels", value: hotel },
    { name: "Activities", value: activity },
  ];
  return (
    <Panel title="Product mix" icon={<Building2 />} className="lg:col-span-4" style={enter(7)} dark>
      <div className="relative mx-auto h-[190px] w-[190px]">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie data={data} dataKey="value" innerRadius={62} outerRadius={88} paddingAngle={3} stroke="none">
              <Cell fill="#ffffff" />
              <Cell fill={C.sky} />
            </Pie>
          </PieChart>
        </ResponsiveContainer>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-[11px] text-white/60">GBV 2026</span>
          <span className="text-[22px] font-extrabold tracking-tight">{usdK(total)}</span>
        </div>
      </div>
      <div className="mt-4 space-y-3">
        {[
          { label: "Hotels", v: hotel, cls: "bg-white" },
          { label: "Activities", v: activity, cls: "bg-lime-400" },
        ].map((r) => (
          <div key={r.label}>
            <div className="flex items-center justify-between text-[12.5px]">
              <span className="flex items-center gap-2"><span className={cn("size-2 rounded-full", r.cls)} /> {r.label}</span>
              <span className="font-bold">{usdK(r.v)} · {Math.round((r.v / total) * 100)}%</span>
            </div>
            <span className="mt-1.5 block h-1.5 overflow-hidden rounded-full bg-white/15">
              <span className={cn("block h-full rounded-full", r.cls)} style={{ width: `${(r.v / total) * 100}%` }} />
            </span>
          </div>
        ))}
      </div>
      <p className="mt-4 rounded-xl bg-white/10 px-3 py-2.5 text-[12px] text-white/80">
        <Sparkles className="mr-1.5 inline size-3.5 text-lime-300" />
        Activities attach rate is <b className="text-white">31%</b> — up 6 pts after the itinerary builder launch.
      </p>
    </Panel>
  );
}

function TrafficCard() {
  return (
    <Panel title="Traffic & bookings" sub="Last 30 days" icon={<Globe2 />} className="lg:col-span-8" style={enter(8)}>
      <div className="h-[240px]">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={dailyTraffic} margin={{ top: 8, right: 4, left: -8, bottom: 0 }}>
            <defs>
              <linearGradient id="tv" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor={C.brand} stopOpacity={0.18} />
                <stop offset="100%" stopColor={C.brand} stopOpacity={0} />
              </linearGradient>
              <linearGradient id="ts" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor={C.sky} stopOpacity={0.25} />
                <stop offset="100%" stopColor={C.sky} stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid vertical={false} stroke={C.grid} />
            <XAxis dataKey="d" {...axis} interval={3} />
            <YAxis {...axis} tickFormatter={(v) => `${Math.round(v / 1000)}k`} />
            <Tooltip content={<ChartTip />} />
            <Area type="monotone" dataKey="visits" name="Visits" stroke={C.brand} strokeWidth={2} fill="url(#tv)" />
            <Area type="monotone" dataKey="searches" name="Searches" stroke={C.sky} strokeWidth={2} fill="url(#ts)" />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </Panel>
  );
}

function FunnelCard() {
  const top = funnel[0]!.value;
  return (
    <Panel title="Conversion funnel" icon={<Gauge />} className="lg:col-span-4" style={enter(9)}>
      <div className="space-y-3">
        {funnel.map((s, i) => {
          const pct = (s.value / top) * 100;
          const prev = i > 0 ? funnel[i - 1]!.value : s.value;
          return (
            <div key={s.stage}>
              <div className="flex items-center justify-between text-[12.5px]">
                <span className="font-semibold text-ink">{s.stage}</span>
                <span className="text-secondary-foreground">
                  <b className="text-ink">{s.value.toLocaleString()}</b>
                  {i > 0 ? <span className="ml-1.5 text-[11px]">({Math.round((s.value / prev) * 100)}%)</span> : null}
                </span>
              </div>
              <div className="mt-1.5 h-6 overflow-hidden rounded-md bg-surface">
                <div
                  className="h-full rounded-md"
                  style={{ width: `${Math.max(pct, 3)}%`, background: `linear-gradient(90deg, ${C.brand}, ${C.sky})`, opacity: 1 - i * 0.12 }}
                />
              </div>
            </div>
          );
        })}
      </div>
      <p className="mt-4 text-[12px] text-muted-foreground">
        Overall conversion <b className="text-ink">{((funnel[4]!.value / top) * 100).toFixed(2)}%</b> · checkout drop-off is the biggest leak.
      </p>
    </Panel>
  );
}

/* ------------------------------------------------------------------ products */

function DestinationsCard() {
  return (
    <Panel title="Top destinations" icon={<Globe2 />} className="lg:col-span-6" style={enter(10)}>
      <div className="h-[260px]">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={destinationRevenue} layout="vertical" margin={{ top: 0, right: 8, left: 8, bottom: 0 }}>
            <CartesianGrid horizontal={false} stroke={C.grid} />
            <XAxis type="number" {...axis} tickFormatter={(v) => `${Math.round(v / 1000)}k`} />
            <YAxis type="category" dataKey="city" {...axis} width={70} />
            <Tooltip cursor={{ fill: "rgba(11,58,151,0.04)" }} content={<ChartTip fmt={(v) => usd(v)} />} />
            <Bar dataKey="hotel" name="Hotels" stackId="a" fill={C.brand} />
            <Bar dataKey="activity" name="Activities" stackId="a" fill={C.sky} radius={[0, 4, 4, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </Panel>
  );
}

function CategoryCard() {
  const max = Math.max(...activityCategoryRevenue.map((c) => c.value));
  return (
    <Panel title="Activity categories" icon={<Sparkles />} className="lg:col-span-3" style={enter(11)}>
      <ul className="space-y-3">
        {activityCategoryRevenue.map((c) => (
          <li key={c.name}>
            <div className="flex items-center justify-between text-[12.5px]">
              <span className="font-semibold text-ink">{c.name}</span>
              <span className="font-bold">{usdK(c.value)}</span>
            </div>
            <Meter value={(c.value / max) * 100} tone="sky" className="mt-1.5" />
          </li>
        ))}
      </ul>
    </Panel>
  );
}

function DeviceCard() {
  return (
    <Panel title="Booking channels" icon={<Smartphone />} className="lg:col-span-3" style={enter(12)}>
      <div className="mx-auto h-[150px] w-[150px]">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie data={deviceSplit} dataKey="value" innerRadius={44} outerRadius={70} paddingAngle={2} stroke="none">
              {deviceSplit.map((_, i) => (
                <Cell key={i} fill={pc(i)} />
              ))}
            </Pie>
            <Tooltip content={<ChartTip fmt={(v) => `${v}%`} />} />
          </PieChart>
        </ResponsiveContainer>
      </div>
      <ul className="mt-3 space-y-1.5 text-[12.5px]">
        {deviceSplit.map((d, i) => (
          <li key={d.name} className="flex items-center justify-between">
            <span className="flex items-center gap-2"><span className="size-2 rounded-full" style={{ background: pc(i) }} /> {d.name}</span>
            <b>{d.value}%</b>
          </li>
        ))}
      </ul>
    </Panel>
  );
}

/* ------------------------------------------------------------------ ops */

function RecentBookingsCard() {
  const rows = useMemo(() => [...bookings].sort((a, b) => b.bookedOn.localeCompare(a.bookedOn)).slice(0, 7), []);
  return (
    <Panel
      title="Recent bookings"
      icon={<Ticket />}
      className="lg:col-span-8"
      style={enter(13)}
      flush
      action={
        <Link to={"/admin/bookings" as any} className="group flex items-center gap-1 rounded-md px-2 py-1 text-[12.5px] font-semibold text-brand hover:bg-brand-50">
          View all <ArrowUpRight className="size-3.5" />
        </Link>
      }
    >
      <div className="no-scrollbar overflow-x-auto">
        <table className="w-full min-w-[680px] border-collapse text-[12.5px]">
          <thead>
            <tr className="text-left text-[10px] font-bold tracking-[0.1em] text-muted-foreground uppercase">
              {["Reference", "Product", "Customer", "Travel", "Total", "Status"].map((h) => (
                <th key={h} className="border-y border-divider bg-surface px-3 py-2.5 first:pl-5 last:pr-5">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((b) => (
              <tr key={b.ref} className="border-b border-divider last:border-0 hover:bg-surface">
                <td className="py-3 pr-3 pl-5 font-mono text-[12px] font-semibold text-brand">{b.ref}</td>
                <td className="px-3 py-3">
                  <span className="block max-w-[220px] truncate font-semibold text-ink">{b.item}</span>
                  <span className="text-[11px] text-muted-foreground">{b.product} · {b.city}</span>
                </td>
                <td className="px-3 py-3">{b.customer}</td>
                <td className="px-3 py-3 text-secondary-foreground">{b.travelDate}</td>
                <td className="px-3 py-3 font-bold">{usd(b.total)}</td>
                <td className="py-3 pr-5 pl-3"><Status value={b.status} /></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Panel>
  );
}

function OpsQueueCard() {
  const counts = {
    cancel: cancellations.filter((c) => c.status === "Requested").length,
    amend: amendments.filter((a) => a.status === "Requested").length,
    hold: bookings.filter((b) => b.status === "On hold").length,
    pending: bookings.filter((b) => b.status === "Pending").length,
  };
  const rows = [
    { label: "Cancellations to review", n: counts.cancel, to: "/admin/cancellations", icon: <XCircle /> },
    { label: "Amendments to review", n: counts.amend, to: "/admin/amendments", icon: <PenLine /> },
    { label: "Bookings on hold", n: counts.hold, to: "/admin/bookings", icon: <Ticket /> },
    { label: "Awaiting supplier confirmation", n: counts.pending, to: "/admin/bookings", icon: <RefreshCw /> },
  ];
  const refundDue = cancellations.filter((c) => c.status === "Approved" || c.status === "Processing").reduce((s, c) => s + c.refund, 0);
  return (
    <Panel title="Operations queue" icon={<Users />} className="lg:col-span-4" style={enter(14)}>
      <ul className="space-y-2">
        {rows.map((r) => (
          <li key={r.label}>
            <Link to={r.to as any} className="flex items-center gap-3 rounded-xl border border-border px-3 py-2.5 transition-colors hover:border-brand-200 hover:bg-brand-50">
              <span className="flex size-8 items-center justify-center rounded-lg bg-muted text-ink [&>svg]:size-4">{r.icon}</span>
              <span className="flex-1 text-[13px] font-semibold text-ink">{r.label}</span>
              <span className={cn("flex h-6 min-w-6 items-center justify-center rounded-full px-2 text-[12px] font-bold", r.n ? "bg-coral text-white" : "bg-muted text-muted-foreground")}>{r.n}</span>
            </Link>
          </li>
        ))}
      </ul>
      <div className="mt-4 rounded-xl bg-surface p-3.5">
        <p className="text-[12px] text-muted-foreground">Refunds due to customers</p>
        <p className="mt-0.5 text-[22px] font-extrabold tracking-tight text-ink">{usd(refundDue)}</p>
      </div>
    </Panel>
  );
}

/* ------------------------------------------------------------------ supply */

function TopSuppliersCard() {
  const rows = [...suppliers].sort((a, b) => b.revenue - a.revenue).slice(0, 5);
  const max = rows[0]!.revenue;
  return (
    <Panel
      title="Top suppliers"
      icon={<BadgePercent />}
      className="lg:col-span-5"
      style={enter(15)}
      action={<Link to={"/admin/suppliers" as any} className="flex items-center gap-1 rounded-md px-2 py-1 text-[12.5px] font-semibold text-brand hover:bg-brand-50">Manage <ArrowUpRight className="size-3.5" /></Link>}
    >
      <ul className="space-y-3.5">
        {rows.map((s, i) => (
          <li key={s.id} className="flex items-center gap-3">
            <span className="w-4 font-display text-[16px] text-muted-foreground">{i + 1}</span>
            <div className="min-w-0 flex-1">
              <div className="flex items-center justify-between gap-2 text-[12.5px]">
                <span className="truncate font-semibold text-ink">{s.name}</span>
                <span className="font-bold">{usdK(s.revenue)}</span>
              </div>
              <Meter value={(s.revenue / max) * 100} className="mt-1.5" />
            </div>
            <Status value={s.status} />
          </li>
        ))}
      </ul>
    </Panel>
  );
}

function ApiHealthCard() {
  return (
    <Panel
      title="API & system health"
      icon={<HeartPulse />}
      className="lg:col-span-4"
      style={enter(16)}
      action={<Link to={"/admin/health" as any} className="flex items-center gap-1 rounded-md px-2 py-1 text-[12.5px] font-semibold text-brand hover:bg-brand-50">Details <ArrowUpRight className="size-3.5" /></Link>}
    >
      <ul className="space-y-2">
        {apiConnections.filter((a) => a.env === "Production").slice(0, 6).map((a) => (
          <li key={a.id} className="flex items-center gap-2.5 text-[12.5px]">
            <span className={cn("size-2 shrink-0 rounded-full", !a.active ? "bg-hold" : a.health === "Healthy" ? "bg-success" : a.health === "Degraded" ? "bg-warning" : "bg-destructive")} />
            <span className="min-w-0 flex-1 truncate font-semibold text-ink">{a.name}</span>
            <span className="text-muted-foreground">{a.active ? `${a.latency} ms` : "off"}</span>
          </li>
        ))}
      </ul>
      <div className="mt-4 grid grid-cols-2 gap-2">
        <div className="rounded-xl bg-surface p-3">
          <p className="text-[11px] text-muted-foreground">Services up</p>
          <p className="text-[18px] font-extrabold">{services.filter((s) => s.status === "Operational").length}/{services.length}</p>
        </div>
        <div className="rounded-xl bg-surface p-3">
          <p className="text-[11px] text-muted-foreground">API success (24h)</p>
          <p className="text-[18px] font-extrabold">98.6%</p>
        </div>
      </div>
    </Panel>
  );
}

function InventoryCard() {
  const h = hotelInventory;
  const a = activityInventory;
  const hOcc = Math.round((h.reduce((s, x) => s + x.sold, 0) / h.reduce((s, x) => s + x.allotment, 0)) * 100);
  const aOcc = Math.round((a.reduce((s, x) => s + x.booked, 0) / a.reduce((s, x) => s + x.capacity, 0)) * 100);
  return (
    <Panel title="Inventory status" icon={<Building2 />} className="lg:col-span-3" style={enter(17)}>
      {[
        { label: "Hotels", active: h.filter((x) => x.active).length, total: h.length, occ: hOcc, to: "/admin/inventory/hotels" },
        { label: "Activities", active: a.filter((x) => x.active).length, total: a.length, occ: aOcc, to: "/admin/inventory/activities" },
      ].map((r) => (
        <Link key={r.label} to={r.to as any} className="mb-2 block rounded-xl border border-border p-3 transition-colors last:mb-0 hover:border-brand-200 hover:bg-brand-50">
          <div className="flex items-center justify-between text-[13px]">
            <span className="font-semibold text-ink">{r.label}</span>
            <span className="text-[12px] text-muted-foreground">{r.active}/{r.total} live</span>
          </div>
          <div className="mt-2 flex items-center justify-between text-[11.5px] text-secondary-foreground">
            <span>Allotment sold</span>
            <b className="text-ink">{r.occ}%</b>
          </div>
          <Meter value={r.occ} tone="sky" className="mt-1" />
        </Link>
      ))}
    </Panel>
  );
}
