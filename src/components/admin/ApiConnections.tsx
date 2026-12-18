import { useState } from "react";
import { Activity, Gauge, KeyRound, Loader2, Network, Plus, PlugZap, Power, RotateCw, Settings2, Zap } from "lucide-react";
import { useToast } from "@/components/admin/AdminShell";
import {
  Btn,
  Drawer,
  FieldRow,
  In,
  KV,
  KpiGrid,
  Meter,
  Modal,
  PageIntro,
  Pill,
  SearchBox,
  Sel,
  Status,
  Toggle,
  enter,
} from "@/components/admin/kit";
import { apiConnections, suppliers, type ApiConn, type Product } from "@/data/admin";
import { cn } from "@/lib/utils";

const serviceLabels: Record<keyof ApiConn["services"], string> = {
  search: "Search & availability",
  book: "Booking",
  cancel: "Cancellation",
  amend: "Amendment",
  content: "Static content",
};

export function ApiConnectionsView({ product }: { product: Product }) {
  const toast = useToast();
  const [rows, setRows] = useState<ApiConn[]>(apiConnections.filter((a) => a.product === product));
  const [q, setQ] = useState("");
  const [env, setEnv] = useState<"all" | ApiConn["env"]>("all");
  const [sel, setSel] = useState<ApiConn | null>(null);
  const [testing, setTesting] = useState<string | null>(null);
  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState({ name: "", provider: suppliers[0]!.name, protocol: "REST/JSON" as ApiConn["protocol"], env: "Sandbox" as ApiConn["env"], endpoint: "https://", key: "" });

  const list = rows.filter((r) => (env === "all" || r.env === env) && (r.name + r.provider).toLowerCase().includes(q.toLowerCase()));
  const patch = (id: string, p: Partial<ApiConn>) => {
    setRows((rs) => rs.map((r) => (r.id === id ? { ...r, ...p } : r)));
    setSel((s) => (s && s.id === id ? { ...s, ...p } : s));
  };
  const setActive = (a: ApiConn, v: boolean) => {
    patch(a.id, v ? { active: true, health: a.health === "Down" ? "Healthy" : a.health, latency: a.latency || 450, success: a.success || 98.5, lastSync: "just now" } : { active: false });
    toast(`${a.name} ${v ? "activated — receiving live traffic" : "deactivated — traffic rerouted to fallback APIs"}.`);
  };
  const test = (a: ApiConn) => {
    setTesting(a.id);
    window.setTimeout(() => {
      setTesting(null);
      if (!a.active) toast(`${a.name}: connection refused — enable the API first.`);
      else toast(`${a.name}: handshake OK · ${a.latency} ms · auth valid.`);
    }, 1200);
  };

  const active = rows.filter((r) => r.active);
  const calls = active.reduce((s, r) => s + r.calls24h, 0);
  const errors = active.reduce((s, r) => s + r.errors24h, 0);
  const label = product === "Hotel" ? "Hotel" : "Activity";

  return (
    <div className="space-y-3">
      <PageIntro
        title={`${label} APIs`}
        subtitle={`Activate, deactivate and tune every ${label.toLowerCase()} supplier connection routed through the BooyahGo hub.`}
        actions={<Btn variant="primary" icon={<Plus />} onClick={() => setOpen(true)}>Add connection</Btn>}
      />
      <KpiGrid
        cols={4}
        items={[
          { label: "Active connections", value: `${active.length}/${rows.length}`, icon: <PlugZap />, note: `${rows.filter((r) => r.env === "Sandbox").length} sandbox` },
          { label: "Calls (24h)", value: calls.toLocaleString(), trend: "6.2%", icon: <Activity />, spark: [60, 64, 70, 68, 75, 79, 83, 88], chart: "bar" },
          { label: "Error rate (24h)", value: `${((errors / Math.max(calls, 1)) * 100).toFixed(2)}%`, bad: errors / Math.max(calls, 1) > 0.015, trend: "0.2 pts", icon: <Zap />, note: "Timeouts, 5xx, mapping errors" },
          { label: "Avg. latency", value: `${Math.round(active.reduce((s, r) => s + r.latency, 0) / Math.max(active.length, 1))} ms`, icon: <Gauge />, note: "P50 search response" },
        ]}
      />

      <div className="flex flex-wrap items-center gap-2 fade-up">
        <SearchBox value={q} onChange={setQ} placeholder="Search connection or provider…" className="flex-1" />
        <div className="inline-flex rounded-lg border border-border bg-surface p-0.5 text-[12px] font-semibold">
          {(["all", "Production", "Sandbox"] as const).map((e) => (
            <button key={e} onClick={() => setEnv(e)} className={cn("rounded-md px-2.5 py-1", env === e ? "bg-card text-brand shadow-[0_1px_2px_rgba(20,20,20,0.12)]" : "text-secondary-foreground hover:text-ink")}>
              {e === "all" ? "All environments" : e}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-3 md:grid-cols-2 2xl:grid-cols-3">
        {list.map((a, i) => (
          <article key={a.id} className={cn("flex flex-col rounded-[16px] border bg-card p-5 fade-up lift", a.active ? "border-border" : "border-dashed border-border opacity-80")} style={enter(4 + i)}>
            <div className="flex items-start justify-between gap-3">
              <div className="flex min-w-0 items-center gap-3">
                <span className={cn("flex size-10 shrink-0 items-center justify-center rounded-xl", a.active ? "bg-brand text-lime-300" : "bg-muted text-muted-foreground")}>
                  <Network className="size-5" />
                </span>
                <div className="min-w-0">
                  <h3 className="truncate text-[14.5px] font-extrabold tracking-[-0.01em] text-ink">{a.name}</h3>
                  <p className="truncate text-[12px] text-muted-foreground">{a.provider} · {a.protocol}</p>
                </div>
              </div>
              <Toggle label={`${a.active ? "Deactivate" : "Activate"} ${a.name}`} checked={a.active} onChange={(v) => setActive(a, v)} />
            </div>
            <div className="mt-3 flex flex-wrap gap-1.5">
              <Status value={a.active ? a.health : "Inactive"} />
              <Pill tone={a.env === "Production" ? "brand" : "neutral"} dot={false}>{a.env}</Pill>
              <Pill tone="neutral" dot={false}>Priority {a.priority}</Pill>
            </div>
            <div className="mt-4 grid grid-cols-3 gap-2 text-center">
              {[
                ["Latency", a.active ? `${a.latency} ms` : "—"],
                ["Success", a.active ? `${a.success}%` : "—"],
                ["Calls 24h", a.active ? `${(a.calls24h / 1000).toFixed(1)}k` : "—"],
              ].map(([k, v]) => (
                <div key={k} className="rounded-xl bg-surface px-2 py-2.5">
                  <p className="text-[10.5px] text-muted-foreground">{k}</p>
                  <p className="text-[14px] font-extrabold">{v}</p>
                </div>
              ))}
            </div>
            {a.active ? <Meter value={a.success} tone={a.success > 99 ? "success" : a.success > 96 ? "sky" : "warning"} className="mt-3" /> : null}
            <div className="mt-3 flex flex-wrap gap-1">
              {(Object.keys(serviceLabels) as (keyof ApiConn["services"])[]).map((k) => (
                <span key={k} className={cn("rounded-md px-1.5 py-0.5 text-[10.5px] font-semibold", a.services[k] ? "bg-success-bg text-success-text" : "bg-muted text-muted-foreground line-through")}>
                  {serviceLabels[k].split(" ")[0]}
                </span>
              ))}
            </div>
            <p className="mt-3 text-[11.5px] text-muted-foreground">Last sync {a.lastSync} · limit {a.rateLimit}</p>
            <div className="mt-auto flex gap-2 pt-4">
              <Btn className="flex-1" icon={testing === a.id ? <Loader2 className="animate-spin" /> : <PlugZap />} onClick={() => test(a)} disabled={testing === a.id}>
                {testing === a.id ? "Testing…" : "Test"}
              </Btn>
              <Btn className="flex-1" icon={<Settings2 />} onClick={() => setSel(a)}>Configure</Btn>
            </div>
          </article>
        ))}
      </div>

      <Drawer
        open={!!sel}
        onClose={() => setSel(null)}
        title={sel?.name ?? ""}
        sub={sel ? `${sel.id} · ${sel.provider}` : ""}
        footer={
          sel ? (
            <>
              <Btn variant={sel.active ? "danger" : "outline"} icon={<Power />} onClick={() => setActive(sel, !sel.active)}>{sel.active ? "Deactivate" : "Activate"}</Btn>
              <Btn variant="primary" onClick={() => { toast("Connection settings saved."); setSel(null); }}>Save</Btn>
            </>
          ) : null
        }
      >
        {sel ? (
          <div className="space-y-5">
            <section>
              <p className="eyebrow mb-1 text-muted-foreground">Connection</p>
              <KV k="Status" v={<Status value={sel.active ? sel.health : "Inactive"} />} />
              <KV k="Protocol" v={sel.protocol} />
              <KV k="Environment" v={sel.env} />
              <KV k="Endpoint" v={<span className="font-mono text-[12px]">{sel.endpoint}</span>} />
            </section>
            <section>
              <p className="eyebrow mb-2 text-muted-foreground">Credentials</p>
              <div className="flex items-center gap-2 rounded-xl border border-border p-3">
                <KeyRound className="size-4 text-brand" />
                <span className="flex-1 font-mono text-[12.5px]">{sel.key}</span>
                <Btn icon={<RotateCw />} onClick={() => toast("New key requested from supplier — old key stays valid for 24 h.")}>Rotate</Btn>
              </div>
            </section>
            <section>
              <p className="eyebrow mb-2 text-muted-foreground">Enabled services</p>
              <div className="space-y-2">
                {(Object.keys(serviceLabels) as (keyof ApiConn["services"])[]).map((k) => (
                  <div key={k} className="flex items-center justify-between rounded-xl border border-border px-3 py-2.5">
                    <span className="text-[13px] font-semibold">{serviceLabels[k]}</span>
                    <Toggle size="sm" label={serviceLabels[k]} checked={sel.services[k]} onChange={(v) => patch(sel.id, { services: { ...sel.services, [k]: v } })} />
                  </div>
                ))}
              </div>
            </section>
            <section className="grid grid-cols-2 gap-3">
              <FieldRow label="Routing priority" hint="1 = tried first"><In type="number" min={1} value={sel.priority} onChange={(e) => patch(sel.id, { priority: Number(e.target.value) })} /></FieldRow>
              <FieldRow label="Timeout (s)"><In type="number" min={1} value={sel.timeout} onChange={(e) => patch(sel.id, { timeout: Number(e.target.value) })} /></FieldRow>
              <FieldRow label="Rate limit"><In value={sel.rateLimit} onChange={(e) => patch(sel.id, { rateLimit: e.target.value })} /></FieldRow>
              <FieldRow label="Retries on failure"><Sel defaultValue="2"><option>0</option><option>1</option><option>2</option><option>3</option></Sel></FieldRow>
            </section>
          </div>
        ) : null}
      </Drawer>

      <Modal
        open={open}
        onClose={() => setOpen(false)}
        title={`Add ${label.toLowerCase()} API connection`}
        sub="New connections start in sandbox and inactive until tested."
        width={600}
        footer={
          <>
            <Btn onClick={() => setOpen(false)}>Cancel</Btn>
            <Btn
              variant="primary"
              disabled={!draft.name || !draft.key}
              onClick={() => {
                setRows((rs) => [...rs, { ...draft, id: `API-${product[0]}${rs.length + 10}`, product, key: `${draft.key.slice(0, 3)}_••••••••${draft.key.slice(-4)}`, active: false, health: "Down", latency: 0, success: 0, calls24h: 0, errors24h: 0, rateLimit: "10 req/s", priority: rs.length + 1, timeout: 10, lastSync: "never", services: { search: true, book: true, cancel: true, amend: false, content: true } }]);
                toast(`${draft.name} added — run a test, then activate.`);
                setOpen(false);
              }}
            >
              Add connection
            </Btn>
          </>
        }
      >
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <FieldRow label="Connection name" className="sm:col-span-2"><In value={draft.name} onChange={(e) => setDraft({ ...draft, name: e.target.value })} /></FieldRow>
          <FieldRow label="Supplier"><Sel value={draft.provider} onChange={(e) => setDraft({ ...draft, provider: e.target.value })}>{suppliers.map((s) => <option key={s.id}>{s.name}</option>)}</Sel></FieldRow>
          <FieldRow label="Protocol"><Sel value={draft.protocol} onChange={(e) => setDraft({ ...draft, protocol: e.target.value as ApiConn["protocol"] })}><option>REST/JSON</option><option>SOAP/XML</option><option>GraphQL</option></Sel></FieldRow>
          <FieldRow label="Environment"><Sel value={draft.env} onChange={(e) => setDraft({ ...draft, env: e.target.value as ApiConn["env"] })}><option>Sandbox</option><option>Production</option></Sel></FieldRow>
          <FieldRow label="Endpoint URL"><In value={draft.endpoint} onChange={(e) => setDraft({ ...draft, endpoint: e.target.value })} /></FieldRow>
          <FieldRow label="API key" hint="Stored encrypted; shown masked afterwards" className="sm:col-span-2"><In type="password" autoComplete="off" value={draft.key} onChange={(e) => setDraft({ ...draft, key: e.target.value })} /></FieldRow>
        </div>
      </Modal>
    </div>
  );
}
