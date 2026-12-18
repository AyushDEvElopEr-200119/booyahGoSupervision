import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { ArrowUpRight, Building2, GitBranch, Link2, Network, Plus, Shield, ShieldAlert, Sparkles, Trash2, Webhook, Zap } from "lucide-react";
import { useToast } from "@/components/admin/AdminShell";
import {
  Btn,
  C,
  ChartTip,
  Confirm,
  DataTable,
  FieldRow,
  IconBtn,
  In,
  KpiGrid,
  Modal,
  PageIntro,
  Panel,
  Pill,
  Sel,
  Status,
  Toggle,
  axis,
  enter,
} from "@/components/admin/kit";
import { apiConnections } from "@/data/admin";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/admin/api-hub/")({
  head: () => ({ meta: [{ title: "API Hub | BooyahGo Admin" }] }),
  component: ApiHubPage,
});

const traffic = Array.from({ length: 24 }, (_, h) => ({
  h: `${String(h).padStart(2, "0")}:00`,
  hotel: Math.round(5200 + Math.sin((h - 6) / 3.8) * 3100 + (h > 18 ? 1400 : 0)),
  activity: Math.round(2400 + Math.sin((h - 8) / 3.5) * 1500),
}));

type Strategy = "priority" | "cheapest" | "fastest" | "blend";
const strategies: { v: Strategy; t: string; d: string }[] = [
  { v: "priority", t: "Priority order", d: "Query suppliers in priority order and stop at the first good result." },
  { v: "cheapest", t: "Cheapest rate", d: "Query all active suppliers in parallel and sell the lowest net rate." },
  { v: "fastest", t: "Fastest response", d: "Return whichever supplier answers first within the timeout." },
  { v: "blend", t: "Smart blend", d: "Merge results, de-duplicate by property, prefer best margin × reliability." },
];

function ApiHubPage() {
  const toast = useToast();
  const [hotelOn, setHotelOn] = useState(true);
  const [actOn, setActOn] = useState(true);
  const [kill, setKill] = useState<null | "Hotel" | "Activity">(null);
  const [strategy, setStrategy] = useState<Strategy>("blend");
  const [failover, setFailover] = useState(true);
  const [dedupe, setDedupe] = useState(true);
  const [circuit, setCircuit] = useState(true);
  const [hooks, setHooks] = useState([
    { id: "WH-1", url: "https://ops.booyahgo.example/hooks/booking", events: "booking.confirmed, booking.failed", active: true, last: "200 · 1 min ago" },
    { id: "WH-2", url: "https://crm.booyahgo.example/hooks/customer", events: "customer.created", active: true, last: "200 · 6 min ago" },
    { id: "WH-3", url: "https://finance.booyahgo.example/hooks/refund", events: "refund.issued", active: false, last: "500 · 2 days ago" },
  ]);
  const [hookOpen, setHookOpen] = useState(false);
  const [hookDraft, setHookDraft] = useState({ url: "https://", events: "booking.confirmed" });

  const prod = apiConnections.filter((a) => a.env === "Production");
  const hotels = prod.filter((a) => a.product === "Hotel");
  const acts = prod.filter((a) => a.product === "Activity");

  return (
    <div className="space-y-3">
      <PageIntro
        title="API Hub"
        subtitle="One switchboard for every supplier API: routing, failover, kill switches and outbound webhooks."
        actions={
          <>
            <Link to={"/admin/api-hub/hotels" as any} className="flex h-9 items-center gap-2 rounded-lg border border-border bg-card px-3.5 text-[13px] font-semibold text-ink hover:border-brand-200 hover:text-brand"><Building2 className="size-4" /> Hotel APIs</Link>
            <Link to={"/admin/api-hub/activities" as any} className="flex h-9 items-center gap-2 rounded-lg bg-brand px-3.5 text-[13px] font-semibold text-white hover:bg-brand-2"><Sparkles className="size-4" /> Activity APIs</Link>
          </>
        }
      />
      <KpiGrid
        cols={4}
        items={[
          { label: "Connected APIs", value: String(apiConnections.length), icon: <Network />, note: `${apiConnections.filter((a) => a.active).length} active · ${apiConnections.filter((a) => !a.active).length} inactive` },
          { label: "Requests / min", value: "6,412", trend: "4.4%", icon: <Zap />, spark: traffic.slice(0, 12).map((t) => t.hotel + t.activity) },
          { label: "Hub success rate", value: "98.6%", trend: "0.3 pts", icon: <Shield />, note: "After retries & failover" },
          { label: "Failovers today", value: "142", bad: true, trend: "18", icon: <GitBranch />, note: "Mostly RoomNest timeouts" },
        ]}
      />

      <div className="grid grid-cols-1 gap-3 lg:grid-cols-12">
        {[
          { label: "Hotel APIs", on: hotelOn, set: setHotelOn, list: hotels, key: "Hotel" as const, to: "/admin/api-hub/hotels", icon: <Building2 className="size-5" /> },
          { label: "Activity APIs", on: actOn, set: setActOn, list: acts, key: "Activity" as const, to: "/admin/api-hub/activities", icon: <Sparkles className="size-5" /> },
        ].map((g, i) => (
          <Panel key={g.label} className="lg:col-span-6" style={enter(4 + i)}>
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3">
                <span className={cn("flex size-11 items-center justify-center rounded-xl", g.on ? "bg-brand text-lime-300" : "bg-danger-bg text-destructive")}>{g.icon}</span>
                <div>
                  <h2 className="text-[16px] font-extrabold tracking-[-0.02em]">{g.label}</h2>
                  <p className="text-[12.5px] text-muted-foreground">{g.list.filter((a) => a.active).length} of {g.list.length} production connections live</p>
                </div>
              </div>
              <div className="flex flex-col items-end gap-1">
                <Toggle label={`${g.label} master switch`} checked={g.on} onChange={(v) => (v ? (g.set(true), toast(`${g.label} resumed — live traffic flowing.`)) : setKill(g.key))} />
                <span className={cn("text-[11px] font-semibold", g.on ? "text-success-text" : "text-destructive")}>{g.on ? "Selling" : "Sales paused"}</span>
              </div>
            </div>
            <ul className="mt-4 space-y-2">
              {g.list.map((a) => (
                <li key={a.id} className="flex items-center gap-3 rounded-xl border border-border px-3 py-2.5 text-[12.5px]">
                  <span className={cn("size-2 rounded-full", !a.active || !g.on ? "bg-hold" : a.health === "Healthy" ? "bg-success" : a.health === "Degraded" ? "bg-warning" : "bg-destructive")} />
                  <span className="min-w-0 flex-1 truncate font-semibold">{a.name}</span>
                  <span className="text-muted-foreground">P{a.priority}</span>
                  <Status value={!g.on ? "Paused" : a.active ? a.health : "Inactive"} />
                </li>
              ))}
            </ul>
            <Link to={g.to as any} className="mt-3 inline-flex items-center gap-1 text-[12.5px] font-semibold text-brand hover:underline">Manage {g.label.toLowerCase()} <ArrowUpRight className="size-3.5" /></Link>
          </Panel>
        ))}

        <Panel title="Hub traffic" sub="today, requests / hour" icon={<Zap />} className="lg:col-span-7" style={enter(6)}>
          <div className="h-[250px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={traffic} margin={{ top: 8, right: 4, left: -8, bottom: 0 }}>
                <defs>
                  <linearGradient id="hh" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor={C.brand} stopOpacity={0.2} /><stop offset="100%" stopColor={C.brand} stopOpacity={0} /></linearGradient>
                  <linearGradient id="ha" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor={C.sky} stopOpacity={0.3} /><stop offset="100%" stopColor={C.sky} stopOpacity={0} /></linearGradient>
                </defs>
                <CartesianGrid vertical={false} stroke={C.grid} />
                <XAxis dataKey="h" {...axis} interval={3} />
                <YAxis {...axis} tickFormatter={(v) => `${Math.round(v / 1000)}k`} />
                <Tooltip content={<ChartTip />} />
                <Area type="monotone" dataKey="hotel" name="Hotel APIs" stroke={C.brand} strokeWidth={2} fill="url(#hh)" />
                <Area type="monotone" dataKey="activity" name="Activity APIs" stroke={C.sky} strokeWidth={2} fill="url(#ha)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </Panel>

        <Panel title="Routing & resilience" icon={<GitBranch />} className="lg:col-span-5" style={enter(7)}>
          <div className="space-y-2">
            {strategies.map((s) => (
              <button
                key={s.v}
                onClick={() => { setStrategy(s.v); toast(`Routing strategy set to "${s.t}".`); }}
                className={cn("flex w-full items-start gap-3 rounded-xl border px-3 py-2.5 text-left transition-colors", strategy === s.v ? "border-brand bg-brand-50" : "border-border hover:bg-surface")}
              >
                <span className={cn("mt-0.5 flex size-[18px] shrink-0 items-center justify-center rounded-full border-[1.5px]", strategy === s.v ? "border-brand bg-brand" : "border-[#c3cddc]")}>
                  {strategy === s.v ? <span className="size-1.5 rounded-full bg-white" /> : null}
                </span>
                <span><b className="block text-[13px]">{s.t}</b><span className="text-[11.5px] text-muted-foreground">{s.d}</span></span>
              </button>
            ))}
          </div>
          <div className="mt-4 space-y-2">
            {[
              ["Automatic failover", "Retry on the next supplier when one fails", failover, setFailover],
              ["De-duplicate results", "Merge the same hotel from several suppliers", dedupe, setDedupe],
              ["Circuit breaker", "Pause an API for 5 min after 20% errors", circuit, setCircuit],
            ].map(([t, d, v, set]) => (
              <div key={t as string} className="flex items-center justify-between gap-3 rounded-xl border border-border px-3 py-2.5">
                <span><b className="block text-[13px]">{t as string}</b><span className="text-[11.5px] text-muted-foreground">{d as string}</span></span>
                <Toggle size="sm" label={t as string} checked={v as boolean} onChange={(x) => { (set as (b: boolean) => void)(x); toast(`${t as string} ${x ? "on" : "off"}.`); }} />
              </div>
            ))}
          </div>
        </Panel>

        <Panel
          title="Outbound webhooks"
          icon={<Webhook />}
          className="lg:col-span-12"
          style={enter(8)}
          flush
          action={<Btn variant="primary" icon={<Plus />} onClick={() => setHookOpen(true)}>Add webhook</Btn>}
        >
          <DataTable
            rows={hooks}
            rowKey={(h) => h.id}
            columns={[
              { key: "u", header: "Endpoint", render: (h) => <span className="flex items-center gap-2 font-mono text-[12px]"><Link2 className="size-3.5 text-brand" />{h.url}</span> },
              { key: "e", header: "Events", render: (h) => <span className="flex flex-wrap gap-1">{h.events.split(", ").map((e) => <Pill key={e} tone="neutral" dot={false}>{e}</Pill>)}</span> },
              { key: "l", header: "Last delivery", render: (h) => <span className={h.last.startsWith("200") ? "text-success-text" : "text-destructive"}>{h.last}</span> },
              { key: "a", header: "Active", render: (h) => <Toggle size="sm" label={`Toggle ${h.url}`} checked={h.active} onChange={(v) => setHooks((hs) => hs.map((x) => (x.id === h.id ? { ...x, active: v } : x)))} /> },
              { key: "x", header: "", render: (h) => <span className="flex justify-end"><Btn variant="ghost" onClick={() => toast(`Test event sent to ${h.url}.`)}>Send test</Btn><IconBtn label="Delete webhook" tone="danger" onClick={() => setHooks((hs) => hs.filter((x) => x.id !== h.id))}><Trash2 /></IconBtn></span> },
            ]}
          />
        </Panel>
      </div>

      <Confirm
        open={!!kill}
        onClose={() => setKill(null)}
        danger
        title={`Pause all ${kill?.toLowerCase()} sales?`}
        confirmLabel="Pause sales"
        body={
          <span className="flex gap-3">
            <ShieldAlert className="size-5 shrink-0 text-destructive" />
            <span>Every {kill?.toLowerCase()} API will stop receiving traffic and customers will see "temporarily unavailable". Existing bookings are not affected.</span>
          </span>
        }
        onConfirm={() => {
          if (kill === "Hotel") setHotelOn(false);
          if (kill === "Activity") setActOn(false);
          toast(`${kill} sales paused across all APIs.`);
        }}
      />

      <Modal
        open={hookOpen}
        onClose={() => setHookOpen(false)}
        title="Add webhook"
        footer={<><Btn onClick={() => setHookOpen(false)}>Cancel</Btn><Btn variant="primary" disabled={hookDraft.url.length < 10} onClick={() => { setHooks((hs) => [...hs, { id: `WH-${hs.length + 1}`, ...hookDraft, active: true, last: "never" }]); setHookOpen(false); toast("Webhook added."); }}>Add webhook</Btn></>}
      >
        <div className="space-y-4">
          <FieldRow label="Endpoint URL"><In value={hookDraft.url} onChange={(e) => setHookDraft({ ...hookDraft, url: e.target.value })} /></FieldRow>
          <FieldRow label="Event">
            <Sel value={hookDraft.events} onChange={(e) => setHookDraft({ ...hookDraft, events: e.target.value })}>
              {["booking.confirmed", "booking.failed", "booking.cancelled", "booking.amended", "refund.issued", "customer.created", "api.down"].map((e) => <option key={e}>{e}</option>)}
            </Sel>
          </FieldRow>
        </div>
      </Modal>
    </div>
  );
}
