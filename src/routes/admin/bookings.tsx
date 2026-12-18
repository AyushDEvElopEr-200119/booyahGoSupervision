import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { Building2, CheckCircle2, CircleDollarSign, Clock, Mail, MessageSquarePlus, PenLine, RotateCw, Sparkles, XCircle } from "lucide-react";
import { useToast } from "@/components/admin/AdminShell";
import {
  Area2,
  Btn,
  Confirm,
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
  Status,
  Toolbar,
  downloadCsv,
  enter,
  usd,
} from "@/components/admin/kit";
import { bookings as seed, channels, type Booking, type BookingStatus } from "@/data/admin";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/admin/bookings")({
  head: () => ({ meta: [{ title: "All Bookings | BooyahGo Admin" }] }),
  component: BookingsPage,
});

const statuses: BookingStatus[] = ["Confirmed", "Pending", "On hold", "Completed", "Cancelled", "Failed"];

function BookingsPage() {
  const toast = useToast();
  const navigate = useNavigate();
  const [rows, setRows] = useState<Booking[]>(seed);
  const [q, setQ] = useState("");
  const [product, setProduct] = useState<"all" | "Hotel" | "Activity">("all");
  const [status, setStatus] = useState<"all" | BookingStatus>("all");
  const [channel, setChannel] = useState<string>("all");
  const [sel, setSel] = useState<Booking | null>(null);
  const [cancel, setCancel] = useState<Booking | null>(null);
  const [note, setNote] = useState("");
  const [notes, setNotes] = useState<Record<string, string[]>>({});

  const list = rows.filter(
    (b) =>
      (product === "all" || b.product === product) &&
      (status === "all" || b.status === status) &&
      (channel === "all" || b.channel === channel) &&
      (b.ref + b.customer + b.item + b.supplierRef).toLowerCase().includes(q.toLowerCase()),
  );
  const setBookingStatus = (ref: string, s: BookingStatus) => {
    setRows((rs) => rs.map((b) => (b.ref === ref ? { ...b, status: s, payment: s === "Cancelled" ? "Refunded" : b.payment } : b)));
    setSel((b) => (b && b.ref === ref ? { ...b, status: s } : b));
  };
  const count = (s: BookingStatus) => rows.filter((b) => b.status === s).length;

  return (
    <div className="space-y-3">
      <PageIntro
        title="All bookings"
        subtitle="Every hotel and activity booking across web, app and call centre."
        actions={<ExportBtn onClick={() => downloadCsv("BooyahGo_bookings.csv", ["Ref", "Product", "Item", "City", "Customer", "Supplier", "Booked", "Travel", "Guests", "Total", "Status", "Payment", "Channel"], list.map((b) => [b.ref, b.product, b.item, b.city, b.customer, b.supplier, b.bookedOn, b.travelDate, b.guests, b.total, b.status, b.payment, b.channel]))} />}
      />
      <KpiGrid
        cols={4}
        items={[
          { label: "Confirmed", value: String(count("Confirmed") + count("Completed")), icon: <CheckCircle2 />, note: "Incl. completed stays" },
          { label: "Awaiting supplier", value: String(count("Pending")), icon: <Clock />, note: "On-request bookings" },
          { label: "On hold / failed", value: String(count("On hold") + count("Failed")), bad: true, trend: "3", icon: <XCircle />, note: "Need manual action" },
          { label: "Booking value", value: usd(rows.reduce((s, b) => s + b.total, 0)), icon: <CircleDollarSign />, note: "This list" },
        ]}
      />

      <div className="flex flex-wrap gap-1.5 fade-up">
        {(["all", ...statuses] as const).map((s) => (
          <button
            key={s}
            onClick={() => setStatus(s)}
            className={cn("flex h-8 items-center gap-1.5 rounded-full border px-3 text-[12.5px] font-semibold transition-colors", status === s ? "border-brand bg-brand text-white" : "border-border bg-card text-secondary-foreground hover:border-brand-200 hover:text-ink")}
          >
            {s === "all" ? "All" : s}
            <span className={cn("rounded-full px-1.5 text-[10.5px]", status === s ? "bg-white/20" : "bg-muted")}>{s === "all" ? rows.length : count(s)}</span>
          </button>
        ))}
      </div>

      <Panel flush style={enter(4)}>
        <Toolbar className="pt-4">
          <SearchBox value={q} onChange={setQ} placeholder="Search ref, customer, hotel, activity or supplier ref…" className="flex-1" />
          <MiniSelect label="Product" value={product} onChange={setProduct} options={[{ value: "all", label: "All products" }, { value: "Hotel", label: "Hotels" }, { value: "Activity", label: "Activities" }]} />
          <MiniSelect label="Channel" value={channel} onChange={setChannel} options={[{ value: "all", label: "All channels" }, ...channels.map((c) => ({ value: c, label: c }))]} />
        </Toolbar>
        <DataTable
          rows={list}
          rowKey={(b) => b.ref}
          onRowClick={setSel}
          pageSize={10}
          minWidth={1080}
          columns={[
            { key: "ref", header: "Reference", render: (b) => <span><span className="block font-mono text-[12px] font-semibold text-brand">{b.ref}</span><span className="text-[11px] text-muted-foreground">{b.bookedOn}</span></span>, sort: (b) => b.bookedOn },
            { key: "item", header: "Product", render: (b) => <span className="flex items-center gap-2.5"><span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-brand-50 text-brand">{b.product === "Hotel" ? <Building2 className="size-4" /> : <Sparkles className="size-4" />}</span><span className="min-w-0"><b className="block max-w-[220px] truncate">{b.item}</b><span className="text-[11px] text-muted-foreground">{b.city} · {b.product === "Hotel" ? `${b.nights} night${b.nights > 1 ? "s" : ""}` : "Activity"} · {b.guests} guest{b.guests > 1 ? "s" : ""}</span></span></span> },
            { key: "c", header: "Customer", render: (b) => <span><b className="block">{b.customer}</b><span className="text-[11px] text-muted-foreground">{b.customerId}</span></span>, sort: (b) => b.customer },
            { key: "t", header: "Travel date", render: (b) => b.travelDate, sort: (b) => b.travelDate },
            { key: "s", header: "Supplier", render: (b) => <span className="text-[12px]"><span className="block">{b.supplier}</span><span className="font-mono text-muted-foreground">{b.supplierRef}</span></span> },
            { key: "tot", header: "Total", render: (b) => <b>{usd(b.total)}</b>, sort: (b) => b.total },
            { key: "pay", header: "Payment", render: (b) => <Pill tone={b.payment === "Paid" ? "success" : b.payment === "Refunded" ? "neutral" : "warning"} dot={false}>{b.payment}</Pill> },
            { key: "st", header: "Status", render: (b) => <Status value={b.status} /> },
          ]}
        />
      </Panel>

      <Drawer
        open={!!sel}
        onClose={() => setSel(null)}
        title={sel?.ref ?? ""}
        sub={sel ? `${sel.item} · ${sel.city}` : ""}
        footer={
          sel ? (
            <>
              {sel.status !== "Cancelled" && sel.status !== "Completed" ? <Btn variant="danger" icon={<XCircle />} onClick={() => setCancel(sel)}>Cancel</Btn> : null}
              <Btn icon={<PenLine />} onClick={() => navigate({ to: "/admin/amendments" as any })}>Amend</Btn>
              <Btn variant="primary" icon={<Mail />} onClick={() => toast(`Voucher re-sent to ${sel.customer}.`)}>Resend voucher</Btn>
            </>
          ) : null
        }
      >
        {sel ? (
          <div className="space-y-5">
            <div className="flex flex-wrap items-center gap-2">
              <Status value={sel.status} />
              <Pill tone="neutral" dot={false}>{sel.channel}</Pill>
              <Pill tone={sel.payment === "Paid" ? "success" : sel.payment === "Refunded" ? "neutral" : "warning"} dot={false}>{sel.payment}</Pill>
            </div>
            {sel.status === "On hold" || sel.status === "Failed" || sel.status === "Pending" ? (
              <div className="rounded-xl border border-warning/30 bg-warning-bg p-3 text-[12.5px]">
                <p className="font-semibold text-warning">{sel.status === "Failed" ? "Supplier rejected this booking" : sel.status === "Pending" ? "Waiting for supplier confirmation" : "Booking held for manual review"}</p>
                <div className="mt-2 flex flex-wrap gap-2">
                  <Btn icon={<RotateCw />} onClick={() => { setBookingStatus(sel.ref, "Confirmed"); toast(`${sel.ref} re-sent to supplier and confirmed.`); }}>{sel.status === "Failed" ? "Retry with supplier" : "Confirm manually"}</Btn>
                  {sel.status === "Failed" ? <Btn onClick={() => toast("Searching alternative suppliers for the same product…")}>Rebook elsewhere</Btn> : null}
                </div>
              </div>
            ) : null}
            <section>
              <p className="eyebrow mb-1 text-muted-foreground">Booking</p>
              <KV k="Product" v={`${sel.product} — ${sel.item}`} />
              <KV k="Travel date" v={sel.travelDate} />
              <KV k={sel.product === "Hotel" ? "Nights / guests" : "Guests"} v={sel.product === "Hotel" ? `${sel.nights} / ${sel.guests}` : sel.guests} />
              <KV k="Customer" v={`${sel.customer} (${sel.customerId})`} />
              <KV k="Supplier" v={`${sel.supplier} · ${sel.supplierRef}`} />
            </section>
            <section>
              <p className="eyebrow mb-1 text-muted-foreground">Price breakdown</p>
              <KV k="Supplier net" v={usd(sel.net)} />
              <KV k="Markup" v={<span className="text-success-text">+{usd(sel.markup)}</span>} />
              <KV k="Discount" v={sel.discount ? <span className="text-destructive">−{usd(sel.discount)}</span> : "—"} />
              <KV k="Customer paid" v={<span className="text-[15px]">{usd(sel.total)}</span>} />
              <KV k="BooyahGo margin" v={usd(sel.markup - sel.discount)} />
            </section>
            <section>
              <p className="eyebrow mb-2 text-muted-foreground">Timeline</p>
              <ol className="relative space-y-3 border-l border-border pl-4">
                {[
                  [sel.bookedOn + " 10:42", "Booking created on " + sel.channel],
                  [sel.bookedOn + " 10:43", "Payment " + (sel.payment === "Pending" ? "pending" : "captured")],
                  [sel.bookedOn + " 10:43", `Sent to ${sel.supplier}`],
                  [sel.bookedOn + " 10:44", sel.status === "Failed" ? "Supplier rejected (SOLD_OUT)" : sel.status === "Pending" ? "Awaiting supplier" : "Supplier confirmed · voucher emailed"],
                  ...(notes[sel.ref] ?? []).map((n) => ["Just now", `Note: ${n}`] as [string, string]),
                ].map(([t, e], i) => (
                  <li key={i} className="relative">
                    <span className="absolute top-1.5 -left-[21px] size-2.5 rounded-full border-2 border-card bg-lime-400" />
                    <p className="text-[12.5px] font-semibold">{e}</p>
                    <p className="text-[11px] text-muted-foreground">{t}</p>
                  </li>
                ))}
              </ol>
            </section>
            <section>
              <p className="eyebrow mb-2 text-muted-foreground">Internal note</p>
              <Area2 value={note} onChange={(e) => setNote(e.target.value)} placeholder="Visible to admins only" />
              <Btn className="mt-2" icon={<MessageSquarePlus />} disabled={!note.trim()} onClick={() => { setNotes((n) => ({ ...n, [sel.ref]: [...(n[sel.ref] ?? []), note.trim()] })); setNote(""); toast("Note added."); }}>Add note</Btn>
            </section>
          </div>
        ) : null}
      </Drawer>

      <Confirm
        open={!!cancel}
        onClose={() => setCancel(null)}
        danger
        title={`Cancel ${cancel?.ref}?`}
        confirmLabel="Cancel booking"
        body={<>The cancellation is sent to <b className="text-ink">{cancel?.supplier}</b> and the refund follows the product's cancellation policy. You can track it under Cancellations.</>}
        onConfirm={() => { if (cancel) { setBookingStatus(cancel.ref, "Cancelled"); toast(`${cancel.ref} cancelled — refund queued.`); } }}
      />
    </div>
  );
}

