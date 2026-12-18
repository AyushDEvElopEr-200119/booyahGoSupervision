import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { Bar, BarChart, CartesianGrid, Cell, Line, LineChart, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import {
  BarChart3,
  CalendarClock,
  CircleDollarSign,
  CreditCard,
  FileSpreadsheet,
  FileText,
  Filter,
  Globe2,
  Mail,
  Repeat,
  ShoppingBag,
  Sparkles,
  Ticket,
  Trash2,
  UserPlus,
  Users,
} from "lucide-react";
import { useToast } from "@/components/admin/AdminShell";
import {
  Btn,
  C,
  ChartTip,
  DataTable,
  ExportBtn,
  FieldRow,
  In,
  IconBtn,
  KpiGrid,
  MiniSelect,
  Modal,
  PageIntro,
  Panel,
  Pill,
  Sel,
  SectionLabel,
  Seg,
  Toggle,
  axis,
  downloadCsv,
  enter,
  pc,
  usd,
  usdK,
} from "@/components/admin/kit";
import { bookings, customers, destinations, hotelInventory, activityInventory, months, revenueSeries, type Booking } from "@/data/admin";

export const Route = createFileRoute("/admin/reports")({
  head: () => ({ meta: [{ title: "B2C Reports | BooyahGo Admin" }] }),
  component: ReportsPage,
});

type Tab = "sales" | "customers" | "products" | "payments";

function ReportsPage() {
  const toast = useToast();
  const [tab, setTab] = useState<Tab>("sales");
  const [product, setProduct] = useState<"all" | "Hotel" | "Activity">("all");
  const [city, setCity] = useState<string>("all");
  const [period, setPeriod] = useState<"mtd" | "qtd" | "ytd">("ytd");

  const filtered = useMemo(
    () => bookings.filter((b) => (product === "all" || b.product === product) && (city === "all" || b.city === city)),
    [product, city],
  );

  const exportSales = () =>
    downloadCsv(
      `BooyahGo_B2C_${tab}_report.csv`,
      ["Reference", "Product", "Item", "City", "Customer", "Booked", "Travel", "Net", "Markup", "Discount", "Total", "Status", "Channel"],
      filtered.map((b) => [b.ref, b.product, b.item, b.city, b.customer, b.bookedOn, b.travelDate, b.net, b.markup, b.discount, b.total, b.status, b.channel]),
    );

  return (
    <div className="space-y-3">
      <PageIntro
        title={<>B2C Reports <em className="text-lime-500">&amp; Analytics</em></>}
        subtitle="Sales, customers, products and payments across the BooyahGo consumer channels."
        actions={
          <>
            <Seg value={period} onChange={setPeriod} options={[{ value: "mtd", label: "Month" }, { value: "qtd", label: "Quarter" }, { value: "ytd", label: "Year to date" }]} />
            <ExportBtn onClick={exportSales} />
          </>
        }
      />

      <div className="flex flex-wrap items-center gap-2 rounded-[14px] border border-border bg-card p-2 fade-up">
        <div className="flex items-center gap-1 overflow-x-auto no-scrollbar">
          {([
            ["sales", "Sales", <CircleDollarSign key="s" className="size-4" />],
            ["customers", "Customers", <Users key="c" className="size-4" />],
            ["products", "Products", <ShoppingBag key="p" className="size-4" />],
            ["payments", "Payments", <CreditCard key="y" className="size-4" />],
          ] as const).map(([v, l, icon]) => (
            <button
              key={v}
              onClick={() => setTab(v)}
              className={`flex h-9 items-center gap-2 rounded-lg px-3.5 text-[13px] font-semibold transition-colors ${tab === v ? "bg-brand text-white" : "text-secondary-foreground hover:bg-surface hover:text-ink"}`}
            >
              {icon}
              {l}
            </button>
          ))}
        </div>
        <div className="ml-auto flex flex-wrap items-center gap-2">
          <Filter className="size-4 text-muted-foreground" />
          <MiniSelect label="Product" value={product} onChange={setProduct} options={[{ value: "all", label: "All products" }, { value: "Hotel", label: "Hotels" }, { value: "Activity", label: "Activities" }]} />
          <MiniSelect label="Destination" value={city} onChange={setCity} options={[{ value: "all", label: "All destinations" }, ...destinations.map((d) => ({ value: d, label: d }))]} />
        </div>
      </div>

      {tab === "sales" ? <SalesTab rows={filtered} /> : null}
      {tab === "customers" ? <CustomersTab /> : null}
      {tab === "products" ? <ProductsTab product={product} /> : null}
      {tab === "payments" ? <PaymentsTab rows={filtered} /> : null}

      <div className="grid grid-cols-1 gap-3 lg:grid-cols-12">
        <SectionLabel>Report library & schedules</SectionLabel>
        <ScheduledReports onToast={toast} />
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ sales */

function SalesTab({ rows }: { rows: Booking[] }) {
  const gross = rows.reduce((s, b) => s + b.total, 0);
  const margin = rows.reduce((s, b) => s + b.markup, 0);
  const disc = rows.reduce((s, b) => s + b.discount, 0);
  const confirmed = rows.filter((b) => b.status !== "Cancelled" && b.status !== "Failed");
  const scale = 64; // sample → full-population scaling for the demo
  const byChannel = ["Web", "iOS", "Android", "Call centre"].map((c) => ({
    name: c,
    value: rows.filter((b) => b.channel === c).reduce((s, b) => s + b.total, 0),
  }));
  const byCity = destinations
    .map((d) => ({ city: d, value: rows.filter((b) => b.city === d).reduce((s, b) => s + b.total, 0) }))
    .filter((x) => x.value > 0)
    .sort((a, b) => b.value - a.value);

  return (
    <>
      <KpiGrid
        cols={5}
        items={[
          { label: "Gross sales", value: usdK(gross * scale), trend: "11.2%", icon: <CircleDollarSign />, spark: revenueSeries.map((r) => r.hotel + r.activity) },
          { label: "Net margin", value: usdK(margin * scale), trend: "8.6%", icon: <BarChart3 />, spark: revenueSeries.map((r) => r.margin) },
          { label: "Discounts given", value: usdK(disc * scale), trend: "3.1%", bad: true, icon: <Sparkles />, note: `${((disc / Math.max(gross, 1)) * 100).toFixed(1)}% of gross` },
          { label: "Confirmed bookings", value: (confirmed.length * scale).toLocaleString(), trend: "6.9%", icon: <Ticket />, spark: revenueSeries.map((r) => r.bookings), chart: "bar" },
          { label: "Avg. basket", value: usd(gross / Math.max(rows.length, 1)), trend: "2.4%", icon: <ShoppingBag />, note: "Per booking" },
        ]}
      />
      <div className="grid grid-cols-1 gap-3 lg:grid-cols-12">
        <Panel title="Monthly sales vs. margin" icon={<BarChart3 />} className="lg:col-span-8" style={enter(5)}>
          <div className="h-[280px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={revenueSeries} margin={{ top: 8, right: 4, left: -8, bottom: 0 }}>
                <CartesianGrid vertical={false} stroke={C.grid} />
                <XAxis dataKey="m" {...axis} />
                <YAxis {...axis} tickFormatter={(v) => `${Math.round(v / 1000)}k`} />
                <Tooltip cursor={{ fill: "rgba(11,58,151,0.04)" }} content={<ChartTip fmt={(v) => usd(v)} />} />
                <Bar dataKey="hotel" name="Hotels" fill={C.brand} radius={[4, 4, 0, 0]} />
                <Bar dataKey="activity" name="Activities" fill={C.sky} radius={[4, 4, 0, 0]} />
                <Bar dataKey="margin" name="Margin" fill={C.pale} radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Panel>
        <Panel title="Sales by channel" icon={<Globe2 />} className="lg:col-span-4" style={enter(6)}>
          <div className="mx-auto h-[170px] w-[170px]">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={byChannel} dataKey="value" innerRadius={50} outerRadius={80} paddingAngle={2} stroke="none">
                  {byChannel.map((_, i) => <Cell key={i} fill={pc(i)} />)}
                </Pie>
                <Tooltip content={<ChartTip fmt={(v) => usd(v)} />} />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <ul className="mt-3 space-y-2 text-[12.5px]">
            {byChannel.map((c, i) => (
              <li key={c.name} className="flex items-center justify-between">
                <span className="flex items-center gap-2"><span className="size-2 rounded-full" style={{ background: pc(i) }} />{c.name}</span>
                <b>{usd(c.value)}</b>
              </li>
            ))}
          </ul>
        </Panel>
        <Panel title="Sales by destination" icon={<Globe2 />} className="lg:col-span-5" style={enter(7)}>
          <ul className="space-y-3">
            {byCity.slice(0, 7).map((c) => (
              <li key={c.city}>
                <div className="flex justify-between text-[12.5px]"><span className="font-semibold">{c.city}</span><b>{usd(c.value)}</b></div>
                <span className="mt-1.5 block h-1.5 overflow-hidden rounded-full bg-muted"><span className="block h-full rounded-full bg-brand" style={{ width: `${(c.value / byCity[0]!.value) * 100}%` }} /></span>
              </li>
            ))}
          </ul>
        </Panel>
        <Panel title="Booking ledger" icon={<FileText />} className="lg:col-span-7" style={enter(8)} flush>
          <DataTable
            rows={rows}
            rowKey={(b) => b.ref}
            pageSize={6}
            minWidth={620}
            columns={[
              { key: "ref", header: "Ref", render: (b) => <span className="font-mono text-[12px] font-semibold text-brand">{b.ref}</span> },
              { key: "item", header: "Item", render: (b) => <span className="block max-w-[180px] truncate font-semibold">{b.item}</span> },
              { key: "net", header: "Net", render: (b) => usd(b.net), sort: (b) => b.net },
              { key: "mk", header: "Markup", render: (b) => <span className="text-success-text">+{usd(b.markup)}</span>, sort: (b) => b.markup },
              { key: "total", header: "Total", render: (b) => <b>{usd(b.total)}</b>, sort: (b) => b.total },
            ]}
          />
        </Panel>
      </div>
    </>
  );
}

/* ------------------------------------------------------------------ customers */

function CustomersTab() {
  const newCust = months.map((m, i) => ({ m, new: 820 + i * 64 + Math.round(Math.sin(i) * 120), returning: 410 + i * 51 }));
  const cohorts = ["Jul", "Aug", "Sep", "Oct", "Nov", "Dec"].map((m, i) => ({ m, cells: Array.from({ length: 6 - i }, (_, j) => (j === 0 ? 100 : Math.round(100 * Math.pow(0.62, j) + i))) }));
  const top = [...customers].sort((a, b) => b.spend - a.spend).slice(0, 8);
  return (
    <>
      <KpiGrid
        cols={4}
        items={[
          { label: "Total customers", value: "27,026", trend: "9.4%", icon: <Users />, spark: newCust.map((n) => n.new + n.returning) },
          { label: "New this period", value: "1,524", trend: "12.1%", icon: <UserPlus />, spark: newCust.map((n) => n.new), chart: "bar" },
          { label: "Repeat rate", value: "38%", trend: "2 pts", icon: <Repeat />, note: "Booked 2+ times" },
          { label: "Customer LTV", value: usd(1340), trend: "5.0%", icon: <CircleDollarSign />, note: "12-month value" },
        ]}
      />
      <div className="grid grid-cols-1 gap-3 lg:grid-cols-12">
        <Panel title="New vs. returning customers" icon={<UserPlus />} className="lg:col-span-7" style={enter(5)}>
          <div className="h-[260px]">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={newCust} margin={{ top: 8, right: 4, left: -8, bottom: 0 }}>
                <CartesianGrid vertical={false} stroke={C.grid} />
                <XAxis dataKey="m" {...axis} />
                <YAxis {...axis} />
                <Tooltip content={<ChartTip />} />
                <Line type="monotone" dataKey="new" name="New" stroke={C.brand} strokeWidth={2.5} dot={false} />
                <Line type="monotone" dataKey="returning" name="Returning" stroke={C.sky} strokeWidth={2.5} dot={false} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </Panel>
        <Panel title="Retention cohorts" sub="% rebooking by month" icon={<Repeat />} className="lg:col-span-5" style={enter(6)}>
          <div className="overflow-x-auto no-scrollbar">
            <table className="w-full text-[11.5px]">
              <thead>
                <tr className="text-muted-foreground"><th className="pb-2 text-left font-semibold">Cohort</th>{[0, 1, 2, 3, 4, 5].map((n) => <th key={n} className="pb-2 font-semibold">M{n}</th>)}</tr>
              </thead>
              <tbody>
                {cohorts.map((c) => (
                  <tr key={c.m}>
                    <td className="py-1 pr-2 font-semibold">{c.m}</td>
                    {Array.from({ length: 6 }, (_, j) => {
                      const v = c.cells[j];
                      return (
                        <td key={j} className="p-0.5">
                          {v !== undefined ? (
                            <span className="flex h-8 items-center justify-center rounded-md font-bold" style={{ background: `rgba(11,58,151,${0.08 + (v / 100) * 0.85})`, color: v > 45 ? "#fff" : "#0f1a33" }}>{v}%</span>
                          ) : <span className="block h-8 rounded-md bg-surface" />}
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Panel>
        <Panel title="Top customers" icon={<Users />} className="lg:col-span-12" style={enter(7)} flush>
          <DataTable
            rows={top}
            rowKey={(c) => c.id}
            pageSize={8}
            columns={[
              { key: "name", header: "Customer", render: (c) => <span><b className="block">{c.name}</b><span className="text-[11px] text-muted-foreground">{c.email}</span></span> },
              { key: "country", header: "Country", render: (c) => c.country },
              { key: "tier", header: "Tier", render: (c) => <Pill tone={c.tier === "Platinum" ? "brand" : c.tier === "Gold" ? "info" : "neutral"}>{c.tier}</Pill> },
              { key: "b", header: "Bookings", render: (c) => c.bookings, sort: (c) => c.bookings },
              { key: "spend", header: "Lifetime spend", render: (c) => <b>{usd(c.spend)}</b>, sort: (c) => c.spend },
              { key: "ch", header: "Main channel", render: (c) => c.channel },
            ]}
          />
        </Panel>
      </div>
    </>
  );
}

/* ------------------------------------------------------------------ products */

function ProductsTab({ product }: { product: "all" | "Hotel" | "Activity" }) {
  const hotels = [...hotelInventory].sort((a, b) => b.sold * b.rate - a.sold * a.rate);
  const activities = [...activityInventory].sort((a, b) => b.booked * b.price - a.booked * a.price);
  return (
    <div className="grid grid-cols-1 gap-3 lg:grid-cols-12">
      {product !== "Activity" ? (
        <Panel title="Hotel performance" icon={<ShoppingBag />} className={product === "Hotel" ? "lg:col-span-12" : "lg:col-span-6"} style={enter(1)} flush>
          <DataTable
            rows={hotels}
            rowKey={(h) => h.id}
            pageSize={8}
            minWidth={560}
            columns={[
              { key: "n", header: "Hotel", render: (h) => <span><b className="block max-w-[200px] truncate">{h.name}</b><span className="text-[11px] text-muted-foreground">{h.city} · {h.stars}★</span></span> },
              { key: "rn", header: "Room nights", render: (h) => h.sold * 3, sort: (h) => h.sold },
              { key: "adr", header: "ADR", render: (h) => usd(h.rate), sort: (h) => h.rate },
              { key: "rev", header: "Revenue", render: (h) => <b>{usd(h.sold * h.rate * 3)}</b>, sort: (h) => h.sold * h.rate },
            ]}
          />
        </Panel>
      ) : null}
      {product !== "Hotel" ? (
        <Panel title="Activity performance" icon={<Sparkles />} className={product === "Activity" ? "lg:col-span-12" : "lg:col-span-6"} style={enter(2)} flush>
          <DataTable
            rows={activities}
            rowKey={(a) => a.id}
            pageSize={8}
            minWidth={560}
            columns={[
              { key: "n", header: "Activity", render: (a) => <span><b className="block max-w-[200px] truncate">{a.name}</b><span className="text-[11px] text-muted-foreground">{a.city} · {a.category}</span></span> },
              { key: "pax", header: "Pax", render: (a) => a.booked * 4, sort: (a) => a.booked },
              { key: "p", header: "Avg. price", render: (a) => usd(a.price), sort: (a) => a.price },
              { key: "rev", header: "Revenue", render: (a) => <b>{usd(a.booked * a.price * 4)}</b>, sort: (a) => a.booked * a.price },
            ]}
          />
        </Panel>
      ) : null}
    </div>
  );
}

/* ------------------------------------------------------------------ payments */

function PaymentsTab({ rows }: { rows: Booking[] }) {
  const methods = [
    { name: "Credit / debit card", value: 61 },
    { name: "Apple Pay", value: 17 },
    { name: "Google Pay", value: 9 },
    { name: "Reward points", value: 6 },
    { name: "Bank transfer", value: 7 },
  ];
  const paid = rows.filter((b) => b.payment === "Paid").reduce((s, b) => s + b.total, 0);
  const refunded = rows.filter((b) => b.payment === "Refunded").reduce((s, b) => s + b.total, 0);
  const pending = rows.filter((b) => b.payment === "Pending" || b.payment === "Partial").reduce((s, b) => s + b.total, 0);
  return (
    <>
      <KpiGrid
        cols={4}
        items={[
          { label: "Collected", value: usd(paid), trend: "10.3%", icon: <CreditCard />, note: "Captured payments" },
          { label: "Refunded", value: usd(refunded), trend: "1.8%", bad: true, icon: <Repeat />, note: "Cancellations & amendments" },
          { label: "Outstanding", value: usd(pending), icon: <CalendarClock />, note: "Pending / partial" },
          { label: "Payment success", value: "96.8%", trend: "0.4 pts", icon: <Sparkles />, note: "Gateway auth rate" },
        ]}
      />
      <div className="grid grid-cols-1 gap-3 lg:grid-cols-12">
        <Panel title="Payment methods" icon={<CreditCard />} className="lg:col-span-5" style={enter(5)}>
          <ul className="space-y-3">
            {methods.map((m, i) => (
              <li key={m.name}>
                <div className="flex justify-between text-[12.5px]"><span className="flex items-center gap-2 font-semibold"><span className="size-2 rounded-full" style={{ background: pc(i) }} />{m.name}</span><b>{m.value}%</b></div>
                <span className="mt-1.5 block h-1.5 overflow-hidden rounded-full bg-muted"><span className="block h-full rounded-full" style={{ width: `${m.value}%`, background: pc(i) }} /></span>
              </li>
            ))}
          </ul>
        </Panel>
        <Panel title="Settlement status" icon={<FileSpreadsheet />} className="lg:col-span-7" style={enter(6)} flush>
          <DataTable
            rows={rows}
            rowKey={(b) => b.ref}
            pageSize={6}
            minWidth={560}
            columns={[
              { key: "ref", header: "Ref", render: (b) => <span className="font-mono text-[12px] font-semibold text-brand">{b.ref}</span> },
              { key: "c", header: "Customer", render: (b) => b.customer },
              { key: "t", header: "Amount", render: (b) => <b>{usd(b.total)}</b>, sort: (b) => b.total },
              { key: "p", header: "Payment", render: (b) => <Pill tone={b.payment === "Paid" ? "success" : b.payment === "Refunded" ? "neutral" : "warning"}>{b.payment}</Pill> },
            ]}
          />
        </Panel>
      </div>
    </>
  );
}

/* ------------------------------------------------------------------ scheduled */

type Sched = { id: string; name: string; format: "CSV" | "XLSX" | "PDF"; freq: "Daily" | "Weekly" | "Monthly"; to: string; active: boolean };

function ScheduledReports({ onToast }: { onToast: (m: string) => void }) {
  const [rows, setRows] = useState<Sched[]>([
    { id: "S1", name: "Daily sales summary", format: "XLSX", freq: "Daily", to: "finance@booyahgo.com", active: true },
    { id: "S2", name: "Weekly supplier statement", format: "CSV", freq: "Weekly", to: "supply@booyahgo.com", active: true },
    { id: "S3", name: "Monthly management pack", format: "PDF", freq: "Monthly", to: "leadership@booyahgo.com", active: true },
    { id: "S4", name: "Cancellations & refunds", format: "CSV", freq: "Weekly", to: "ops@booyahgo.com", active: false },
  ]);
  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState<Omit<Sched, "id" | "active">>({ name: "", format: "CSV", freq: "Weekly", to: "" });

  const library = [
    { name: "Sales by destination", icon: <Globe2 />, desc: "GBV, margin and bookings per city" },
    { name: "Markup performance", icon: <BarChart3 />, desc: "Revenue earned per markup rule" },
    { name: "Coupon redemption", icon: <Sparkles />, desc: "Usage and cost of every discount code" },
    { name: "Supplier statement", icon: <FileSpreadsheet />, desc: "Net payable per supplier" },
  ];

  return (
    <>
      <Panel title="Report library" icon={<FileText />} className="lg:col-span-5" style={enter(9)}>
        <ul className="space-y-2">
          {library.map((r) => (
            <li key={r.name} className="flex items-center gap-3 rounded-xl border border-border p-3 transition-colors hover:border-brand-200">
              <span className="flex size-9 items-center justify-center rounded-lg bg-brand-50 text-brand [&>svg]:size-4">{r.icon}</span>
              <span className="min-w-0 flex-1"><b className="block text-[13px]">{r.name}</b><span className="text-[11.5px] text-muted-foreground">{r.desc}</span></span>
              <Btn onClick={() => onToast(`"${r.name}" is being generated — you'll get an email when it's ready.`)}>Run</Btn>
            </li>
          ))}
        </ul>
      </Panel>
      <Panel
        title="Scheduled reports"
        icon={<CalendarClock />}
        className="lg:col-span-7"
        style={enter(10)}
        flush
        action={<Btn variant="primary" icon={<Mail />} onClick={() => setOpen(true)}>New schedule</Btn>}
      >
        <DataTable
          rows={rows}
          rowKey={(r) => r.id}
          minWidth={560}
          columns={[
            { key: "n", header: "Report", render: (r) => <b>{r.name}</b> },
            { key: "f", header: "Format", render: (r) => <Pill tone="neutral" dot={false}>{r.format}</Pill> },
            { key: "q", header: "Frequency", render: (r) => r.freq },
            { key: "to", header: "Recipients", render: (r) => <span className="text-secondary-foreground">{r.to}</span> },
            { key: "a", header: "Active", render: (r) => <Toggle size="sm" label={`Toggle ${r.name}`} checked={r.active} onChange={(v) => { setRows((rs) => rs.map((x) => (x.id === r.id ? { ...x, active: v } : x))); onToast(`${r.name} ${v ? "resumed" : "paused"}.`); }} /> },
            { key: "x", header: "", render: (r) => <IconBtn label="Delete schedule" tone="danger" onClick={() => { setRows((rs) => rs.filter((x) => x.id !== r.id)); onToast("Schedule deleted."); }}><Trash2 /></IconBtn> },
          ]}
        />
      </Panel>
      <Modal
        open={open}
        onClose={() => setOpen(false)}
        title="Schedule a report"
        sub="Delivered automatically by email."
        footer={
          <>
            <Btn onClick={() => setOpen(false)}>Cancel</Btn>
            <Btn
              variant="primary"
              disabled={!draft.name || !draft.to}
              onClick={() => {
                setRows((rs) => [...rs, { ...draft, id: `S${Date.now()}`, active: true }]);
                setOpen(false);
                setDraft({ name: "", format: "CSV", freq: "Weekly", to: "" });
                onToast("Report scheduled.");
              }}
            >
              Save schedule
            </Btn>
          </>
        }
      >
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <FieldRow label="Report name" className="sm:col-span-2"><In value={draft.name} onChange={(e) => setDraft({ ...draft, name: e.target.value })} placeholder="e.g. Weekly activity sales" /></FieldRow>
          <FieldRow label="Format"><Sel value={draft.format} onChange={(e) => setDraft({ ...draft, format: e.target.value as Sched["format"] })}><option>CSV</option><option>XLSX</option><option>PDF</option></Sel></FieldRow>
          <FieldRow label="Frequency"><Sel value={draft.freq} onChange={(e) => setDraft({ ...draft, freq: e.target.value as Sched["freq"] })}><option>Daily</option><option>Weekly</option><option>Monthly</option></Sel></FieldRow>
          <FieldRow label="Recipients" hint="Comma-separated email addresses" className="sm:col-span-2"><In value={draft.to} onChange={(e) => setDraft({ ...draft, to: e.target.value })} placeholder="team@booyahgo.com" /></FieldRow>
        </div>
      </Modal>
    </>
  );
}
