import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Check, CircleDollarSign, FileText, Hourglass, Plus, Receipt, ShieldCheck, Trash2, Undo2, X, XCircle } from "lucide-react";
import { useToast } from "@/components/admin/AdminShell";
import {
  Area2,
  Btn,
  DataTable,
  Drawer,
  FieldRow,
  IconBtn,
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
  SectionLabel,
  Status,
  Toggle,
  Toolbar,
  enter,
  usd,
} from "@/components/admin/kit";
import { cancellations as seed, type Cancellation } from "@/data/admin";

export const Route = createFileRoute("/admin/cancellations")({
  head: () => ({ meta: [{ title: "Cancellations | BooyahGo Admin" }] }),
  component: CancellationsPage,
});

type Policy = { id: string; name: string; product: "Hotel" | "Activity" | "All"; rules: { before: string; fee: number }[]; active: boolean };

function CancellationsPage() {
  const toast = useToast();
  const [rows, setRows] = useState<Cancellation[]>(seed);
  const [q, setQ] = useState("");
  const [status, setStatus] = useState<"all" | Cancellation["status"]>("all");
  const [sel, setSel] = useState<Cancellation | null>(null);
  const [fee, setFee] = useState(0);
  const [refundTo, setRefundTo] = useState("Original payment method");
  const [reply, setReply] = useState("");
  const [policies, setPolicies] = useState<Policy[]>([
    { id: "CP-1", name: "Flexible hotel", product: "Hotel", rules: [{ before: "48 h+", fee: 0 }, { before: "24–48 h", fee: 50 }, { before: "< 24 h / no-show", fee: 100 }], active: true },
    { id: "CP-2", name: "Standard activity", product: "Activity", rules: [{ before: "24 h+", fee: 0 }, { before: "< 24 h", fee: 100 }], active: true },
    { id: "CP-3", name: "Peak season hotel", product: "Hotel", rules: [{ before: "14 days+", fee: 0 }, { before: "7–14 days", fee: 25 }, { before: "< 7 days", fee: 100 }], active: true },
    { id: "CP-4", name: "Non-refundable saver", product: "All", rules: [{ before: "Any time", fee: 100 }], active: true },
  ]);
  const [polOpen, setPolOpen] = useState(false);
  const [polDraft, setPolDraft] = useState<Policy>({ id: "", name: "", product: "Hotel", rules: [{ before: "48 h+", fee: 0 }, { before: "< 48 h", fee: 100 }], active: true });

  const list = rows.filter((r) => (status === "all" || r.status === status) && (r.ref + r.customer + r.item + r.id).toLowerCase().includes(q.toLowerCase()));
  const openReview = (c: Cancellation) => {
    setSel(c);
    setFee(c.fee);
    setReply("");
  };
  const decide = (c: Cancellation, s: Cancellation["status"], msg: string) => {
    setRows((rs) => rs.map((r) => (r.id === c.id ? { ...r, status: s, fee, refund: c.amount - fee } : r)));
    setSel(null);
    toast(msg);
  };

  const pending = rows.filter((r) => r.status === "Requested");
  const refunded = rows.filter((r) => r.status === "Refunded").reduce((s, r) => s + r.refund, 0);
  const fees = rows.filter((r) => r.status !== "Rejected" && r.status !== "Requested").reduce((s, r) => s + r.fee, 0);

  return (
    <div className="space-y-3">
      <PageIntro title="Cancellations" subtitle="Review cancellation requests, confirm with suppliers and issue refunds." />
      <KpiGrid
        cols={4}
        items={[
          { label: "Awaiting review", value: String(pending.length), bad: pending.length > 0, trend: String(pending.length), icon: <Hourglass />, note: "Oldest 18 h ago" },
          { label: "Refunded (MTD)", value: usd(refunded), icon: <Undo2 />, note: "Back to customers" },
          { label: "Fees retained", value: usd(fees), icon: <CircleDollarSign />, note: "Per cancellation policy" },
          { label: "Cancellation rate", value: "6.4%", trend: "0.8 pts", bad: true, icon: <XCircle />, spark: [5, 5.4, 5.8, 6.1, 5.9, 6.2, 6.6, 6.4] },
        ]}
      />

      <Panel title="Cancellation requests" icon={<XCircle />} flush style={enter(4)}>
        <Toolbar>
          <SearchBox value={q} onChange={setQ} placeholder="Search request, booking ref or customer…" className="flex-1" />
          <MiniSelect label="Status" value={status} onChange={setStatus} options={[{ value: "all", label: "Any status" }, { value: "Requested", label: "Requested" }, { value: "Processing", label: "Processing" }, { value: "Approved", label: "Approved" }, { value: "Refunded", label: "Refunded" }, { value: "Rejected", label: "Rejected" }]} />
        </Toolbar>
        <DataTable
          rows={list}
          rowKey={(r) => r.id}
          onRowClick={openReview}
          minWidth={1040}
          columns={[
            { key: "id", header: "Request", render: (r) => <span><b className="block">{r.id}</b><span className="text-[11px] text-muted-foreground">{r.requested}</span></span>, sort: (r) => r.requested },
            { key: "ref", header: "Booking", render: (r) => <span><span className="block font-mono text-[12px] font-semibold text-brand">{r.ref}</span><span className="block max-w-[200px] truncate text-[11px] text-muted-foreground">{r.product} · {r.item}</span></span> },
            { key: "c", header: "Customer", render: (r) => r.customer },
            { key: "rs", header: "Reason", render: (r) => <span className="text-secondary-foreground">{r.reason}</span> },
            { key: "p", header: "Policy", render: (r) => <Pill tone={r.policy === "Free cancellation" ? "success" : r.policy === "Partial refund" ? "warning" : "danger"} dot={false}>{r.policy}</Pill> },
            { key: "rf", header: "Refund", render: (r) => <span><b className="block">{usd(r.refund)}</b><span className="text-[11px] text-muted-foreground">of {usd(r.amount)}</span></span>, sort: (r) => r.refund },
            { key: "sup", header: "Supplier", render: (r) => <Status value={r.supplierStatus} /> },
            { key: "s", header: "Status", render: (r) => <Status value={r.status} /> },
          ]}
        />
      </Panel>

      <div className="grid grid-cols-1 gap-3 lg:grid-cols-12">
        <SectionLabel>Cancellation policies</SectionLabel>
        {policies.map((p, i) => (
          <Panel key={p.id} className="lg:col-span-3" style={enter(5 + i)}>
            <div className="flex items-start justify-between gap-2">
              <div>
                <p className="flex items-center gap-2 text-[14px] font-extrabold"><ShieldCheck className="size-4 text-lime-500" />{p.name}</p>
                <p className="text-[12px] text-muted-foreground">{p.product === "All" ? "All products" : p.product + "s"}</p>
              </div>
              <Toggle size="sm" label={`Toggle ${p.name}`} checked={p.active} onChange={(v) => setPolicies((ps) => ps.map((x) => (x.id === p.id ? { ...x, active: v } : x)))} />
            </div>
            <ul className="mt-3 space-y-1.5">
              {p.rules.map((r) => (
                <li key={r.before} className="flex items-center justify-between rounded-lg bg-surface px-2.5 py-1.5 text-[12px]">
                  <span>{r.before} before</span>
                  <b className={r.fee === 0 ? "text-success-text" : r.fee === 100 ? "text-destructive" : "text-warning"}>{r.fee === 0 ? "Free" : `${r.fee}% fee`}</b>
                </li>
              ))}
            </ul>
          </Panel>
        ))}
        <div className="lg:col-span-12">
          <Btn icon={<Plus />} onClick={() => setPolOpen(true)}>New policy</Btn>
        </div>
      </div>

      <Drawer
        open={!!sel}
        onClose={() => setSel(null)}
        title={`Review ${sel?.id ?? ""}`}
        sub={sel ? `${sel.ref} · ${sel.customer}` : ""}
        footer={
          sel && (sel.status === "Requested" || sel.status === "Processing") ? (
            <>
              <Btn variant="danger" icon={<X />} onClick={() => decide(sel, "Rejected", `${sel.id} rejected — customer notified.`)}>Reject</Btn>
              <Btn icon={<Check />} onClick={() => decide(sel, "Approved", `${sel.id} approved — awaiting supplier confirmation.`)}>Approve</Btn>
              <Btn variant="primary" icon={<Undo2 />} onClick={() => decide(sel, "Refunded", `${usd(sel.amount - fee)} refunded to ${sel.customer}.`)}>Approve & refund</Btn>
            </>
          ) : sel ? (
            <Btn icon={<Receipt />} onClick={() => toast("Credit note downloaded.")}>Download credit note</Btn>
          ) : null
        }
      >
        {sel ? (
          <div className="space-y-5">
            <div className="flex flex-wrap gap-2"><Status value={sel.status} /><Pill tone="neutral" dot={false}>Supplier: {sel.supplierStatus}</Pill></div>
            <section>
              <p className="eyebrow mb-1 text-muted-foreground">Request</p>
              <KV k="Booking" v={`${sel.ref} — ${sel.item}`} />
              <KV k="Requested" v={sel.requested} />
              <KV k="Reason" v={sel.reason} />
              <KV k="Policy" v={sel.policy} />
            </section>
            <section className="rounded-xl bg-brand p-4 text-white">
              <p className="text-[12px] text-white/60">Refund to customer</p>
              <p className="text-[28px] font-extrabold tracking-tight">{usd(sel.amount - fee)}</p>
              <div className="mt-2 space-y-1 text-[12.5px]">
                <div className="flex justify-between"><span className="text-white/70">Amount paid</span><span>{usd(sel.amount)}</span></div>
                <div className="flex justify-between"><span className="text-white/70">Cancellation fee</span><span className="text-lime-300">−{usd(fee)}</span></div>
              </div>
            </section>
            {sel.status === "Requested" || sel.status === "Processing" ? (
              <section className="grid grid-cols-2 gap-3">
                <FieldRow label="Cancellation fee (USD)" hint="Override as a goodwill gesture"><In type="number" min={0} max={sel.amount} value={fee} onChange={(e) => setFee(Math.min(sel.amount, Math.max(0, Number(e.target.value))))} /></FieldRow>
                <FieldRow label="Refund to"><Sel value={refundTo} onChange={(e) => setRefundTo(e.target.value)}><option>Original payment method</option><option>BooyahGo wallet credit</option><option>Reward points (+10%)</option></Sel></FieldRow>
                <FieldRow label="Quick fee" className="col-span-2">
                  <span className="flex flex-wrap gap-2">
                    {[0, 25, 50, 100].map((p) => <Btn key={p} variant={fee === Math.round((sel.amount * p) / 100) ? "primary" : "outline"} onClick={() => setFee(Math.round((sel.amount * p) / 100))}>{p === 0 ? "Waive" : `${p}%`}</Btn>)}
                  </span>
                </FieldRow>
                <FieldRow label="Message to customer" className="col-span-2"><Area2 value={reply} onChange={(e) => setReply(e.target.value)} placeholder="Optional — included in the confirmation email" /></FieldRow>
              </section>
            ) : null}
            <section className="flex items-center gap-2 rounded-xl border border-border p-3 text-[12.5px] text-secondary-foreground">
              <FileText className="size-4 text-brand" /> Supplier cancellation ref: <span className="font-mono font-semibold text-ink">CX-{sel.id.slice(4)}88</span>
            </section>
          </div>
        ) : null}
      </Drawer>

      <Modal
        open={polOpen}
        onClose={() => setPolOpen(false)}
        title="New cancellation policy"
        width={600}
        footer={<><Btn onClick={() => setPolOpen(false)}>Cancel</Btn><Btn variant="primary" disabled={!polDraft.name} onClick={() => { setPolicies((ps) => [...ps, { ...polDraft, id: `CP-${ps.length + 1}` }]); setPolOpen(false); toast(`Policy "${polDraft.name}" created.`); }}>Create policy</Btn></>}
      >
        <div className="grid grid-cols-2 gap-4">
          <FieldRow label="Policy name"><In value={polDraft.name} onChange={(e) => setPolDraft({ ...polDraft, name: e.target.value })} /></FieldRow>
          <FieldRow label="Product"><Sel value={polDraft.product} onChange={(e) => setPolDraft({ ...polDraft, product: e.target.value as Policy["product"] })}><option>Hotel</option><option>Activity</option><option value="All">All products</option></Sel></FieldRow>
          <div className="col-span-2 space-y-2">
            <p className="text-[12.5px] font-semibold">Fee bands</p>
            {polDraft.rules.map((r, i) => (
              <div key={i} className="flex items-center gap-2">
                <In value={r.before} onChange={(e) => setPolDraft({ ...polDraft, rules: polDraft.rules.map((x, j) => (j === i ? { ...x, before: e.target.value } : x)) })} placeholder="e.g. 72 h+" />
                <In type="number" min={0} max={100} value={r.fee} onChange={(e) => setPolDraft({ ...polDraft, rules: polDraft.rules.map((x, j) => (j === i ? { ...x, fee: Number(e.target.value) } : x)) })} className="w-28" />
                <span className="text-[12px] text-muted-foreground">% fee</span>
                <IconBtn label="Remove band" tone="danger" onClick={() => setPolDraft({ ...polDraft, rules: polDraft.rules.filter((_, j) => j !== i) })}><Trash2 /></IconBtn>
              </div>
            ))}
            <Btn icon={<Plus />} onClick={() => setPolDraft({ ...polDraft, rules: [...polDraft.rules, { before: "", fee: 50 }] })}>Add band</Btn>
          </div>
        </div>
      </Modal>
    </div>
  );
}
