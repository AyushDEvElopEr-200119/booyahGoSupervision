import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { BadgePercent, Copy, Pencil, Plus, Shuffle, Tag, Ticket, Trash2, TrendingUp, Wallet } from "lucide-react";
import { useToast } from "@/components/admin/AdminShell";
import {
  Btn,
  Confirm,
  DataTable,
  ExportBtn,
  FieldRow,
  IconBtn,
  In,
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
  downloadCsv,
  enter,
  usd,
  usdK,
} from "@/components/admin/kit";
import { discounts as seed, type Discount } from "@/data/admin";

export const Route = createFileRoute("/admin/discounts")({
  head: () => ({ meta: [{ title: "Discounts & Coupons | BooyahGo Admin" }] }),
  component: DiscountsPage,
});

const blank: Omit<Discount, "id" | "used" | "revenue"> = {
  code: "",
  title: "",
  product: "All",
  type: "Percentage",
  value: 10,
  minSpend: 0,
  maxDiscount: 50,
  limit: 1000,
  validFrom: "2026-12-19",
  validTo: "2027-03-31",
  audience: "Everyone",
  status: "Active",
};

function DiscountsPage() {
  const toast = useToast();
  const [rows, setRows] = useState<Discount[]>(seed);
  const [q, setQ] = useState("");
  const [status, setStatus] = useState<"all" | Discount["status"]>("all");
  const [open, setOpen] = useState(false);
  const [edit, setEdit] = useState<Discount | null>(null);
  const [draft, setDraft] = useState(blank);
  const [del, setDel] = useState<Discount | null>(null);

  const list = rows.filter((r) => (status === "all" || r.status === status) && (r.code + r.title).toLowerCase().includes(q.toLowerCase()));
  const activeCount = rows.filter((r) => r.status === "Active").length;
  const redemptions = rows.reduce((s, r) => s + r.used, 0);
  const driven = rows.reduce((s, r) => s + r.revenue, 0);
  const cost = rows.reduce((s, r) => s + r.used * (r.type === "Fixed" ? r.value : Math.min(r.maxDiscount, r.value * 3)), 0);

  const genCode = () => setDraft((d) => ({ ...d, code: `GO${Math.random().toString(36).slice(2, 8).toUpperCase()}` }));
  const save = () => {
    if (edit) {
      setRows((rs) => rs.map((r) => (r.id === edit.id ? { ...r, ...draft } : r)));
      toast(`Coupon ${draft.code} updated.`);
    } else {
      setRows((rs) => [{ ...draft, id: `DC-${rs.length + 1}`, used: 0, revenue: 0 }, ...rs]);
      toast(`Coupon ${draft.code} created.`);
    }
    setOpen(false);
  };

  return (
    <div className="space-y-3">
      <PageIntro
        title="Discounts & Coupons"
        subtitle="Promo codes, automatic deals and audience targeting for hotels and activities."
        actions={
          <>
            <ExportBtn onClick={() => downloadCsv("BooyahGo_coupons.csv", ["Code", "Title", "Product", "Type", "Value", "Used", "Limit", "Status", "Revenue"], rows.map((r) => [r.code, r.title, r.product, r.type, r.value, r.used, r.limit, r.status, r.revenue]))} />
            <Btn variant="primary" icon={<Plus />} onClick={() => { setEdit(null); setDraft(blank); setOpen(true); }}>Create coupon</Btn>
          </>
        }
      />
      <KpiGrid
        cols={4}
        items={[
          { label: "Active coupons", value: String(activeCount), icon: <Tag />, note: `${rows.length} total codes` },
          { label: "Redemptions", value: redemptions.toLocaleString(), trend: "14%", icon: <Ticket />, spark: [3, 4, 4, 6, 7, 6, 8, 9], chart: "bar" },
          { label: "Revenue driven", value: usdK(driven), trend: "11%", icon: <TrendingUp />, spark: [10, 12, 11, 14, 15, 17, 16, 19] },
          { label: "Discount cost", value: usdK(cost), icon: <Wallet />, note: `ROI ${(driven / Math.max(cost, 1)).toFixed(1)}×` },
        ]}
      />

      <Panel title="Coupons" icon={<BadgePercent />} flush style={enter(4)}>
        <Toolbar>
          <SearchBox value={q} onChange={setQ} placeholder="Search code or title…" className="flex-1" />
          <MiniSelect label="Status" value={status} onChange={setStatus} options={[{ value: "all", label: "Any status" }, { value: "Active", label: "Active" }, { value: "Scheduled", label: "Scheduled" }, { value: "Expired", label: "Expired" }, { value: "Inactive", label: "Inactive" }]} />
        </Toolbar>
        <DataTable
          rows={list}
          rowKey={(r) => r.id}
          minWidth={960}
          columns={[
            {
              key: "code",
              header: "Code",
              render: (r) => (
                <span className="flex items-center gap-2">
                  <span className="rounded-md border border-dashed border-brand-200 bg-brand-50 px-2 py-1 font-mono text-[12px] font-bold text-brand">{r.code}</span>
                  <IconBtn label="Copy code" onClick={() => { void navigator.clipboard?.writeText(r.code); toast(`${r.code} copied.`); }}><Copy /></IconBtn>
                </span>
              ),
            },
            { key: "t", header: "Offer", render: (r) => <span><b className="block">{r.title}</b><span className="text-[11px] text-muted-foreground">{r.product === "All" ? "All products" : r.product + "s"} · min {usd(r.minSpend)}</span></span> },
            { key: "v", header: "Value", render: (r) => <Pill tone="brand" dot={false}>{r.type === "Percentage" ? `${r.value}% off` : `${usd(r.value)} off`}</Pill>, sort: (r) => r.value },
            { key: "aud", header: "Audience", render: (r) => r.audience },
            {
              key: "u",
              header: "Usage",
              render: (r) => (
                <span className="block w-28">
                  <span className="text-[12px] font-semibold">{r.used.toLocaleString()} / {r.limit ? r.limit.toLocaleString() : "∞"}</span>
                  <Meter value={r.limit ? (r.used / r.limit) * 100 : 30} tone="sky" className="mt-1" />
                </span>
              ),
              sort: (r) => r.used,
            },
            { key: "d", header: "Valid", render: (r) => <span className="text-[12px] text-secondary-foreground">{r.validFrom}<br />→ {r.validTo}</span> },
            { key: "s", header: "Status", render: (r) => <Status value={r.status} /> },
            {
              key: "on",
              header: "On",
              render: (r) => (
                <Toggle
                  size="sm"
                  label={`Toggle ${r.code}`}
                  checked={r.status === "Active" || r.status === "Scheduled"}
                  onChange={(v) => { setRows((rs) => rs.map((x) => (x.id === r.id ? { ...x, status: v ? "Active" : "Inactive" } : x))); toast(`${r.code} ${v ? "enabled" : "disabled"}.`); }}
                />
              ),
            },
            {
              key: "x",
              header: "",
              render: (r) => (
                <span className="flex justify-end">
                  <IconBtn label="Edit coupon" onClick={() => { setEdit(r); const { id: _i, used: _u, revenue: _r, ...rest } = r; setDraft(rest); setOpen(true); }}><Pencil /></IconBtn>
                  <IconBtn label="Delete coupon" tone="danger" onClick={() => setDel(r)}><Trash2 /></IconBtn>
                </span>
              ),
            },
          ]}
        />
      </Panel>

      <Modal
        open={open}
        onClose={() => setOpen(false)}
        title={edit ? `Edit ${edit.code}` : "Create coupon"}
        width={640}
        footer={<><Btn onClick={() => setOpen(false)}>Cancel</Btn><Btn variant="primary" disabled={!draft.code || !draft.title} onClick={save}>{edit ? "Save changes" : "Create coupon"}</Btn></>}
      >
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <FieldRow label="Coupon code">
            <span className="flex gap-2">
              <In value={draft.code} onChange={(e) => setDraft({ ...draft, code: e.target.value.toUpperCase().replace(/\s/g, "") })} placeholder="WINTER15" className="font-mono" />
              <Btn icon={<Shuffle />} onClick={genCode} title="Generate code" />
            </span>
          </FieldRow>
          <FieldRow label="Title"><In value={draft.title} onChange={(e) => setDraft({ ...draft, title: e.target.value })} placeholder="Shown to customers" /></FieldRow>
          <FieldRow label="Product"><Sel value={draft.product} onChange={(e) => setDraft({ ...draft, product: e.target.value as Discount["product"] })}><option value="All">All products</option><option>Hotel</option><option>Activity</option></Sel></FieldRow>
          <FieldRow label="Audience"><Sel value={draft.audience} onChange={(e) => setDraft({ ...draft, audience: e.target.value as Discount["audience"] })}><option>Everyone</option><option>New customers</option><option>Gold+</option><option>App users</option></Sel></FieldRow>
          <FieldRow label="Discount type"><Sel value={draft.type} onChange={(e) => setDraft({ ...draft, type: e.target.value as Discount["type"] })}><option>Percentage</option><option>Fixed</option></Sel></FieldRow>
          <FieldRow label={draft.type === "Percentage" ? "Value (%)" : "Value (USD)"}><In type="number" min={0} value={draft.value} onChange={(e) => setDraft({ ...draft, value: Number(e.target.value) })} /></FieldRow>
          <FieldRow label="Minimum spend (USD)"><In type="number" min={0} value={draft.minSpend} onChange={(e) => setDraft({ ...draft, minSpend: Number(e.target.value) })} /></FieldRow>
          <FieldRow label="Maximum discount (USD)"><In type="number" min={0} value={draft.maxDiscount} onChange={(e) => setDraft({ ...draft, maxDiscount: Number(e.target.value) })} /></FieldRow>
          <FieldRow label="Usage limit" hint="0 = unlimited"><In type="number" min={0} value={draft.limit} onChange={(e) => setDraft({ ...draft, limit: Number(e.target.value) })} /></FieldRow>
          <FieldRow label="Status"><Sel value={draft.status} onChange={(e) => setDraft({ ...draft, status: e.target.value as Discount["status"] })}><option>Active</option><option>Scheduled</option><option>Inactive</option></Sel></FieldRow>
          <FieldRow label="Valid from"><In type="date" value={draft.validFrom} onChange={(e) => setDraft({ ...draft, validFrom: e.target.value })} /></FieldRow>
          <FieldRow label="Valid to"><In type="date" value={draft.validTo} onChange={(e) => setDraft({ ...draft, validTo: e.target.value })} /></FieldRow>
        </div>
      </Modal>

      <Confirm
        open={!!del}
        onClose={() => setDel(null)}
        danger
        title="Delete coupon?"
        confirmLabel="Delete"
        body={<>Customers will no longer be able to apply <b className="text-ink">{del?.code}</b>. This can't be undone.</>}
        onConfirm={() => { if (del) { setRows((rs) => rs.filter((r) => r.id !== del.id)); toast(`${del.code} deleted.`); } }}
      />
    </div>
  );
}
