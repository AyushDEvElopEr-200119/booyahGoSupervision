import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { Cpu, Database, Eraser, HardDrive, HeartPulse, Layers, Loader2, MemoryStick, RefreshCw, Server, ShieldAlert, Siren, Wrench } from "lucide-react";
import { useToast } from "@/components/admin/AdminShell";
import {
  Btn,
  C,
  ChartTip,
  Confirm,
  DataTable,
  KpiGrid,
  Meter,
  PageIntro,
  Panel,
  Pill,
  SectionLabel,
  Status,
  Toggle,
  axis,
  enter,
} from "@/components/admin/kit";
import { caches as seedCaches, incidents, queues, services } from "@/data/admin";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/admin/health")({
  head: () => ({ meta: [{ title: "System Health | BooyahGo Admin" }] }),
  component: HealthPage,
});

const series = (base: number, amp: number) => Array.from({ length: 30 }, (_, i) => ({ t: `${i * 2}m`, v: Math.round(base + Math.sin(i / 3) * amp + ((i * 37) % 7)) }));

function HealthPage() {
  const toast = useToast();
  const [caches, setCaches] = useState(seedCaches);
  const [flushing, setFlushing] = useState<string | null>(null);
  const [flushAll, setFlushAll] = useState(false);
  const [maint, setMaint] = useState(false);
  const [maintConfirm, setMaintConfirm] = useState(false);
  const [readOnly, setReadOnly] = useState(false);
  const [debug, setDebug] = useState(false);
  const [cpu, setCpu] = useState(series(42, 12));
  const [mem, setMem] = useState(series(63, 6));
  const [checked, setChecked] = useState("just now");

  useEffect(() => {
    const t = window.setInterval(() => {
      setCpu((s) => [...s.slice(1), { t: s[s.length - 1]!.t, v: Math.round(38 + Math.random() * 20) }]);
      setMem((s) => [...s.slice(1), { t: s[s.length - 1]!.t, v: Math.round(60 + Math.random() * 8) }]);
    }, 3000);
    return () => window.clearInterval(t);
  }, []);

  const flush = (key: string) => {
    setFlushing(key);
    window.setTimeout(() => {
      setCaches((cs) => cs.map((c) => (key === "all" || c.key === key ? { ...c, entries: 0, size: "0 MB", hit: 0 } : c)));
      setFlushing(null);
      toast(key === "all" ? "All caches flushed — they will warm up over the next few minutes." : `${caches.find((c) => c.key === key)?.label} flushed.`);
    }, 1100);
  };

  const up = services.filter((s) => s.status === "Operational").length;
  const lastCpu = cpu[cpu.length - 1]!.v;
  const lastMem = mem[mem.length - 1]!.v;

  return (
    <div className="space-y-3">
      <PageIntro
        title="System health"
        subtitle={`Platform services, infrastructure, caches and queues · checked ${checked}`}
        actions={
          <>
            <Btn icon={<RefreshCw />} onClick={() => { setChecked("just now"); toast("Health checks re-run on all services."); }}>Run checks</Btn>
            <Btn variant="danger" icon={<Eraser />} onClick={() => setFlushAll(true)}>Flush all caches</Btn>
          </>
        }
      />

      {maint ? (
        <div className="flex items-center gap-3 rounded-[14px] border border-warning/30 bg-warning-bg px-4 py-3 text-[13px] fade-up">
          <Wrench className="size-4 text-warning" />
          <span className="flex-1"><b className="text-warning">Maintenance mode is ON.</b> Customers see a maintenance page; admins can still sign in.</span>
          <Btn onClick={() => { setMaint(false); toast("Maintenance mode off — site is live."); }}>Turn off</Btn>
        </div>
      ) : null}

      <KpiGrid
        cols={4}
        items={[
          { label: "Services operational", value: `${up}/${services.length}`, icon: <HeartPulse />, note: services.filter((s) => s.status !== "Operational").map((s) => s.name).join(", ") || "All healthy" },
          { label: "Uptime (30d)", value: "99.94%", trend: "0.02 pts", icon: <Server />, note: "SLA target 99.9%" },
          { label: "CPU", value: `${lastCpu}%`, icon: <Cpu />, spark: cpu.map((c) => c.v), note: "12 nodes · auto-scaling" },
          { label: "Memory", value: `${lastMem}%`, icon: <MemoryStick />, spark: mem.map((m) => m.v), note: "Of 384 GB" },
        ]}
      />

      <div className="grid grid-cols-1 gap-3 lg:grid-cols-12">
        <Panel title="Services" icon={<Server />} className="lg:col-span-7" style={enter(4)} flush>
          <DataTable
            rows={services}
            rowKey={(s) => s.name}
            minWidth={560}
            columns={[
              { key: "n", header: "Service", render: (s) => <span className="flex items-center gap-2.5"><span className={cn("size-2.5 rounded-full", s.status === "Operational" ? "bg-success" : s.status === "Degraded" ? "bg-warning" : "bg-hold")} /><span><b className="block">{s.name}</b><span className="text-[11px] text-muted-foreground">{s.version} · {s.region}</span></span></span> },
              { key: "u", header: "Uptime", render: (s) => <span className="block w-24"><span className="text-[12px] font-semibold">{s.uptime}%</span><Meter value={(s.uptime - 99) * 100} tone={s.uptime > 99.9 ? "success" : "warning"} className="mt-1" /></span> },
              { key: "l", header: "Latency", render: (s) => (s.latency ? `${s.latency} ms` : "—") },
              { key: "s", header: "Status", render: (s) => <Status value={s.status === "Maintenance" ? "Scheduled" : s.status} /> },
            ]}
          />
        </Panel>

        <Panel title="Infrastructure" sub="live" icon={<Cpu />} className="lg:col-span-5" style={enter(5)}>
          <div className="h-[150px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={cpu.map((c, i) => ({ t: c.t, cpu: c.v, mem: mem[i]?.v ?? 0 }))} margin={{ top: 4, right: 4, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="cpu" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor={C.brand} stopOpacity={0.2} /><stop offset="100%" stopColor={C.brand} stopOpacity={0} /></linearGradient>
                </defs>
                <CartesianGrid vertical={false} stroke={C.grid} />
                <XAxis dataKey="t" {...axis} hide />
                <YAxis {...axis} domain={[0, 100]} />
                <Tooltip content={<ChartTip fmt={(v) => `${v}%`} />} />
                <Area type="monotone" dataKey="cpu" name="CPU" stroke={C.brand} strokeWidth={2} fill="url(#cpu)" isAnimationActive={false} />
                <Area type="monotone" dataKey="mem" name="Memory" stroke={C.sky} strokeWidth={2} fill="transparent" isAnimationActive={false} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
          <div className="mt-3 grid grid-cols-2 gap-2">
            {[
              { k: "Database", v: "41% · 312 conn", icon: <Database className="size-4" />, p: 41 },
              { k: "Disk", v: "58% of 4 TB", icon: <HardDrive className="size-4" />, p: 58 },
              { k: "Redis", v: "62% · 18.6 GB", icon: <Layers className="size-4" />, p: 62 },
              { k: "Error budget", v: "71% left", icon: <ShieldAlert className="size-4" />, p: 71 },
            ].map((r) => (
              <div key={r.k} className="rounded-xl bg-surface p-3">
                <p className="flex items-center gap-1.5 text-[11.5px] text-muted-foreground">{r.icon}{r.k}</p>
                <p className="mt-0.5 text-[13px] font-bold">{r.v}</p>
                <Meter value={r.p} tone={r.p > 85 ? "danger" : "brand"} className="mt-1.5" />
              </div>
            ))}
          </div>
        </Panel>

        <SectionLabel>Cache & queues</SectionLabel>
        <Panel title="Caches" icon={<Layers />} className="lg:col-span-7" style={enter(6)} flush>
          <DataTable
            rows={caches}
            rowKey={(c) => c.key}
            minWidth={600}
            columns={[
              { key: "n", header: "Cache", render: (c) => <span><b className="block">{c.label}</b><span className="font-mono text-[11px] text-muted-foreground">{c.key} · TTL {c.ttl}</span></span> },
              { key: "s", header: "Size", render: (c) => <span><b className="block">{c.size}</b><span className="text-[11px] text-muted-foreground">{c.entries.toLocaleString()} keys</span></span> },
              { key: "h", header: "Hit rate", render: (c) => <span className="block w-24"><span className="text-[12px] font-semibold">{c.hit}%</span><Meter value={c.hit} tone={c.hit > 90 ? "success" : c.hit > 70 ? "sky" : "warning"} className="mt-1" /></span> },
              { key: "x", header: "", render: (c) => <Btn icon={flushing === c.key || flushing === "all" ? <Loader2 className="animate-spin" /> : <Eraser />} disabled={!!flushing} onClick={() => flush(c.key)}>Flush</Btn> },
            ]}
          />
        </Panel>
        <Panel title="Message queues" icon={<Layers />} className="lg:col-span-5" style={enter(7)}>
          <ul className="space-y-2.5">
            {queues.map((qq) => (
              <li key={qq.name} className="rounded-xl border border-border p-3">
                <div className="flex items-center justify-between text-[12.5px]">
                  <span className="font-mono font-semibold">{qq.name}</span>
                  <Pill tone={qq.depth > 1000 ? "warning" : "success"} dot={false}>{qq.depth.toLocaleString()} queued</Pill>
                </div>
                <div className="mt-1.5 flex justify-between text-[11.5px] text-muted-foreground">
                  <span>{qq.consumers} consumers</span>
                  <span>{qq.rate} msg/s</span>
                </div>
                <Meter value={Math.min(100, qq.depth / 25)} tone={qq.depth > 1000 ? "warning" : "sky"} className="mt-1.5" />
              </li>
            ))}
          </ul>
        </Panel>

        <SectionLabel>Controls & incidents</SectionLabel>
        <Panel title="Platform controls" icon={<Wrench />} className="lg:col-span-5" style={enter(8)}>
          <div className="space-y-2">
            {[
              ["Maintenance mode", "Show a maintenance page to customers", maint, (v: boolean) => (v ? setMaintConfirm(true) : (setMaint(false), toast("Maintenance mode off.")))],
              ["Read-only bookings", "Allow search but block new bookings", readOnly, (v: boolean) => { setReadOnly(v); toast(`Read-only mode ${v ? "on" : "off"}.`); }],
              ["Verbose debug logging", "Log full supplier payloads for 1 hour", debug, (v: boolean) => { setDebug(v); toast(`Debug logging ${v ? "on for 60 min" : "off"}.`); }],
            ].map(([t, d, v, fn]) => (
              <div key={t as string} className="flex items-center justify-between gap-3 rounded-xl border border-border px-3 py-2.5">
                <span><b className="block text-[13px]">{t as string}</b><span className="text-[11.5px] text-muted-foreground">{d as string}</span></span>
                <Toggle label={t as string} checked={v as boolean} onChange={fn as (b: boolean) => void} />
              </div>
            ))}
            <div className="grid grid-cols-2 gap-2 pt-1">
              <Btn icon={<RefreshCw />} onClick={() => toast("Static content re-index started (≈ 12 min).")}>Re-index search</Btn>
              <Btn icon={<RefreshCw />} onClick={() => toast("FX rates refreshed from provider.")}>Refresh FX rates</Btn>
            </div>
          </div>
        </Panel>
        <Panel title="Incidents" icon={<Siren />} className="lg:col-span-7" style={enter(9)} flush>
          <DataTable
            rows={incidents}
            rowKey={(i) => i.id}
            minWidth={560}
            columns={[
              { key: "id", header: "Incident", render: (i) => <span><b className="block">{i.title}</b><span className="text-[11px] text-muted-foreground">{i.id} · started {i.started}</span></span> },
              { key: "s", header: "Severity", render: (i) => <Pill tone={i.severity === "Critical" ? "danger" : i.severity === "Warning" ? "warning" : "info"}>{i.severity}</Pill> },
              { key: "st", header: "Status", render: (i) => <Status value={i.status === "Investigating" ? "Review" : i.status} /> },
            ]}
          />
        </Panel>
      </div>

      <Confirm
        open={flushAll}
        onClose={() => setFlushAll(false)}
        danger
        title="Flush all caches?"
        confirmLabel="Flush everything"
        body="Rates, availability, content and search caches will be emptied. Expect slower searches and higher supplier API load for 5–10 minutes while caches warm up. Customer sessions are kept."
        onConfirm={() => flush("all")}
      />
      <Confirm
        open={maintConfirm}
        onClose={() => setMaintConfirm(false)}
        danger
        title="Turn on maintenance mode?"
        confirmLabel="Turn on"
        body="Customers will not be able to search or book until you turn it off. In-progress payments are allowed to finish."
        onConfirm={() => { setMaint(true); toast("Maintenance mode on."); }}
      />
    </div>
  );
}
