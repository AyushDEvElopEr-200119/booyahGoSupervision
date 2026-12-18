import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { Calculator, Copy, Layers, Pencil, Percent, Plus, Trash2, TrendingUp } from "lucide-react";
import { useToast } from "@/components/admin/AdminShell";
import {
  Btn,
  Confirm,
  DataTable,
  FieldRow,
  IconBtn,
  In,
  KpiGrid,
  MiniSelect,
  Modal,
  PageIntro,
  Panel,
  Pill,
  SearchBox,
  Sel,
  Toggle,
  Toolbar,
  enter,
  usd,
} from "@/components/admin/kit";
import { channels, destinations, markups as seedMarkups, suppliers, type Channel, type Markup, type Product } from "@/data/admin";

export const Route = createFileRoute("/admin/markups")({
  head: () => ({ meta: [{ title: "Markups | BooyahGo Admin" }] }),
  component: MarkupsPage,
});

const blank: Omit<Markup, "id"> = {
  name: "",
  product: "Hotel",
  scope: "All destinations",
  supplier: "All",
  channel: "All",
  type: "Percentage",
  value: 10,
  priority: 20,
  validFrom: "2026-12-19",
  validTo: "2027-12-31",
  active: true,
};

function MarkupsPage() {
  const toast = useToast();
  const [rows, setRows] = useState<Markup[]>(seedMarkups);
  const [q, setQ] = useState("");
  const [product, setProduct] = useState<"all" | Product>("all");
  const [status, setStatus] = useState<"all" | "active" | "inactive">("all");
  const [edit, setEdit] = useState<Markup | null>(null);
  const [draft, setDraft] = useState<Omit<Markup, "id">>(blank);
  const [open, setOpen] = useState(false);
  const [del, setDel] = useState<Markup | null>(null);

  const list = rows.filter(
    (r) =>
      (product === "all" || r.product === product || r.product === "All") &&
      (status === "all" || (status === "active") === r.active) &&
      (r.name.toLowerCase().includes(q.toLowerCase()) || r.scope.toLowerCase().includes(q.toLowerCase())),
  );

  const openNew = () => {
    setEdit(null);
    setDraft(blank);
    setOpen(true);
  };
  const openEdit = (m: Markup) => {
    setEdit(m);
    const { id: _id, ...rest } = m;
    setDraft(rest);
    setOpen(true);
  };
  const save = () => {
    if (edit) {
      setRows((rs) => rs.map((r) => (r.id === edit.id ? { ...draft, id: edit.id } : r)));
      toast(`Markup "${draft.name}" updated.`);
    } else {
      setRows((rs) => [...rs, { ...draft, id: `MK-${String(rs.length + 1).padStart(2, "0")}` }]);
      toast(`Markup "${draft.name}" created.`);
    }
    setOpen(false);
  };

  const active = rows.filter((r) => r.active);
  const avgPct = active.filter((r) => r.type === "Percentage").reduce((s, r, _, a) => s + r.value / a.length, 0);

  return (
    <div className="space-y-3">
      <PageIntro
        title="Markups"
        subtitle="Control selling prices with layered markup rules by product, destination, supplier and channel."
        actions={<Btn variant="primary" icon={<Plus />} onClick={openNew}>New markup rule</Btn>}
      />
      <KpiGrid
        cols={4}
        items={[
          { label: "Active rules", value: `${active.length}/${rows.length}`, icon: <Layers />, note: "Highest priority wins" },
          { label: "Avg. % markup", value: `${avgPct.toFixed(1)}%`, icon: <Percent />, note: "Across active % rules" },
          { label: "Markup revenue (MTD)", value: usd(182_300), trend: "9.1%", icon: <TrendingUp />, spark: [12, 13, 15, 14, 17, 18, 19, 21] },
          { label: "Effective margin", value: "14.2%", trend: "0.6 pts", icon: <Calculator />, note: "After discounts" },
        ]}
      />

      <div className="grid grid-cols-1 gap-3 xl:grid-cols-12">
        <Panel title="Markup rules" icon={<Percent />} className="xl:col-span-8" flush style={enter(4)}>
          <Toolbar>
            <SearchBox value={q} onChange={setQ} placeholder="Search rules or destinations…" className="flex-1" />
            <MiniSelect label="Product" value={product} onChange={setProduct} options={[{ value: "all", label: "All products" }, { value: "Hotel", label: "Hotels" }, { value: "Activity", label: "Activities" }]} />
            <MiniSelect label="Status" value={status} onChange={setStatus} options={[{ value: "all", label: "Any status" }, { value: "active", label: "Active" }, { value: "inactive", label: "Inactive" }]} />
          </Toolbar>
          <DataTable
            rows={list}
            rowKey={(r) => r.id}
            pageSize={8}
            columns={[
              { key: "name", header: "Rule", render: (r) => <span><b className="block">{r.name}</b><span className="text-[11px] text-muted-foreground">{r.id} · {r.validFrom} → {r.validTo}</span></span>, sort: (r) => r.name },
              { key: "p", header: "Applies to", render: (r) => <span className="text-[12px]"><b className="block">{r.product === "All" ? "All products" : r.product + "s"}</b><span className="text-muted-foreground">{r.scope} · {r.supplier === "All" ? "Any supplier" : r.supplier} · {r.channel === "All" ? "All channels" : r.channel}</span></span> },
              { key: "v", header: "Markup", render: (r) => <Pill tone="brand" dot={false}>{r.type === "Percentage" ? `+${r.value}%` : `+${usd(r.value)}`}</Pill>, sort: (r) => r.value },
              { key: "pr", header: "Priority", render: (r) => <span className="font-semibold">{r.priority}</span>, sort: (r) => r.priority },
              { key: "a", header: "Active", render: (r) => <Toggle size="sm" label={`Toggle ${r.name}`} checked={r.active} onChange={(v) => { setRows((rs) => rs.map((x) => (x.id === r.id ? { ...x, active: v } : x))); toast(`${r.name} ${v ? "activated" : "deactivated"}.`); }} /> },
              {
                key: "x",
                header: "",
                render: (r) => (
                  <span className="flex justify-end gap-0.5">
                    <IconBtn label="Edit rule" onClick={() => openEdit(r)}><Pencil /></IconBtn>
                    <IconBtn label="Duplicate rule" onClick={() => { setRows((rs) => [...rs, { ...r, id: `MK-${rs.length + 1}`, name: `${r.name} (copy)`, active: false }]); toast("Rule duplicated as inactive."); }}><Copy /></IconBtn>
                    <IconBtn label="Delete rule" tone="danger" onClick={() => setDel(r)}><Trash2 /></IconBtn>
                  </span>
                ),
              },
            ]}
          />
        </Panel>
        <Simulator rules={rows} />
      </div>

      <Modal
        open={open}
        onClose={() => setOpen(false)}
        title={edit ? "Edit markup rule" : "New markup rule"}
        sub="When several rules match a booking, the one with the highest priority is applied."
        width={640}
        footer={
          <>
            <Btn onClick={() => setOpen(false)}>Cancel</Btn>
            <Btn variant="primary" disabled={!draft.name} onClick={save}>{edit ? "Save changes" : "Create rule"}</Btn>
          </>
        }
      >
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <FieldRow label="Rule name" className="sm:col-span-2"><In value={draft.name} onChange={(e) => setDraft({ ...draft, name: e.target.value })} placeholder="e.g. Bali summer uplift" /></FieldRow>
          <FieldRow label="Product"><Sel value={draft.product} onChange={(e) => setDraft({ ...draft, product: e.target.value as Markup["product"] })}><option value="All">All products</option><option>Hotel</option><option>Activity</option></Sel></FieldRow>
          <FieldRow label="Destination"><Sel value={draft.scope} onChange={(e) => setDraft({ ...draft, scope: e.target.value })}><option>All destinations</option>{destinations.map((d) => <option key={d}>{d}</option>)}</Sel></FieldRow>
          <FieldRow label="Supplier"><Sel value={draft.supplier} onChange={(e) => setDraft({ ...draft, supplier: e.target.value })}><option value="All">Any supplier</option>{suppliers.map((s) => <option key={s.id}>{s.name}</option>)}</Sel></FieldRow>
          <FieldRow label="Channel"><Sel value={draft.channel} onChange={(e) => setDraft({ ...draft, channel: e.target.value as Markup["channel"] })}><option value="All">All channels</option>{channels.map((c) => <option key={c}>{c}</option>)}</Sel></FieldRow>
          <FieldRow label="Markup type"><Sel value={draft.type} onChange={(e) => setDraft({ ...draft, type: e.target.value as Markup["type"] })}><option>Percentage</option><option>Fixed</option></Sel></FieldRow>
          <FieldRow label={draft.type === "Percentage" ? "Value (%)" : "Value (USD)"}><In type="number" min={0} value={draft.value} onChange={(e) => setDraft({ ...draft, value: Number(e.target.value) })} /></FieldRow>
          <FieldRow label="Priority" hint="1–100, higher wins"><In type="number" min={1} max={100} value={draft.priority} onChange={(e) => setDraft({ ...draft, priority: Number(e.target.value) })} /></FieldRow>
          <FieldRow label="Status"><span className="flex h-10 items-center gap-3"><Toggle label="Rule active" checked={draft.active} onChange={(v) => setDraft({ ...draft, active: v })} /><span className="text-[13px] font-semibold">{draft.active ? "Active" : "Inactive"}</span></span></FieldRow>
          <FieldRow label="Valid from"><In type="date" value={draft.validFrom} onChange={(e) => setDraft({ ...draft, validFrom: e.target.value })} /></FieldRow>
          <FieldRow label="Valid to"><In type="date" value={draft.validTo} onChange={(e) => setDraft({ ...draft, validTo: e.target.value })} /></FieldRow>
        </div>
      </Modal>

      <Confirm
        open={!!del}
        onClose={() => setDel(null)}
        danger
        title="Delete markup rule?"
        confirmLabel="Delete rule"
        body={<>The rule <b className="text-ink">{del?.name}</b> will stop applying to new bookings immediately. Existing bookings keep their price.</>}
        onConfirm={() => { if (del) { setRows((rs) => rs.filter((r) => r.id !== del.id)); toast("Markup rule deleted."); } }}
      />
    </div>
  );
}

/* ------------------------------------------------------------------ simulator */

function Simulator({ rules }: { rules: Markup[] }) {
  const [net, setNet] = useState(250);
  const [product, setProduct] = useState<Product>("Hotel");
  const [city, setCity] = useState<string>("Dubai");
  const [channel, setChannel] = useState<Channel>("Web");
  const [supplier, setSupplier] = useState("StayLink XML");

  const matches = useMemo(
    () =>
      rules
        .filter(
          (r) =>
            r.active &&
            (r.product === "All" || r.product === product) &&
            (r.scope === "All destinations" || r.scope === city) &&
            (r.channel === "All" || r.channel === channel) &&
            (r.supplier === "All" || r.supplier === supplier),
        )
        .sort((a, b) => b.priority - a.priority),
    [rules, product, city, channel, supplier],
  );
  const winner = matches[0];
  const mk = winner ? (winner.type === "Percentage" ? (net * winner.value) / 100 : winner.value) : 0;
  const tax = (net + mk) * 0.05;
  const sell = net + mk + tax;

  return (
    <Panel title="Price simulator" icon={<Calculator />} className="xl:col-span-4" style={enter(5)}>
      <div className="grid grid-cols-2 gap-3">
        <FieldRow label="Net rate (USD)" className="col-span-2"><In type="number" min={0} value={net} onChange={(e) => setNet(Number(e.target.value))} /></FieldRow>
        <FieldRow label="Product"><Sel value={product} onChange={(e) => setProduct(e.target.value as Product)}><option>Hotel</option><option>Activity</option></Sel></FieldRow>
        <FieldRow label="Destination"><Sel value={city} onChange={(e) => setCity(e.target.value)}>{destinations.map((d) => <option key={d}>{d}</option>)}</Sel></FieldRow>
        <FieldRow label="Channel"><Sel value={channel} onChange={(e) => setChannel(e.target.value as Channel)}>{channels.map((c) => <option key={c}>{c}</option>)}</Sel></FieldRow>
        <FieldRow label="Supplier"><Sel value={supplier} onChange={(e) => setSupplier(e.target.value)}>{suppliers.map((s) => <option key={s.id}>{s.name}</option>)}</Sel></FieldRow>
      </div>
      <div className="mt-4 rounded-xl bg-brand p-4 text-white">
        <p className="text-[12px] text-white/60">Customer selling price</p>
        <p className="mt-0.5 text-[28px] font-extrabold tracking-tight">{usd(sell)}</p>
        <div className="mt-3 space-y-1.5 text-[12.5px]">
          <div className="flex justify-between"><span className="text-white/70">Net rate</span><span>{usd(net)}</span></div>
          <div className="flex justify-between"><span className="text-white/70">Markup {winner ? `(${winner.type === "Percentage" ? `${winner.value}%` : "fixed"})` : ""}</span><span className="text-lime-300">+{usd(mk)}</span></div>
          <div className="flex justify-between"><span className="text-white/70">VAT 5%</span><span>+{usd(tax)}</span></div>
        </div>
      </div>
      <p className="mt-4 mb-2 text-[12px] font-semibold text-muted-foreground">Matching rules ({matches.length})</p>
      <ul className="space-y-1.5">
        {matches.length === 0 ? <li className="text-[12.5px] text-muted-foreground">No rule matches — net rate will be sold as-is.</li> : null}
        {matches.map((m, i) => (
          <li key={m.id} className={`flex items-center justify-between rounded-lg border px-3 py-2 text-[12.5px] ${i === 0 ? "border-brand bg-brand-50" : "border-border opacity-70"}`}>
            <span className="truncate font-semibold">{m.name}</span>
            <span className="shrink-0 text-[11.5px] text-secondary-foreground">P{m.priority} · {i === 0 ? "applied" : "overridden"}</span>
          </li>
        ))}
      </ul>
    </Panel>
  );
}
