import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowRight, CalendarClock, Check, CircleDollarSign, Hourglass, PenLine, Plus, Settings2, UserPen, X } from "lucide-react";
import { useToast } from "@/components/admin/AdminShell";
import {
  Area2,
  Btn,
  DataTable,
  Drawer,
  FieldRow,
  In,
  KV,
  KpiGrid,
  MiniSelect,
  Modal,
  PageIntro,
  Panel,
  Pill,
  SearchBox,
  Sel,
  Status,
  Toggle,
  Toolbar,
  enter,
  usd,
} from "@/components/admin/kit";
import { amendmentTypes, amendments as seed, bookings, type Amendment } from "@/data/admin";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/admin/amendments")({
  head: () => ({ meta: [{ title: "Amendments | BooyahGo Admin" }] }),
  component: AmendmentsPage,
});

type Rule = { type: (typeof amendmentTypes)[number]; fee: number; allowed: boolean; cutoff: string; product: "Hotel" | "Activity" | "Both" };

function AmendmentsPage() {
  const toast = useToast();
  const [rows, setRows] = useState<Amendment[]>(seed);
  const [q, setQ] = useState("");
  const [type, setType] = useState<string>("all");
  const [status, setStatus] = useState<"all" | Amendment["status"]>("all");
  const [sel, setSel] = useState<Amendment | null>(null);
  const [waive, setWaive] = useState(false);
  const [rules, setRules] = useState<Rule[]>([
    { type: "Date change", fee: 25, allowed: true, cutoff: "48 h before", product: "Both" },
    { type: "Guest name change", fee: 15, allowed: true, cutoff: "24 h before", product: "Both" },
    { type: "Add guest", fee: 0, allowed: true, cutoff: "24 h before", product: "Both" },
    { type: "Room upgrade", fee: 0, allowed: true, cutoff: "Check-in", product: "Hotel" },
    { type: "Board upgrade", fee: 0, allowed: true, cutoff: "Check-in", product: "Hotel" },
    { type: "Time slot change", fee: 10, allowed: true, cutoff: "12 h before", product: "Activity" },
    { type: "Pickup location change", fee: 0, allowed: true, cutoff: "12 h before", product: "Activity" },
    { type: "Special request", fee: 0, allowed: true, cutoff: "Any time", product: "Both" },
  ]);
  const [rulesOpen, setRulesOpen] = useState(false);
  const [newOpen, setNewOpen] = useState(false);
  const [nd, setNd] = useState({ ref: bookings[0]!.ref, type: "Date change" as Amendment["type"], to: "", note: "" });

  const list = rows.filter((r) => (type === "all" || r.type === type) && (status === "all" || r.status === status) && (r.ref + r.customer + r.id).toLowerCase().includes(q.toLowerCase()));
  const decide = (a: Amendment, s: Amendment["status"], msg: string) => {
    setRows((rs) => rs.map((r) => (r.id === a.id ? { ...r, status: s, fee: waive ? 0 : r.fee } : r)));
    setSel(null);
    toast(msg);
  };
  const pending = rows.filter((r) => r.status === "Requested");
  const collected = rows.filter((r) => r.status === "Completed" || r.status === "Approved").reduce((s, r) => s + r.fee + Math.max(0, r.priceDiff), 0);

  return (
    <div className="space-y-3">
      <PageIntro
        title="Amendments"
        subtitle="Date changes, guest details, upgrades, time slots, pickups and special requests."
        actions={
          <>
            <Btn icon={<Settings2 />} onClick={() => setRulesOpen(true)}>Amendment rules</Btn>
            <Btn variant="primary" icon={<Plus />} onClick={() => setNewOpen(true)}>New amendment</Btn>
          </>
        }
      />
      <KpiGrid
        cols={4}
        items={[
          { label: "Awaiting review", value: String(pending.length), icon: <Hourglass />, bad: pending.length > 0, trend: String(pending.length), note: "Customer-requested" },
          { label: "Amendments (MTD)", value: String(rows.length), icon: <PenLine />, spark: [4, 6, 5, 7, 9, 8, 11, 12], chart: "bar" },
          { label: "Upsell & fees", value: usd(collected), trend: "18%", icon: <CircleDollarSign />, note: "Upgrades + change fees" },
          { label: "Avg. turnaround", value: "2.4 h", trend: "0.6 h", down: true, icon: <CalendarClock />, note: "Request → supplier confirmed" },
        ]}
      />

      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4 xl:grid-cols-8">
        {amendmentTypes.map((t, i) => {
          const n = rows.filter((r) => r.type === t).length;
          return (
            <button key={t} onClick={() => setType(type === t ? "all" : t)} className={cn("rounded-xl border p-3 text-left transition-colors fade-up", type === t ? "border-brand bg-brand-50" : "border-border bg-card hover:border-brand-200")} style={enter(i)}>
              <p className="text-[20px] font-extrabold leading-none">{n}</p>
              <p className="mt-1 truncate text-[11.5px] font-semibold text-secondary-foreground">{t}</p>
            </button>
          );
        })}
      </div>

      <Panel title="Amendment requests" icon={<PenLine />} flush style={enter(4)}>
        <Toolbar>
          <SearchBox value={q} onChange={setQ} placeholder="Search request, booking ref or customer…" className="flex-1" />
          <MiniSelect label="Type" value={type} onChange={setType} options={[{ value: "all", label: "All types" }, ...amendmentTypes.map((t) => ({ value: t, label: t }))]} />
          <MiniSelect label="Status" value={status} onChange={setStatus} options={[{ value: "all", label: "Any status" }, { value: "Requested", label: "Requested" }, { value: "Processing", label: "Processing" }, { value: "Approved", label: "Approved" }, { value: "Completed", label: "Completed" }, { value: "Rejected", label: "Rejected" }]} />
        </Toolbar>
        <DataTable
          rows={list}
          rowKey={(r) => r.id}
          onRowClick={(a) => { setSel(a); setWaive(false); }}
          minWidth={1040}
          columns={[
            { key: "id", header: "Request", render: (r) => <span><b className="block">{r.id}</b><span className="text-[11px] text-muted-foreground">{r.requested} · {r.channel}</span></span>, sort: (r) => r.requested },
            { key: "ref", header: "Booking", render: (r) => <span><span className="block font-mono text-[12px] font-semibold text-brand">{r.ref}</span><span className="block max-w-[180px] truncate text-[11px] text-muted-foreground">{r.item}</span></span> },
            { key: "c", header: "Customer", render: (r) => r.customer },
            { key: "t", header: "Change", render: (r) => <Pill tone="brand" dot={false}>{r.type}</Pill> },
            { key: "ft", header: "From → To", render: (r) => <span className="flex items-center gap-1.5 text-[12px]"><span className="text-muted-foreground line-through">{r.from}</span><ArrowRight className="size-3 text-brand" /><b>{r.to}</b></span> },
            { key: "d", header: "Price diff", render: (r) => <span className={r.priceDiff > 0 ? "font-bold text-success-text" : r.priceDiff < 0 ? "font-bold text-destructive" : "text-muted-foreground"}>{r.priceDiff > 0 ? "+" : ""}{r.priceDiff ? usd(r.priceDiff) : "—"}</span>, sort: (r) => r.priceDiff },
            { key: "f", header: "Fee", render: (r) => (r.fee ? usd(r.fee) : "Free") },
            { key: "s", header: "Status", render: (r) => <Status value={r.status} /> },
          ]}
        />
      </Panel>

      <Drawer
        open={!!sel}
        onClose={() => setSel(null)}
        title={`${sel?.type ?? ""} · ${sel?.id ?? ""}`}
        sub={sel ? `${sel.ref} · ${sel.customer}` : ""}
        footer={
          sel && (sel.status === "Requested" || sel.status === "Processing") ? (
            <>
              <Btn variant="danger" icon={<X />} onClick={() => decide(sel, "Rejected", `${sel.id} rejected — customer notified.`)}>Reject</Btn>
              <Btn variant="primary" icon={<Check />} onClick={() => decide(sel, "Completed", `${sel.id} applied with supplier · ${sel.priceDiff + (waive ? 0 : sel.fee) > 0 ? `payment link for ${usd(sel.priceDiff + (waive ? 0 : sel.fee))} sent` : sel.priceDiff < 0 ? `${usd(-sel.priceDiff)} refunded` : "no charge"}.`)}>Approve & apply</Btn>
            </>
          ) : null
        }
      >
        {sel ? (
          <div className="space-y-5">
            <Status value={sel.status} />
            <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-3">
              <div className="rounded-xl border border-border bg-surface p-3"><p className="text-[11px] text-muted-foreground">Current</p><p className="text-[14px] font-bold">{sel.from}</p></div>
              <ArrowRight className="size-5 text-brand" />
              <div className="rounded-xl border border-brand bg-brand-50 p-3"><p className="text-[11px] text-muted-foreground">Requested</p><p className="text-[14px] font-bold text-brand">{sel.to}</p></div>
            </div>
            <section>
              <p className="eyebrow mb-1 text-muted-foreground">Details</p>
              <KV k="Booking" v={`${sel.ref} — ${sel.item}`} />
              <KV k="Product" v={sel.product} />
              <KV k="Requested via" v={sel.channel} />
              <KV k="Supplier availability" v={<span className="text-success-text">Available · re-quoted</span>} />
            </section>
            <section>
              <p className="eyebrow mb-1 text-muted-foreground">Charges</p>
              <KV k="Price difference" v={sel.priceDiff ? `${sel.priceDiff > 0 ? "+" : ""}${usd(sel.priceDiff)}` : "—"} />
              <KV k="Amendment fee" v={waive ? <span className="line-through">{usd(sel.fee)}</span> : sel.fee ? usd(sel.fee) : "Free"} />
              <KV k={sel.priceDiff + (waive ? 0 : sel.fee) >= 0 ? "Customer pays" : "Refund to customer"} v={<span className="text-[15px]">{usd(Math.abs(sel.priceDiff + (waive ? 0 : sel.fee)))}</span>} />
              {sel.fee ? (
                <div className="mt-2 flex items-center justify-between rounded-xl border border-border p-3">
                  <span className="text-[13px] font-semibold">Waive amendment fee</span>
                  <Toggle size="sm" label="Waive fee" checked={waive} onChange={setWaive} />
                </div>
              ) : null}
            </section>
          </div>
        ) : null}
      </Drawer>

      <Modal open={rulesOpen} onClose={() => setRulesOpen(false)} title="Amendment rules" sub="Which changes customers can make themselves, the fee and the cut-off." width={720} footer={<Btn variant="primary" onClick={() => { setRulesOpen(false); toast("Amendment rules saved."); }}>Save rules</Btn>}>
        <div className="space-y-2">
          {rules.map((r, i) => (
            <div key={r.type} className="grid grid-cols-[1fr_110px_140px_auto] items-center gap-3 rounded-xl border border-border px-3 py-2.5">
              <span><b className="block text-[13px]">{r.type}</b><span className="text-[11px] text-muted-foreground">{r.product === "Both" ? "Hotels & activities" : r.product + "s"}</span></span>
              <In type="number" min={0} value={r.fee} aria-label={`${r.type} fee`} onChange={(e) => setRules((rs) => rs.map((x, j) => (j === i ? { ...x, fee: Number(e.target.value) } : x)))} />
              <In value={r.cutoff} aria-label={`${r.type} cut-off`} onChange={(e) => setRules((rs) => rs.map((x, j) => (j === i ? { ...x, cutoff: e.target.value } : x)))} />
              <Toggle size="sm" label={`Allow ${r.type}`} checked={r.allowed} onChange={(v) => setRules((rs) => rs.map((x, j) => (j === i ? { ...x, allowed: v } : x)))} />
            </div>
          ))}
          <p className="pt-1 text-[11.5px] text-muted-foreground">Columns: fee (USD) · latest time before travel · self-service allowed</p>
        </div>
      </Modal>

      <Modal
        open={newOpen}
        onClose={() => setNewOpen(false)}
        title="New amendment"
        sub="Raise a change on behalf of a customer."
        footer={
          <>
            <Btn onClick={() => setNewOpen(false)}>Cancel</Btn>
            <Btn
              variant="primary"
              disabled={!nd.to}
              onClick={() => {
                const b = bookings.find((x) => x.ref === nd.ref)!;
                setRows((rs) => [{ id: `AMD-${7300 + rs.length}`, ref: b.ref, product: b.product, item: b.item, customer: b.customer, type: nd.type, from: "—", to: nd.to, priceDiff: 0, fee: rules.find((r) => r.type === nd.type)?.fee ?? 0, requested: "2026-12-19 18:30", status: "Requested", channel: "Call centre" }, ...rs]);
                setNewOpen(false);
                toast("Amendment raised and sent for supplier re-quote.");
              }}
            >
              Raise amendment
            </Btn>
          </>
        }
      >
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <FieldRow label="Booking" className="sm:col-span-2"><Sel value={nd.ref} onChange={(e) => setNd({ ...nd, ref: e.target.value })}>{bookings.filter((b) => b.status === "Confirmed").map((b) => <option key={b.ref} value={b.ref}>{b.ref} — {b.customer} — {b.item}</option>)}</Sel></FieldRow>
          <FieldRow label="Change type"><Sel value={nd.type} onChange={(e) => setNd({ ...nd, type: e.target.value as Amendment["type"] })}>{amendmentTypes.map((t) => <option key={t}>{t}</option>)}</Sel></FieldRow>
          <FieldRow label="New value"><In value={nd.to} onChange={(e) => setNd({ ...nd, to: e.target.value })} placeholder={nd.type === "Date change" ? "2027-01-12" : "New value"} /></FieldRow>
          <FieldRow label="Internal note" className="sm:col-span-2"><Area2 value={nd.note} onChange={(e) => setNd({ ...nd, note: e.target.value })} /></FieldRow>
        </div>
        <p className="mt-3 flex items-center gap-2 text-[12px] text-muted-foreground"><UserPen className="size-3.5" /> Logged against your admin account in the audit trail.</p>
      </Modal>
    </div>
  );
}
