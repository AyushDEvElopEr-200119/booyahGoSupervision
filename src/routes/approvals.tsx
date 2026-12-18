import { createFileRoute, Link } from "@tanstack/react-router";
import { useState, type CSSProperties, type ReactNode } from "react";
import { Bar, BarChart, Cell, LabelList, ReferenceLine, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import {
  ArrowUpRight,
  BarChart3,
  Building2,
  CalendarDays,
  Check,
  CheckCheck,
  ChevronDown,
  CircleCheckBig,
  Clock,
  Hourglass,
  MessageSquare,
  Plane,
  Search,
  ShieldCheck,
  Timer,
  TriangleAlert,
  UserRoundCheck,
  Users,
  X,
  XCircle,
} from "lucide-react";
import { AppShell } from "@/components/layout/AppShell";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/approvals")({
  head: () => ({
    meta: [
      { title: "Approvals | TravGenie" },
      {
        name: "description",
        content: "Review, approve or reject out-of-policy travel requests from your team.",
      },
      { property: "og:title", content: "Approvals | TravGenie" },
      { property: "og:description", content: "Review and act on corporate travel approval requests." },
    ],
  }),
  component: ApprovalsPage,
});

/* ------------------------------------------------------------------ data */

type Status = "pending" | "approved" | "rejected";

interface Request {
  id: string;
  traveller: string;
  initials: string;
  role: string;
  dept: string;
  kind: "Flight" | "Hotel";
  trip: string;
  detail: string;
  date: string;
  amount: number;
  cap: number;
  reasons: string[];
  justification: string;
  requested: string;
  due: string;
  urgent?: boolean;
  status: Status;
  decidedBy?: string;
  note?: string;
}

const seedRequests: Request[] = [
  {
    id: "TG264873",
    traveller: "Team (3)",
    initials: "T3",
    role: "Led by Sara Khan",
    dept: "Sales",
    kind: "Flight",
    trip: "MCT → BLR",
    detail: "Air India · Economy · 3 travellers",
    date: "03 Dec 2026",
    amount: 680,
    cap: 500,
    reasons: ["Exceeds domestic budget limit"],
    justification: "Quarterly client review with Infosys BLR; dates fixed by the client.",
    requested: "2 hrs ago",
    due: "Due in 2h",
    urgent: true,
    status: "pending",
  },
  {
    id: "TG264880",
    traveller: "Sara Khan",
    initials: "SK",
    role: "Senior Manager",
    dept: "Sales",
    kind: "Hotel",
    trip: "Hyatt Regency Dubai Creek",
    detail: "3 nights · Deluxe King",
    date: "18 Nov 2026",
    amount: 855,
    cap: 750,
    reasons: ["Above nightly cap (USD 250)"],
    justification: "Conference venue hotel — preferred Rove property is sold out for those dates.",
    requested: "5 hrs ago",
    due: "Due in 19h",
    status: "pending",
  },
  {
    id: "TG264881",
    traveller: "John Mathew",
    initials: "JM",
    role: "Director",
    dept: "Sales",
    kind: "Flight",
    trip: "DXB → LHR · Business",
    detail: "British Airways · 7h 40m",
    date: "20 Jan 2027",
    amount: 2140,
    cap: 1200,
    reasons: ["Business class requires approval", "Flight under 8 hours"],
    justification: "Red-eye with a same-day board presentation at the London office.",
    requested: "Yesterday",
    due: "Due in 1d",
    status: "pending",
  },
  {
    id: "TG264884",
    traveller: "Ravi Menon",
    initials: "RM",
    role: "Engineer",
    dept: "Engineering",
    kind: "Flight",
    trip: "MCT → SIN",
    detail: "Singapore Airlines · Economy",
    date: "26 Nov 2026",
    amount: 760,
    cap: 1200,
    reasons: ["Booked less than 7 days before departure"],
    justification: "Production incident at the Singapore data centre requires on-site support.",
    requested: "Yesterday",
    due: "",
    status: "approved",
    decidedBy: "You",
    note: "Approved — production incident, business critical.",
  },
  {
    id: "TG264868",
    traveller: "Leena Thomas",
    initials: "LT",
    role: "Analyst",
    dept: "Finance",
    kind: "Hotel",
    trip: "Taj MG Road, Bangalore",
    detail: "2 nights · Superior Room",
    date: "08 Nov 2026",
    amount: 390,
    cap: 320,
    reasons: ["Above nightly cap (USD 160)"],
    justification: "Audit week — walking distance to the client office.",
    requested: "3 days ago",
    due: "",
    status: "approved",
    decidedBy: "You",
    note: "Approved — client proximity justified.",
  },
  {
    id: "TG264862",
    traveller: "John Mathew",
    initials: "JM",
    role: "Director",
    dept: "Sales",
    kind: "Flight",
    trip: "MCT → DOH · First",
    detail: "Qatar Airways · 1h 10m",
    date: "02 Nov 2026",
    amount: 1180,
    cap: 250,
    reasons: ["First class on a regional sector"],
    justification: "Only seat left on the preferred flight.",
    requested: "5 days ago",
    due: "",
    status: "rejected",
    decidedBy: "You",
    note: "Please take the 14:30 economy departure instead.",
  },
  {
    id: "TG264859",
    traveller: "Ayush Robario",
    initials: "AR",
    role: "Head of Travel",
    dept: "Management",
    kind: "Flight",
    trip: "MCT → DXB",
    detail: "Oman Air · Business",
    date: "28 Oct 2026",
    amount: 420,
    cap: 500,
    reasons: ["Booked less than 7 days before departure"],
    justification: "Urgent partner meeting.",
    requested: "1 week ago",
    due: "",
    status: "approved",
    decidedBy: "Finance",
    note: "Within fare cap — approved.",
  },
];

const weekly = [
  { week: "W36", approved: 4, rejected: 1 },
  { week: "W37", approved: 6, rejected: 0 },
  { week: "W38", approved: 3, rejected: 1 },
  { week: "W39", approved: 7, rejected: 2 },
  { week: "W40", approved: 5, rejected: 1 },
  { week: "W41", approved: 8, rejected: 0 },
];

const usd = (n: number) => `USD ${n.toLocaleString()}`;
const enter = (i: number): CSSProperties => ({ animationDelay: `${i * 45}ms` });

/* ------------------------------------------------------------------ page */

function ApprovalsPage() {
  const [requests, setRequests] = useState(seedRequests);
  const [tab, setTab] = useState<Status | "all">("pending");
  const [kind, setKind] = useState<"all" | "Flight" | "Hotel">("all");
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState<string[]>([]);
  const [expanded, setExpanded] = useState<string | null>(seedRequests[0]!.id);
  const [rejecting, setRejecting] = useState<string[] | null>(null);
  const [toast, setToast] = useState<string | null>(null);

  const notify = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3200);
  };

  const decide = (ids: string[], status: Status, note?: string) => {
    setRequests((prev) =>
      prev.map((r) =>
        ids.includes(r.id)
          ? {
              ...r,
              status,
              decidedBy: "You",
              note: note || (status === "approved" ? "Approved." : "Rejected."),
            }
          : r,
      ),
    );
    setSelected((s) => s.filter((id) => !ids.includes(id)));
    notify(
      `${ids.length} request${ids.length > 1 ? "s" : ""} ${status}. ${status === "approved" ? "Tickets will be issued." : "Travellers have been notified."}`,
    );
  };

  const counts = {
    pending: requests.filter((r) => r.status === "pending").length,
    approved: requests.filter((r) => r.status === "approved").length,
    rejected: requests.filter((r) => r.status === "rejected").length,
    all: requests.length,
  };
  const q = query.trim().toLowerCase();
  const visible = requests.filter(
    (r) =>
      (tab === "all" || r.status === tab) &&
      (kind === "all" || r.kind === kind) &&
      (!q || [r.traveller, r.id, r.trip, r.dept].join(" ").toLowerCase().includes(q)),
  );
  const pendingVisible = visible.filter((r) => r.status === "pending");
  const allSelected = pendingVisible.length > 0 && pendingVisible.every((r) => selected.includes(r.id));
  const pendingValue = requests.filter((r) => r.status === "pending").reduce((s, r) => s + r.amount, 0);
  const urgent = requests.filter((r) => r.status === "pending" && r.urgent).length;

  return (
    <AppShell active="approvals">
      {/* header */}
      <header className="flex flex-wrap items-end justify-between gap-5 pt-2 fade-up">
        <div>
          <p className="mb-1.5 inline-flex items-center gap-2 rounded-md bg-warning-bg px-2 py-0.5 text-[12px] font-semibold text-warning">
            <span className="relative flex size-2">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-warning opacity-60" />
              <span className="relative inline-flex size-2 rounded-full bg-warning" />
            </span>
            {counts.pending} waiting on you
          </p>
          <h1 className="font-display text-[24px] leading-tight text-ink sm:text-[26px]">
            Approvals
          </h1>
          <p className="mt-1 text-[14px] text-secondary-foreground">
            Review and act on out-of-policy travel requests from your team.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <Link
            to="/policies"
            className="flex h-11 items-center gap-2 rounded-full border border-border bg-card px-4 text-[13px] font-bold transition-colors hover:border-brand"
          >
            <ShieldCheck className="size-4" /> Approval rules
          </Link>
          <button
            disabled={counts.pending === 0}
            onClick={() =>
              decide(
                requests.filter((r) => r.status === "pending" && r.amount <= r.cap * 1.15).map((r) => r.id),
                "approved",
                "Auto-approved: within 15% tolerance.",
              )
            }
            className="flex h-11 items-center gap-2 rounded-full bg-brand px-5 text-[13px] font-bold text-white transition-colors hover:bg-brand-2 disabled:opacity-40"
          >
            <CheckCheck className="size-4 text-lime-400" /> Approve all within 15%
          </button>
        </div>
      </header>

      {/* KPI strip */}
      <section className="mt-6 grid grid-cols-2 gap-3 lg:grid-cols-5">
        {[
          { icon: Hourglass, label: "Pending", value: String(counts.pending), sub: `${usd(pendingValue)} in requests`, featured: true },
          { icon: TriangleAlert, label: "Due today", value: String(urgent), sub: "SLA under 8 hours", warn: true },
          { icon: CircleCheckBig, label: "Approved (Oct)", value: String(33 + counts.approved), sub: "88% approval rate" },
          { icon: XCircle, label: "Rejected (Oct)", value: String(4 + counts.rejected), sub: "Mostly cabin upgrades" },
          { icon: Timer, label: "Avg. response", value: "3.8h", sub: "Target: under 8h" },
        ].map((k, i) => (
          <div
            key={k.label}
            className={cn(
              "group flex flex-col gap-3 rounded-[14px] border p-4 fade-up lift",
              k.featured ? "col-span-2 border-brand bg-brand text-white lg:col-span-1" : "border-border bg-card",
            )}
            style={enter(i)}
          >
            <span
              className={cn(
                "flex size-9 items-center justify-center rounded-xl",
                k.featured
                  ? "bg-lime-400 text-ink"
                  : k.warn
                    ? "bg-warning-bg text-warning"
                    : "bg-muted text-ink transition-colors group-hover:bg-lime-400",
              )}
            >
              <k.icon className="size-4" />
            </span>
            <div>
              <p className={cn("text-[12px] font-semibold", k.featured ? "text-white/60" : "text-secondary-foreground")}>
                {k.label}
              </p>
              <p className="text-[30px] leading-tight font-extrabold tracking-[-0.04em]">{k.value}</p>
              <p className={cn("text-[11px]", k.featured ? "text-white/45" : "text-muted-foreground")}>{k.sub}</p>
            </div>
          </div>
        ))}
      </section>

      <div className="mt-6 grid gap-5 lg:grid-cols-12">
        {/* queue */}
        <section className="min-w-0 lg:col-span-8">
          <div className="z-20 rounded-[16px] lg:sticky lg:top-[76px] border border-border bg-card/95 p-3 backdrop-blur">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="no-scrollbar flex max-w-full gap-1 overflow-x-auto rounded-full bg-muted p-1">
                {(["pending", "approved", "rejected", "all"] as const).map((t) => (
                  <button
                    key={t}
                    onClick={() => {
                      setTab(t);
                      setSelected([]);
                    }}
                    className={cn(
                      "flex shrink-0 items-center gap-2 rounded-full px-4 py-2 text-[13px] font-bold capitalize transition-colors",
                      tab === t ? "bg-brand text-white" : "text-secondary-foreground hover:text-ink",
                    )}
                  >
                    {t}
                    <span
                      className={cn(
                        "rounded-full px-1.5 py-px text-[10.5px] font-extrabold",
                        tab === t ? "bg-lime-400 text-ink" : "bg-card text-secondary-foreground",
                      )}
                    >
                      {counts[t]}
                    </span>
                  </button>
                ))}
              </div>
              <div className="flex gap-1 rounded-full bg-muted p-1">
                {(["all", "Flight", "Hotel"] as const).map((k) => (
                  <button
                    key={k}
                    onClick={() => setKind(k)}
                    className={cn(
                      "flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[12px] font-bold capitalize transition-colors",
                      kind === k ? "bg-card text-ink shadow-sm" : "text-secondary-foreground hover:text-ink",
                    )}
                  >
                    {k === "Flight" ? <Plane className="size-3.5" /> : k === "Hotel" ? <Building2 className="size-3.5" /> : null}
                    {k}
                  </button>
                ))}
              </div>
            </div>
            <div className="mt-3 flex flex-wrap items-center gap-2 border-t border-dashed border-border pt-3">
              {pendingVisible.length > 0 ? (
                <label className="flex h-10 cursor-pointer items-center gap-2 rounded-full border border-border px-3.5 text-[12.5px] font-bold">
                  <input
                    type="checkbox"
                    checked={allSelected}
                    onChange={() => setSelected(allSelected ? [] : pendingVisible.map((r) => r.id))}
                    className="size-4 accent-[#0B3A97]"
                  />
                  Select all
                </label>
              ) : null}
              <label className="flex h-10 min-w-[200px] flex-1 items-center gap-2 rounded-full border border-border bg-surface px-4 transition-colors focus-within:border-brand">
                <Search className="size-4 text-muted-foreground" />
                <input
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search traveller, booking ID, trip or department"
                  className="w-full bg-transparent text-[13px] outline-none placeholder:text-muted-foreground"
                />
              </label>
            </div>
            {selected.length > 0 ? (
              <div className="mt-3 flex flex-wrap items-center justify-between gap-2 rounded-2xl bg-brand px-4 py-2.5 text-white animate-in fade-in slide-in-from-top-1">
                <span className="text-[13px] font-bold">{selected.length} selected</span>
                <span className="flex gap-2">
                  <button
                    onClick={() => setRejecting(selected)}
                    className="flex h-8 items-center gap-1.5 rounded-full border border-white/20 px-3 text-[12px] font-bold transition-colors hover:bg-white hover:text-ink"
                  >
                    <X className="size-3.5" /> Reject
                  </button>
                  <button
                    onClick={() => decide(selected, "approved")}
                    className="flex h-8 items-center gap-1.5 rounded-full bg-lime-400 px-3 text-[12px] font-extrabold text-ink transition-colors hover:bg-lime-300"
                  >
                    <Check className="size-3.5" strokeWidth={3} /> Approve
                  </button>
                </span>
              </div>
            ) : null}
          </div>

          {visible.length === 0 ? (
            <div className="mt-4 flex flex-col items-center gap-3 rounded-[16px] border border-dashed border-border bg-card px-6 py-16 text-center">
              <span className="flex size-14 items-center justify-center rounded-2xl bg-lime-400">
                <CheckCheck className="size-6" />
              </span>
              <p className="font-display text-[24px] leading-none">All caught up</p>
              <p className="text-[13px] text-secondary-foreground">No requests match this view.</p>
            </div>
          ) : (
            <ul className="mt-4 space-y-3">
              {visible.map((r, i) => (
                <RequestCard
                  key={r.id}
                  r={r}
                  index={i}
                  open={expanded === r.id}
                  selected={selected.includes(r.id)}
                  onToggleOpen={() => setExpanded(expanded === r.id ? null : r.id)}
                  onToggleSelect={() =>
                    setSelected((s) => (s.includes(r.id) ? s.filter((x) => x !== r.id) : [...s, r.id]))
                  }
                  onApprove={(note) => decide([r.id], "approved", note)}
                  onReject={() => setRejecting([r.id])}
                />
              ))}
            </ul>
          )}
        </section>

        {/* side rail */}
        <aside className="flex min-w-0 flex-col gap-5 lg:col-span-4">
          <SlaCard pending={counts.pending} urgent={urgent} />
          <DelegationCard onChange={notify} />
          <ChainCard />
          <ActivityCard requests={requests} />
        </aside>
      </div>

      {/* analytics */}
      <div className="mt-8 grid gap-3 lg:grid-cols-12">
        <WeeklyCard />
        <ReasonsCard />
        <TeamCard />
      </div>

      {rejecting ? (
        <RejectDialog
          count={rejecting.length}
          onCancel={() => setRejecting(null)}
          onConfirm={(note) => {
            decide(rejecting, "rejected", note);
            setRejecting(null);
          }}
        />
      ) : null}

      {toast ? (
        <div className="fixed right-6 bottom-6 z-50 flex items-center gap-3 rounded-2xl bg-brand px-5 py-3.5 text-white shadow-float animate-in slide-in-from-bottom-5 duration-300">
          <CircleCheckBig className="size-4 text-lime-400" />
          <span className="text-[13.5px] font-medium">{toast}</span>
        </div>
      ) : null}
    </AppShell>
  );
}

/* --------------------------------------------------------------- request */

function RequestCard({
  r,
  index,
  open,
  selected,
  onToggleOpen,
  onToggleSelect,
  onApprove,
  onReject,
}: {
  r: Request;
  index: number;
  open: boolean;
  selected: boolean;
  onToggleOpen: () => void;
  onToggleSelect: () => void;
  onApprove: (note?: string) => void;
  onReject: () => void;
}) {
  const [comment, setComment] = useState("");
  const over = r.amount - r.cap;
  const pct = Math.min(100, (r.cap / Math.max(r.amount, r.cap)) * 100);
  const pending = r.status === "pending";

  return (
    <li
      className={cn(
        "overflow-hidden rounded-[16px] border bg-card transition-all duration-300 fade-up",
        selected ? "border-brand ring-2 ring-lime-400" : "border-border hover:border-ink/20",
        !pending && "opacity-90",
      )}
      style={enter(index)}
    >
      <div className="flex flex-wrap items-start gap-4 p-4">
        {pending ? (
          <input
            type="checkbox"
            aria-label={`Select ${r.id}`}
            checked={selected}
            onChange={onToggleSelect}
            className="mt-3 size-4 shrink-0 accent-[#0B3A97]"
          />
        ) : null}
        <span
          className={cn(
            "flex size-11 shrink-0 items-center justify-center rounded-2xl text-[12.5px] font-extrabold",
            pending ? "bg-brand text-lime-400" : "bg-muted text-ink",
          )}
        >
          {r.initials}
        </span>

        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-[15px] font-extrabold tracking-[-0.01em]">{r.traveller}</span>
            <span className="text-[11.5px] text-muted-foreground">
              {r.role} · {r.dept}
            </span>
            {pending && r.due ? (
              <span
                className={cn(
                  "inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10.5px] font-extrabold",
                  r.urgent ? "bg-danger-bg text-destructive" : "bg-muted text-secondary-foreground",
                )}
              >
                <Clock className="size-3" /> {r.due}
              </span>
            ) : null}
          </div>
          <p className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-0.5 text-[13px]">
            <span className="flex items-center gap-1.5 font-bold">
              {r.kind === "Flight" ? <Plane className="size-3.5 -rotate-45" /> : <Building2 className="size-3.5" />}
              {r.trip}
            </span>
            <span className="flex items-center gap-1 text-secondary-foreground">
              <CalendarDays className="size-3.5" /> {r.date}
            </span>
            <span className="font-mono text-[11px] text-muted-foreground">{r.id}</span>
          </p>
          <div className="mt-2 flex flex-wrap gap-1.5">
            {r.reasons.map((x) => (
              <span
                key={x}
                className="inline-flex items-center gap-1 rounded-full bg-warning-bg px-2 py-0.5 text-[11px] font-bold text-warning"
              >
                <TriangleAlert className="size-3" /> {x}
              </span>
            ))}
          </div>
        </div>

        <div className="flex w-full flex-col items-stretch gap-2 sm:w-auto sm:items-end">
          <div className="text-left sm:text-right">
            <p className="text-[20px] leading-none font-extrabold tracking-[-0.03em]">{usd(r.amount)}</p>
            <p className={cn("mt-1 text-[11px] font-bold", over > 0 ? "text-destructive" : "text-success-text")}>
              {over > 0 ? `+${usd(over)} over cap` : "Within fare cap"}
            </p>
          </div>
          {pending ? (
            <div className="flex gap-1.5">
              <button
                onClick={onReject}
                aria-label={`Reject ${r.id}`}
                className="flex h-9 flex-1 items-center justify-center gap-1 rounded-full border border-border px-3 text-[12.5px] font-bold transition-colors hover:border-destructive hover:bg-danger-bg hover:text-destructive"
              >
                <X className="size-3.5" /> Reject
              </button>
              <button
                onClick={() => onApprove(comment)}
                aria-label={`Approve ${r.id}`}
                className="flex h-9 flex-1 items-center justify-center gap-1 rounded-full bg-brand px-3 text-[12.5px] font-bold text-white transition-colors hover:bg-brand-2"
              >
                <Check className="size-3.5 text-lime-400" strokeWidth={3} /> Approve
              </button>
            </div>
          ) : (
            <span
              className={cn(
                "inline-flex items-center justify-center gap-1 self-start rounded-full px-2.5 py-1 text-[11.5px] font-extrabold capitalize sm:self-end",
                r.status === "approved" ? "bg-success-bg text-success-text" : "bg-danger-bg text-destructive",
              )}
            >
              {r.status === "approved" ? <Check className="size-3.5" /> : <X className="size-3.5" />}
              {r.status} · {r.decidedBy}
            </span>
          )}
        </div>
      </div>

      <button
        onClick={onToggleOpen}
        aria-expanded={open}
        className="flex w-full items-center justify-between border-t border-dashed border-border px-4 py-2.5 text-[12px] font-bold text-secondary-foreground transition-colors hover:bg-surface hover:text-ink"
      >
        <span>
          Requested {r.requested} · {r.detail}
        </span>
        <span className="flex items-center gap-1">
          {open ? "Hide" : "Details"}
          <ChevronDown className={cn("size-4 transition-transform duration-300", open && "rotate-180")} />
        </span>
      </button>

      <div className={cn("grid transition-[grid-template-rows] duration-300", open ? "grid-rows-[1fr]" : "grid-rows-[0fr]")}>
        <div className="overflow-hidden">
          <div className="grid gap-4 border-t border-border bg-surface p-4 md:grid-cols-2">
            <div className="space-y-4">
              <div>
                <p className="eyebrow text-[10px] text-muted-foreground">Traveller's justification</p>
                <p className="mt-1.5 rounded-2xl bg-card p-3 text-[13px] leading-relaxed">"{r.justification}"</p>
              </div>
              <div>
                <p className="eyebrow text-[10px] text-muted-foreground">Cost vs. policy cap</p>
                <div className="mt-2 rounded-2xl bg-card p-3">
                  <span className="relative block h-2.5 overflow-hidden rounded-full bg-danger-bg">
                    <span className="absolute inset-y-0 left-0 rounded-full bg-brand" style={{ width: `${pct}%` }} />
                  </span>
                  <div className="mt-2 flex justify-between text-[11.5px] font-bold">
                    <span>Cap {usd(r.cap)}</span>
                    <span className={over > 0 ? "text-destructive" : "text-success-text"}>Requested {usd(r.amount)}</span>
                  </div>
                </div>
              </div>
            </div>
            <div className="space-y-4">
              <div>
                <p className="eyebrow text-[10px] text-muted-foreground">Approval chain</p>
                <ol className="mt-2 space-y-2">
                  {[
                    { who: "Policy engine", state: "flagged" },
                    { who: "You (Line manager)", state: pending ? "current" : r.status },
                    { who: "Finance", state: r.amount > r.cap * 1.15 ? (pending ? "next" : "skipped") : "skipped" },
                  ].map((s) => (
                    <li key={s.who} className="flex items-center gap-2.5 text-[12.5px]">
                      <span
                        className={cn(
                          "flex size-6 items-center justify-center rounded-full",
                          s.state === "current" && "bg-lime-400 text-ink",
                          s.state === "flagged" && "bg-warning-bg text-warning",
                          s.state === "approved" && "bg-success-bg text-success-text",
                          s.state === "rejected" && "bg-danger-bg text-destructive",
                          (s.state === "next" || s.state === "skipped") && "bg-muted text-muted-foreground",
                        )}
                      >
                        {s.state === "approved" ? (
                          <Check className="size-3" />
                        ) : s.state === "rejected" ? (
                          <X className="size-3" />
                        ) : s.state === "flagged" ? (
                          <TriangleAlert className="size-3" />
                        ) : (
                          <UserRoundCheck className="size-3" />
                        )}
                      </span>
                      <span className="flex-1 font-semibold">{s.who}</span>
                      <span className="text-[11px] font-bold text-muted-foreground capitalize">{s.state}</span>
                    </li>
                  ))}
                </ol>
              </div>
              {pending ? (
                <label className="block">
                  <span className="eyebrow text-[10px] text-muted-foreground">Comment (optional)</span>
                  <span className="mt-1.5 flex items-center gap-2 rounded-2xl border border-border bg-card px-3 py-2 focus-within:border-brand">
                    <MessageSquare className="size-4 text-muted-foreground" />
                    <input
                      value={comment}
                      onChange={(e) => setComment(e.target.value)}
                      placeholder="Add a note for the traveller"
                      className="w-full bg-transparent text-[12.5px] outline-none"
                    />
                  </span>
                </label>
              ) : r.note ? (
                <div>
                  <p className="eyebrow text-[10px] text-muted-foreground">Decision note</p>
                  <p className="mt-1.5 rounded-2xl bg-card p-3 text-[13px]">{r.note}</p>
                </div>
              ) : null}
            </div>
          </div>
        </div>
      </div>
    </li>
  );
}

function RejectDialog({
  count,
  onCancel,
  onConfirm,
}: {
  count: number;
  onCancel: () => void;
  onConfirm: (note: string) => void;
}) {
  const [note, setNote] = useState("");
  const presets = ["Choose an economy fare", "Pick a preferred hotel", "Book within the fare cap", "Not business critical"];
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-ink/60 p-4 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="w-full max-w-md rounded-[18px] bg-card p-6 shadow-float animate-in zoom-in-95 duration-200">
        <span className="flex size-12 items-center justify-center rounded-2xl bg-danger-bg text-destructive">
          <XCircle className="size-6" />
        </span>
        <h2 className="mt-4 font-display text-[26px] leading-none">
          Reject {count} request{count > 1 ? "s" : ""}?
        </h2>
        <p className="mt-1.5 text-[13px] text-secondary-foreground">The traveller will see your reason and can rebook.</p>
        <div className="mt-4 flex flex-wrap gap-1.5">
          {presets.map((p) => (
            <button
              key={p}
              onClick={() => setNote(p)}
              className={cn(
                "rounded-full border px-3 py-1.5 text-[12px] font-bold transition-colors",
                note === p ? "border-brand bg-brand text-white" : "border-border hover:border-brand",
              )}
            >
              {p}
            </button>
          ))}
        </div>
        <textarea
          rows={3}
          value={note}
          onChange={(e) => setNote(e.target.value)}
          placeholder="Reason for rejection (required)"
          className="mt-3 w-full rounded-2xl border border-border bg-surface p-3 text-[13px] outline-none focus:border-brand"
        />
        <div className="mt-4 flex gap-2">
          <button
            onClick={onCancel}
            className="h-11 flex-1 rounded-full border border-border text-[13px] font-bold transition-colors hover:border-brand"
          >
            Cancel
          </button>
          <button
            disabled={!note.trim()}
            onClick={() => onConfirm(note.trim())}
            className="h-11 flex-1 rounded-full bg-destructive text-[13px] font-bold text-white transition-opacity disabled:opacity-40"
          >
            Reject
          </button>
        </div>
      </div>
    </div>
  );
}

/* --------------------------------------------------------------- rail */

function RailCard({
  title,
  icon,
  children,
  dark,
  action,
}: {
  title: string;
  icon: ReactNode;
  children: ReactNode;
  dark?: boolean;
  action?: ReactNode;
}) {
  return (
    <section className={cn("rounded-[16px] p-5 fade-up", dark ? "bg-brand text-white" : "border border-border bg-card")}>
      <div className="mb-4 flex items-center justify-between gap-2">
        <h3 className="flex items-center gap-2 text-[15px] font-extrabold tracking-[-0.02em]">
          <span
            className={cn(
              "flex size-7 items-center justify-center rounded-lg [&>svg]:size-3.5",
              dark ? "bg-white/10 text-lime-400" : "bg-muted",
            )}
          >
            {icon}
          </span>
          {title}
        </h3>
        {action}
      </div>
      {children}
    </section>
  );
}

function SlaCard({ pending, urgent }: { pending: number; urgent: number }) {
  const onTime = 94;
  const C = 2 * Math.PI * 40;
  return (
    <RailCard title="Response SLA" icon={<Timer />} dark>
      <div className="flex items-center gap-5">
        <div className="relative size-28 shrink-0">
          <svg viewBox="0 0 100 100" className="size-full -rotate-90">
            <circle cx="50" cy="50" r="40" fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="10" />
            <circle
              cx="50"
              cy="50"
              r="40"
              fill="none"
              stroke="#E0B865"
              strokeWidth="10"
              strokeLinecap="round"
              strokeDasharray={`${(onTime / 100) * C} ${C}`}
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-[24px] leading-none font-extrabold">{onTime}%</span>
            <span className="text-[10px] text-white/50">on time</span>
          </div>
        </div>
        <ul className="flex-1 space-y-2 text-[12.5px]">
          <li className="flex justify-between">
            <span className="text-white/60">Target</span>
            <span className="font-extrabold">8 hours</span>
          </li>
          <li className="flex justify-between">
            <span className="text-white/60">Your average</span>
            <span className="font-extrabold">3.8 hours</span>
          </li>
          <li className="flex justify-between">
            <span className="text-white/60">Open now</span>
            <span className="font-extrabold">{pending}</span>
          </li>
          <li className="flex justify-between">
            <span className="text-white/60">At risk</span>
            <span className={cn("font-extrabold", urgent ? "text-lime-400" : "")}>{urgent}</span>
          </li>
        </ul>
      </div>
    </RailCard>
  );
}

function DelegationCard({ onChange }: { onChange: (msg: string) => void }) {
  const [on, setOn] = useState(false);
  const [to, setTo] = useState("Leena Thomas");
  return (
    <RailCard
      title="Out-of-office delegate"
      icon={<Users />}
      action={
        <button
          role="switch"
          aria-checked={on}
          aria-label="Toggle delegation"
          onClick={() => {
            setOn(!on);
            onChange(on ? "Delegation turned off." : `Approvals delegated to ${to} until 20 Nov.`);
          }}
          className={cn("relative h-6 w-11 rounded-full transition-colors", on ? "bg-brand" : "bg-muted")}
        >
          <span
            className={cn(
              "absolute top-0.5 left-0.5 size-5 rounded-full shadow transition-transform",
              on ? "translate-x-5 bg-lime-400" : "bg-white",
            )}
          />
        </button>
      }
    >
      <p className="text-[12.5px] text-secondary-foreground">
        Route new requests to a colleague while you're away.
      </p>
      <div className={cn("mt-3 grid grid-cols-2 gap-2 transition-opacity", !on && "pointer-events-none opacity-50")}>
        <label className="col-span-2 block">
          <span className="text-[11px] font-bold text-muted-foreground">Delegate to</span>
          <select
            value={to}
            onChange={(e) => setTo(e.target.value)}
            className="mt-1 h-10 w-full rounded-xl border border-border bg-surface px-3 text-[13px] font-semibold outline-none focus:border-brand"
          >
            <option>Leena Thomas</option>
            <option>Ravi Menon</option>
            <option>John Mathew</option>
          </select>
        </label>
        <div className="rounded-xl bg-surface p-2.5">
          <p className="text-[10.5px] font-bold text-muted-foreground">From</p>
          <p className="text-[13px] font-extrabold">14 Nov</p>
        </div>
        <div className="rounded-xl bg-surface p-2.5">
          <p className="text-[10.5px] font-bold text-muted-foreground">Until</p>
          <p className="text-[13px] font-extrabold">20 Nov</p>
        </div>
      </div>
    </RailCard>
  );
}

function ChainCard() {
  const rules = [
    { when: "Over fare / hotel cap", who: "Line manager", icon: UserRoundCheck },
    { when: "More than 15% over cap", who: "+ Finance", icon: BarChart3 },
    { when: "Business / First class", who: "+ VP Travel", icon: Plane },
    { when: "High-risk destination", who: "+ Security team", icon: ShieldCheck },
  ];
  return (
    <RailCard
      title="Who approves what"
      icon={<ShieldCheck />}
      action={
        <Link
          to="/policies"
          className="flex items-center gap-1 rounded-full border border-border px-2.5 py-1 text-[11.5px] font-bold transition-colors hover:border-brand hover:bg-brand hover:text-white"
        >
          Policy <ArrowUpRight className="size-3.5" />
        </Link>
      }
    >
      <ul className="space-y-2">
        {rules.map((r) => (
          <li key={r.when} className="flex items-center gap-3 rounded-2xl bg-surface p-2.5">
            <span className="flex size-8 shrink-0 items-center justify-center rounded-xl bg-card">
              <r.icon className="size-3.5" />
            </span>
            <span className="min-w-0 flex-1 text-[12.5px] font-semibold">{r.when}</span>
            <span className="shrink-0 text-[11.5px] font-extrabold">{r.who}</span>
          </li>
        ))}
      </ul>
    </RailCard>
  );
}

function ActivityCard({ requests }: { requests: Request[] }) {
  const decided = requests.filter((r) => r.status !== "pending").slice(0, 4);
  return (
    <RailCard title="Recent decisions" icon={<Clock />}>
      <ol className="space-y-3">
        {decided.map((r) => (
          <li key={r.id} className="flex gap-3">
            <span
              className={cn(
                "flex size-7 shrink-0 items-center justify-center rounded-full",
                r.status === "approved" ? "bg-success-bg text-success-text" : "bg-danger-bg text-destructive",
              )}
            >
              {r.status === "approved" ? <Check className="size-3.5" /> : <X className="size-3.5" />}
            </span>
            <span className="min-w-0">
              <span className="block text-[12.5px] leading-snug">
                <span className="font-extrabold">{r.decidedBy}</span> {r.status} <span className="font-bold">{r.traveller}</span>
                's {r.kind.toLowerCase()}
              </span>
              <span className="block truncate text-[11px] text-muted-foreground">
                {r.trip} · {usd(r.amount)}
              </span>
            </span>
          </li>
        ))}
      </ol>
    </RailCard>
  );
}

/* ------------------------------------------------------------- analytics */

function WeeklyCard() {
  const [active, setActive] = useState(weekly.length - 1);
  const data = weekly.map((w) => ({ ...w, rejectedNeg: -w.rejected }));
  const approved = weekly.reduce((s, w) => s + w.approved, 0);
  const rejected = weekly.reduce((s, w) => s + w.rejected, 0);
  const rate = Math.round((approved / (approved + rejected)) * 100);
  const cur = weekly[active]!;
  const max = Math.max(...weekly.map((w) => w.approved));

  return (
    <section className="flex flex-col rounded-[16px] border border-border bg-card p-5 fade-up lg:col-span-5">
      <div className="flex items-start justify-between gap-3">
        <div>
          <h3 className="text-[15px] font-extrabold tracking-[-0.02em]">Decisions per week</h3>
          <p className="text-[11.5px] text-muted-foreground">Last 6 weeks · hover a week for details</p>
        </div>
        <span className="rounded-full bg-success-bg px-2.5 py-1 text-[11px] font-extrabold text-success-text">
          {rate}% approved
        </span>
      </div>

      <div className="mt-4 grid grid-cols-3 gap-2">
        <div className="rounded-2xl bg-surface p-3">
          <p className="flex items-center gap-1.5 text-[11px] font-bold text-secondary-foreground">
            <span className="size-2 rounded-full bg-brand" /> Approved
          </p>
          <p className="mt-1 text-[22px] leading-none font-extrabold tracking-[-0.03em]">{approved}</p>
        </div>
        <div className="rounded-2xl bg-surface p-3">
          <p className="flex items-center gap-1.5 text-[11px] font-bold text-secondary-foreground">
            <span className="size-2 rounded-full bg-destructive" /> Rejected
          </p>
          <p className="mt-1 text-[22px] leading-none font-extrabold tracking-[-0.03em]">{rejected}</p>
        </div>
        <div className="rounded-2xl bg-brand p-3 text-white">
          <p className="text-[11px] font-bold text-white/55">{cur.week === weekly[weekly.length - 1]!.week ? "This week" : cur.week}</p>
          <p className="mt-1 text-[22px] leading-none font-extrabold tracking-[-0.03em]">
            {cur.approved}
            <span className="text-[13px] text-white/40"> / </span>
            <span className="text-[16px] text-[#FF8A80]">{cur.rejected}</span>
          </p>
        </div>
      </div>

      <div className="relative mt-4 h-[180px]">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={data}
            stackOffset="sign"
            barCategoryGap="28%"
            margin={{ top: 18, right: 0, left: 0, bottom: 0 }}
            onMouseMove={(s) => {
              const i = Number(s?.activeTooltipIndex);
              if (s?.activeTooltipIndex != null && !Number.isNaN(i)) setActive(i);
            }}
            onMouseLeave={() => setActive(weekly.length - 1)}
          >
            <YAxis hide domain={[-3, max + 1]} />
            <XAxis
              dataKey="week"
              axisLine={false}
              tickLine={false}
              interval={0}
              tick={(props: any) => {
                const { x, y, payload, index } = props as { x: number; y: number; payload: { value: string }; index: number };
                return (
                <text
                  x={x}
                  y={Number(y) + 10}
                  textAnchor="middle"
                  fontSize={10.5}
                  fontWeight={index === active ? 800 : 600}
                  fill={index === active ? "#0B3A97" : "#8F8B82"}
                >
                  {payload.value}
                </text>
              );
              }}
            />
            <Tooltip cursor={false} content={() => null} />
            <ReferenceLine y={0} stroke="#E6E4DD" strokeWidth={1.5} />
            <Bar dataKey="approved" stackId="d" radius={[8, 8, 8, 8]} isAnimationActive={false}>
              {data.map((w, i) => (
                <Cell key={w.week} fill={i === active ? "#0B3A97" : "#DEDCD5"} />
              ))}
              <LabelList
                dataKey="approved"
                position="top"
                offset={6}
                content={({ x, y, width, value, index }) =>
                  index === active ? (
                    <text
                      x={Number(x) + Number(width) / 2}
                      y={Number(y) - 7}
                      textAnchor="middle"
                      fontSize={11}
                      fontWeight={800}
                      fill="#0B3A97"
                    >
                      {String(value)}
                    </text>
                  ) : null
                }
              />
            </Bar>
            <Bar dataKey="rejectedNeg" stackId="d" radius={[8, 8, 8, 8]} isAnimationActive={false}>
              {data.map((w, i) => (
                <Cell key={w.week} fill={i === active ? "#E2483D" : "#F6C9C5"} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </section>
  );
}

function ReasonsCard() {
  const reasons = [
    { label: "Fare above sector cap", value: 41 },
    { label: "Hotel above nightly cap", value: 27 },
    { label: "Late booking (< 7 days)", value: 19 },
    { label: "Cabin upgrade", value: 13 },
  ];
  return (
    <section className="rounded-[16px] border border-border bg-card p-5 fade-up lg:col-span-4">
      <h3 className="mb-4 text-[15px] font-extrabold tracking-[-0.02em]">Why approvals are needed</h3>
      <ul className="space-y-3">
        {reasons.map((r, i) => (
          <li key={r.label}>
            <div className="mb-1 flex justify-between text-[12.5px]">
              <span className="font-semibold text-secondary-foreground">{r.label}</span>
              <span className="font-extrabold">{r.value}%</span>
            </div>
            <span className="block h-2 overflow-hidden rounded-full bg-muted">
              <span className={cn("block h-full rounded-full", i === 0 ? "bg-lime-500" : "bg-brand")} style={{ width: `${r.value}%` }} />
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}

function TeamCard() {
  const team = [
    { name: "Sales", requests: 9, rate: 78 },
    { name: "Engineering", requests: 4, rate: 100 },
    { name: "Finance", requests: 3, rate: 100 },
    { name: "Management", requests: 2, rate: 100 },
  ];
  return (
    <section className="rounded-[16px] border border-lime-400 bg-lime-400 p-5 fade-up lg:col-span-3">
      <h3 className="mb-4 text-[15px] font-extrabold tracking-[-0.02em] text-ink">Requests by team</h3>
      <ul className="space-y-2.5">
        {team.map((t) => (
          <li key={t.name} className="flex items-center justify-between gap-2 rounded-2xl bg-ink/[0.06] px-3 py-2.5 text-ink">
            <span className="text-[13px] font-extrabold">{t.name}</span>
            <span className="text-right text-[11px] font-semibold">
              <span className="text-[15px] font-extrabold">{t.requests}</span> req · {t.rate}% ok
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}
