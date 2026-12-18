import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { AlertTriangle, Bug, Copy, Info, Pause, Play, ScrollText, ShieldAlert, Timer } from "lucide-react";
import { useToast } from "@/components/admin/AdminShell";
import {
  Btn,
  C,
  ChartTip,
  DataTable,
  Drawer,
  ExportBtn,
  KV,
  KpiGrid,
  MiniSelect,
  PageIntro,
  Panel,
  Pill,
  SearchBox,
  Toolbar,
  axis,
  downloadCsv,
  enter,
  type Tone,
} from "@/components/admin/kit";
import { logs as seed, type LogEntry, type LogLevel } from "@/data/admin";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/admin/logs")({
  head: () => ({ meta: [{ title: "Logs | BooyahGo Admin" }] }),
  component: LogsPage,
});

const levelTone: Record<LogLevel, Tone> = { INFO: "info", WARN: "warning", ERROR: "danger", DEBUG: "neutral" };
const sources = ["API", "Booking", "Payment", "Auth", "Admin", "Scheduler"] as const;

const hourly = Array.from({ length: 24 }, (_, h) => ({
  h: String(h).padStart(2, "0"),
  info: Math.round(800 + Math.sin(h / 3) * 300 + h * 12),
  warn: Math.round(40 + Math.abs(Math.sin(h / 2)) * 60),
  error: Math.round(8 + (h === 8 || h === 9 ? 70 : Math.abs(Math.cos(h)) * 18)),
}));

function LogsPage() {
  const toast = useToast();
  const [rows, setRows] = useState<LogEntry[]>(seed);
  const [q, setQ] = useState("");
  const [level, setLevel] = useState<"all" | LogLevel>("all");
  const [source, setSource] = useState<string>("all");
  const [sel, setSel] = useState<LogEntry | null>(null);
  const [live, setLive] = useState(false);

  useEffect(() => {
    if (!live) return;
    const t = window.setInterval(() => {
      setRows((rs) => {
        const base = rs[Math.floor(Math.random() * Math.min(rs.length, 30))]!;
        const now = new Date();
        const stamp = `2026-12-19 ${String(now.getHours()).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")}:${String(now.getSeconds()).padStart(2, "0")}`;
        return [{ ...base, id: `LOG-${Date.now()}`, time: stamp, traceId: Math.random().toString(16).slice(2, 16) }, ...rs].slice(0, 200);
      });
    }, 2000);
    return () => window.clearInterval(t);
  }, [live]);

  const list = rows.filter((r) => (level === "all" || r.level === level) && (source === "all" || r.source === source) && (r.message + r.service + r.traceId + r.user).toLowerCase().includes(q.toLowerCase()));
  const count = (l: LogLevel) => rows.filter((r) => r.level === l).length;

  return (
    <div className="space-y-3">
      <PageIntro
        title="Logs"
        subtitle="Supplier API calls, booking flow, payments, sign-ins and every admin action."
        actions={
          <>
            <Btn variant={live ? "primary" : "outline"} icon={live ? <Pause /> : <Play />} onClick={() => { setLive((l) => !l); toast(live ? "Live tail paused." : "Live tail on — new entries every 2 s."); }}>
              {live ? "Pause live tail" : "Live tail"}
            </Btn>
            <ExportBtn onClick={() => downloadCsv("BooyahGo_logs.csv", ["Time", "Level", "Source", "Service", "Message", "Status", "Duration ms", "Trace", "User"], list.map((r) => [r.time, r.level, r.source, r.service, r.message, r.status, r.duration, r.traceId, r.user]))} />
          </>
        }
      />
      <KpiGrid
        cols={4}
        items={[
          { label: "Events (24h)", value: "28,914", icon: <ScrollText />, spark: hourly.map((h) => h.info), chart: "bar" },
          { label: "Errors", value: String(count("ERROR")), bad: true, trend: "12", icon: <ShieldAlert />, note: "In this sample" },
          { label: "Warnings", value: String(count("WARN")), icon: <AlertTriangle />, note: "Latency & price changes" },
          { label: "P95 API latency", value: "1.18 s", icon: <Timer />, note: "Supplier calls" },
        ]}
      />

      <Panel title="Events by hour" icon={<Bug />} style={enter(4)}>
        <div className="h-[180px]">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={hourly} margin={{ top: 4, right: 4, left: -16, bottom: 0 }}>
              <CartesianGrid vertical={false} stroke={C.grid} />
              <XAxis dataKey="h" {...axis} />
              <YAxis {...axis} />
              <Tooltip cursor={{ fill: "rgba(11,58,151,0.04)" }} content={<ChartTip />} />
              <Bar dataKey="info" name="Info" stackId="a" fill={C.pale} />
              <Bar dataKey="warn" name="Warn" stackId="a" fill={C.warning} />
              <Bar dataKey="error" name="Error" stackId="a" fill={C.danger} radius={[3, 3, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </Panel>

      <Panel flush style={enter(5)}>
        <Toolbar className="pt-4">
          <SearchBox value={q} onChange={setQ} placeholder="Search message, service, trace ID or user…" className="flex-1" />
          <MiniSelect label="Source" value={source} onChange={setSource} options={[{ value: "all", label: "All sources" }, ...sources.map((s) => ({ value: s, label: s }))]} />
          <div className="inline-flex rounded-lg border border-border bg-surface p-0.5 text-[12px] font-semibold">
            {(["all", "ERROR", "WARN", "INFO", "DEBUG"] as const).map((l) => (
              <button key={l} onClick={() => setLevel(l)} className={cn("rounded-md px-2.5 py-1", level === l ? "bg-card text-brand shadow-[0_1px_2px_rgba(20,20,20,0.12)]" : "text-secondary-foreground hover:text-ink")}>
                {l === "all" ? "All" : l}
              </button>
            ))}
          </div>
          {live ? <span className="flex items-center gap-1.5 text-[12px] font-semibold text-success-text"><span className="size-2 animate-pulse rounded-full bg-success" />Live</span> : null}
        </Toolbar>
        <DataTable
          rows={list}
          rowKey={(r) => r.id}
          onRowClick={setSel}
          pageSize={12}
          minWidth={1000}
          columns={[
            { key: "t", header: "Time", render: (r) => <span className="font-mono text-[11.5px] text-secondary-foreground">{r.time}</span>, sort: (r) => r.time },
            { key: "l", header: "Level", render: (r) => <Pill tone={levelTone[r.level]}>{r.level}</Pill> },
            { key: "s", header: "Source", render: (r) => <span className="text-[12px]"><b className="block">{r.source}</b><span className="text-muted-foreground">{r.service}</span></span> },
            { key: "m", header: "Message", render: (r) => <span className="block max-w-[360px] truncate">{r.message}</span> },
            { key: "c", header: "Status", render: (r) => <span className={cn("font-mono text-[12px] font-bold", r.status >= 500 ? "text-destructive" : r.status >= 400 ? "text-warning" : "text-success-text")}>{r.status}</span> },
            { key: "d", header: "Duration", render: (r) => <span className={r.duration > 1000 ? "font-semibold text-warning" : ""}>{r.duration} ms</span>, sort: (r) => r.duration },
            { key: "tr", header: "Trace", render: (r) => <span className="font-mono text-[11px] text-muted-foreground">{r.traceId.slice(0, 10)}…</span> },
          ]}
        />
      </Panel>

      <Drawer open={!!sel} onClose={() => setSel(null)} title={sel?.message ?? ""} sub={sel ? `${sel.time} · ${sel.service}` : ""}>
        {sel ? (
          <div className="space-y-5">
            <div className="flex gap-2"><Pill tone={levelTone[sel.level]}>{sel.level}</Pill><Pill tone="neutral" dot={false}>{sel.source}</Pill></div>
            <section>
              <KV k="Log ID" v={sel.id} />
              <KV k="Trace ID" v={<span className="flex items-center gap-1 font-mono text-[12px]">{sel.traceId}<button aria-label="Copy trace ID" onClick={() => { void navigator.clipboard?.writeText(sel.traceId); toast("Trace ID copied."); }} className="text-muted-foreground hover:text-brand"><Copy className="size-3.5" /></button></span>} />
              <KV k="HTTP status" v={sel.status} />
              <KV k="Duration" v={`${sel.duration} ms`} />
              <KV k="Actor" v={sel.user} />
            </section>
            <section>
              <p className="eyebrow mb-2 flex items-center gap-1.5 text-muted-foreground"><Info className="size-3.5" />Request</p>
              <pre className="overflow-x-auto rounded-xl bg-ink p-3 text-[11.5px] leading-relaxed text-[#cfe3ff]">{JSON.stringify({ method: sel.source === "API" ? "POST" : "GET", url: `/${sel.service.toLowerCase().replace(/\s/g, "-")}/v1/${sel.source.toLowerCase()}`, headers: { "x-trace-id": sel.traceId, authorization: "Bearer ••••••" }, body: { destination: "DXB", checkIn: "2027-01-14", nights: 3, rooms: [{ adults: 2 }] } }, null, 2)}</pre>
            </section>
            <section>
              <p className="eyebrow mb-2 text-muted-foreground">Response</p>
              <pre className="overflow-x-auto rounded-xl bg-ink p-3 text-[11.5px] leading-relaxed text-[#cfe3ff]">{JSON.stringify(sel.status >= 400 ? { error: { code: sel.status, message: sel.message } } : { status: "OK", results: 214, cached: false, ms: sel.duration }, null, 2)}</pre>
            </section>
          </div>
        ) : null}
      </Drawer>
    </div>
  );
}
