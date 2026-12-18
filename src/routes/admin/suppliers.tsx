import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { Building2, CreditCard, FileSignature, Mail, Network, Plus, ShieldCheck, Star, Truck, Wallet } from "lucide-react";
import { useToast } from "@/components/admin/AdminShell";
import {
  Btn,
  DataTable,
  Drawer,
  FieldRow,
  In,
  KV,
  KpiGrid,
  Meter,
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
  usdK,
} from "@/components/admin/kit";
import { apiConnections, suppliers as seed, type Supplier } from "@/data/admin";

export const Route = createFileRoute("/admin/suppliers")({
  head: () => ({ meta: [{ title: "Suppliers | BooyahGo Admin" }] }),
  component: SuppliersPage,
});

function SuppliersPage() {
  const toast = useToast();
  const [rows, setRows] = useState<Supplier[]>(seed);
  const [q, setQ] = useState("");
  const [type, setType] = useState<"all" | Supplier["type"]>("all");
  const [status, setStatus] = useState<"all" | Supplier["status"]>("all");
  const [sel, setSel] = useState<Supplier | null>(null);
  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState({ name: "", type: "Hotel" as Supplier["type"], model: "API" as Supplier["model"], region: "", contact: "", email: "", currency: "USD", credit: 50000, commission: 12 });

  const list = rows.filter((r) => (type === "all" || r.type === type) && (status === "all" || r.status === status) && (r.name + r.region + r.contact).toLowerCase().includes(q.toLowerCase()));
  const setSupplierStatus = (id: string, s: Supplier["status"]) => {
    setRows((rs) => rs.map((r) => (r.id === id ? { ...r, status: s } : r)));
    setSel((x) => (x && x.id === id ? { ...x, status: s } : x));
  };

  return (
    <div className="space-y-3">
      <PageIntro
        title="Suppliers"
        subtitle="Hotel and activity partners, contracts, credit limits and fulfilment performance."
        actions={<Btn variant="primary" icon={<Plus />} onClick={() => setOpen(true)}>Onboard supplier</Btn>}
      />
      <KpiGrid
        cols={4}
        items={[
          { label: "Active suppliers", value: `${rows.filter((r) => r.status === "Active").length}/${rows.length}`, icon: <Truck />, note: "Hotels, activities and DMCs" },
          { label: "Supplier revenue", value: usdK(rows.reduce((s, r) => s + r.revenue, 0)), trend: "10.6%", icon: <Wallet />, spark: [30, 32, 31, 36, 38, 41, 40, 44] },
          { label: "Credit utilisation", value: `${Math.round((rows.reduce((s, r) => s + r.used, 0) / rows.reduce((s, r) => s + r.credit, 0)) * 100)}%`, icon: <CreditCard />, note: "Across all credit lines" },
          { label: "Avg. fulfilment", value: `${(rows.reduce((s, r) => s + r.fulfilment, 0) / rows.length).toFixed(1)}%`, trend: "0.4 pts", icon: <ShieldCheck />, note: "Confirmed without issue" },
        ]}
      />

      <Panel title="Supplier directory" icon={<Truck />} flush style={enter(4)}>
        <Toolbar>
          <SearchBox value={q} onChange={setQ} placeholder="Search supplier, region or contact…" className="flex-1" />
          <MiniSelect label="Type" value={type} onChange={setType} options={[{ value: "all", label: "All types" }, { value: "Hotel", label: "Hotel" }, { value: "Activity", label: "Activity" }, { value: "Both", label: "Hotel + Activity" }]} />
          <MiniSelect label="Status" value={status} onChange={setStatus} options={[{ value: "all", label: "Any status" }, { value: "Active", label: "Active" }, { value: "Inactive", label: "Inactive" }, { value: "Suspended", label: "Suspended" }]} />
        </Toolbar>
        <DataTable
          rows={list}
          rowKey={(r) => r.id}
          onRowClick={setSel}
          minWidth={980}
          columns={[
            { key: "n", header: "Supplier", render: (r) => <span className="flex items-center gap-2.5"><span className="flex size-9 items-center justify-center rounded-xl bg-brand-50 text-brand">{r.type === "Activity" ? <Star className="size-4" /> : <Building2 className="size-4" />}</span><span><b className="block">{r.name}</b><span className="text-[11px] text-muted-foreground">{r.id} · {r.region}</span></span></span>, sort: (r) => r.name },
            { key: "t", header: "Type", render: (r) => <span className="text-[12px]"><b className="block">{r.type}</b><span className="text-muted-foreground">{r.model}</span></span> },
            { key: "b", header: "Bookings", render: (r) => r.bookings.toLocaleString(), sort: (r) => r.bookings },
            { key: "rev", header: "Revenue", render: (r) => <b>{usdK(r.revenue)}</b>, sort: (r) => r.revenue },
            { key: "c", header: "Credit used", render: (r) => { const p = (r.used / r.credit) * 100; return <span className="block w-28"><span className="text-[12px] font-semibold">{Math.round(p)}%</span><Meter value={p} tone={p > 90 ? "danger" : p > 70 ? "warning" : "brand"} className="mt-1" /></span>; }, sort: (r) => r.used / r.credit },
            { key: "f", header: "Fulfilment", render: (r) => <Pill tone={r.fulfilment >= 99 ? "success" : r.fulfilment >= 97 ? "info" : "warning"} dot={false}>{r.fulfilment}%</Pill>, sort: (r) => r.fulfilment },
            { key: "s", header: "Status", render: (r) => <Status value={r.status} /> },
            { key: "a", header: "Enabled", render: (r) => <span onClick={(e) => e.stopPropagation()}><Toggle size="sm" label={`Enable ${r.name}`} checked={r.status === "Active"} onChange={(v) => { setSupplierStatus(r.id, v ? "Active" : "Inactive"); toast(`${r.name} ${v ? "enabled — products are bookable" : "disabled — products hidden from sale"}.`); }} /></span> },
          ]}
        />
      </Panel>

      <Drawer
        open={!!sel}
        onClose={() => setSel(null)}
        title={sel?.name ?? ""}
        sub={sel ? `${sel.id} · ${sel.type} supplier · ${sel.model}` : ""}
        footer={
          sel ? (
            <>
              {sel.status !== "Suspended" ? (
                <Btn variant="danger" onClick={() => { setSupplierStatus(sel.id, "Suspended"); toast(`${sel.name} suspended.`); }}>Suspend</Btn>
              ) : (
                <Btn onClick={() => { setSupplierStatus(sel.id, "Active"); toast(`${sel.name} reinstated.`); }}>Reinstate</Btn>
              )}
              <Btn variant="primary" icon={<Mail />} onClick={() => toast(`Statement emailed to ${sel.email}.`)}>Send statement</Btn>
            </>
          ) : null
        }
      >
        {sel ? (
          <div className="space-y-5">
            <div className="grid grid-cols-3 gap-2">
              {[
                ["Bookings", sel.bookings.toLocaleString()],
                ["Revenue", usdK(sel.revenue)],
                ["Rating", `${sel.rating} ★`],
              ].map(([k, v]) => (
                <div key={k} className="rounded-xl bg-surface p-3"><p className="text-[11px] text-muted-foreground">{k}</p><p className="text-[17px] font-extrabold">{v}</p></div>
              ))}
            </div>
            <section>
              <p className="eyebrow mb-1 text-muted-foreground">Contract</p>
              <KV k="Status" v={<Status value={sel.status} />} />
              <KV k="Commercial model" v={sel.model} />
              <KV k="Commission" v={`${sel.commission}%`} />
              <KV k="Settlement currency" v={sel.currency} />
              <KV k="Contract ends" v={<span className="inline-flex items-center gap-1.5"><FileSignature className="size-3.5" />{sel.contractEnds}</span>} />
            </section>
            <section>
              <p className="eyebrow mb-1 text-muted-foreground">Credit line</p>
              <KV k="Limit" v={usd(sel.credit)} />
              <KV k="Used" v={usd(sel.used)} />
              <KV k="Available" v={usd(sel.credit - sel.used)} />
              <Meter value={(sel.used / sel.credit) * 100} tone={sel.used / sel.credit > 0.9 ? "danger" : "brand"} className="mt-2" />
            </section>
            <section>
              <p className="eyebrow mb-1 text-muted-foreground">Contact</p>
              <KV k="Account manager" v={sel.contact} />
              <KV k="Email" v={sel.email} />
              <KV k="Region" v={sel.region} />
            </section>
            <section>
              <p className="eyebrow mb-2 text-muted-foreground">API connections</p>
              <ul className="space-y-2">
                {apiConnections.filter((a) => a.provider === sel.name).map((a) => (
                  <li key={a.id} className="flex items-center justify-between rounded-xl border border-border px-3 py-2.5 text-[12.5px]">
                    <span className="flex items-center gap-2"><Network className="size-4 text-brand" /><b>{a.name}</b></span>
                    <Status value={a.active ? a.health : "Inactive"} />
                  </li>
                ))}
                {apiConnections.every((a) => a.provider !== sel.name) ? <li className="text-[12.5px] text-muted-foreground">No API — managed via extranet or direct contract.</li> : null}
              </ul>
              <Link to={"/admin/api-hub" as any} className="mt-2 inline-block text-[12.5px] font-semibold text-brand hover:underline">Open API Hub →</Link>
            </section>
          </div>
        ) : null}
      </Drawer>

      <Modal
        open={open}
        onClose={() => setOpen(false)}
        title="Onboard supplier"
        sub="The supplier starts inactive until contract and API checks pass."
        width={640}
        footer={
          <>
            <Btn onClick={() => setOpen(false)}>Cancel</Btn>
            <Btn
              variant="primary"
              disabled={!draft.name || !draft.email}
              onClick={() => {
                setRows((rs) => [...rs, { ...draft, id: `SUP-${110 + rs.length}`, used: 0, bookings: 0, revenue: 0, rating: 0, fulfilment: 100, status: "Inactive", contractEnds: "2027-12-31" }]);
                toast(`${draft.name} onboarded as inactive.`);
                setOpen(false);
              }}
            >
              Create supplier
            </Btn>
          </>
        }
      >
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <FieldRow label="Supplier name" className="sm:col-span-2"><In value={draft.name} onChange={(e) => setDraft({ ...draft, name: e.target.value })} /></FieldRow>
          <FieldRow label="Type"><Sel value={draft.type} onChange={(e) => setDraft({ ...draft, type: e.target.value as Supplier["type"] })}><option>Hotel</option><option>Activity</option><option value="Both">Hotel + Activity</option></Sel></FieldRow>
          <FieldRow label="Connection model"><Sel value={draft.model} onChange={(e) => setDraft({ ...draft, model: e.target.value as Supplier["model"] })}><option>API</option><option>Extranet</option><option>Direct contract</option></Sel></FieldRow>
          <FieldRow label="Region"><In value={draft.region} onChange={(e) => setDraft({ ...draft, region: e.target.value })} placeholder="e.g. GCC" /></FieldRow>
          <FieldRow label="Currency"><Sel value={draft.currency} onChange={(e) => setDraft({ ...draft, currency: e.target.value })}><option>USD</option><option>AED</option><option>EUR</option><option>SGD</option></Sel></FieldRow>
          <FieldRow label="Account manager"><In value={draft.contact} onChange={(e) => setDraft({ ...draft, contact: e.target.value })} /></FieldRow>
          <FieldRow label="Email"><In type="email" value={draft.email} onChange={(e) => setDraft({ ...draft, email: e.target.value })} /></FieldRow>
          <FieldRow label="Credit limit (USD)"><In type="number" value={draft.credit} onChange={(e) => setDraft({ ...draft, credit: Number(e.target.value) })} /></FieldRow>
          <FieldRow label="Commission (%)"><In type="number" value={draft.commission} onChange={(e) => setDraft({ ...draft, commission: Number(e.target.value) })} /></FieldRow>
        </div>
      </Modal>
    </div>
  );
}
