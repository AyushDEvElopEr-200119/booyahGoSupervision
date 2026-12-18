import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { BedDouble, Building2, Check, CircleOff, Eye, Pencil, Power, RefreshCw, Star } from "lucide-react";
import { useToast } from "@/components/admin/AdminShell";
import {
  Btn,
  DataTable,
  Drawer,
  FieldRow,
  IconBtn,
  In,
  KpiGrid,
  Meter,
  MiniSelect,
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
import { Stars } from "@/components/ui/primitives";
import { destinations, hotelInventory, type HotelInv } from "@/data/admin";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/admin/inventory/hotels")({
  head: () => ({ meta: [{ title: "Hotel Inventory | BooyahGo Admin" }] }),
  component: HotelInventoryPage,
});

const days = Array.from({ length: 14 }, (_, i) => {
  const d = new Date(2026, 11, 20 + i);
  return { key: i, dow: d.toLocaleDateString("en-GB", { weekday: "short" }), day: d.getDate() };
});

function HotelInventoryPage() {
  const toast = useToast();
  const [rows, setRows] = useState<HotelInv[]>(hotelInventory);
  const [q, setQ] = useState("");
  const [city, setCity] = useState("all");
  const [status, setStatus] = useState<"all" | "active" | "inactive">("all");
  const [picked, setPicked] = useState<string[]>([]);
  const [sel, setSel] = useState<HotelInv | null>(null);
  const [stop, setStop] = useState<number[]>([3, 4]);

  const list = rows.filter((r) => (city === "all" || r.city === city) && (status === "all" || (status === "active") === r.active) && (r.name + r.supplier).toLowerCase().includes(q.toLowerCase()));
  const patch = (id: string, p: Partial<HotelInv>) => {
    setRows((rs) => rs.map((r) => (r.id === id ? { ...r, ...p } : r)));
    setSel((s) => (s && s.id === id ? { ...s, ...p } : s));
  };
  const bulk = (active: boolean) => {
    setRows((rs) => rs.map((r) => (picked.includes(r.id) ? { ...r, active } : r)));
    toast(`${picked.length} hotel${picked.length > 1 ? "s" : ""} ${active ? "activated" : "deactivated"}.`);
    setPicked([]);
  };
  const allOnPage = list.length > 0 && list.every((r) => picked.includes(r.id));

  const totalAllot = rows.reduce((s, r) => s + r.allotment, 0);
  const totalSold = rows.reduce((s, r) => s + r.sold, 0);

  return (
    <div className="space-y-3">
      <PageIntro
        title="Hotel inventory"
        subtitle="Properties, allotments, rates and availability from every hotel supplier."
        actions={<Btn icon={<RefreshCw />} onClick={() => toast("Content & rates sync started for all hotel suppliers.")}>Sync content</Btn>}
      />
      <KpiGrid
        cols={4}
        items={[
          { label: "Live hotels", value: `${rows.filter((r) => r.active).length}/${rows.length}`, icon: <Building2 />, note: "Visible to customers" },
          { label: "Room allotment", value: totalAllot.toLocaleString(), icon: <BedDouble />, note: "Rooms held tonight" },
          { label: "Allotment sold", value: `${Math.round((totalSold / totalAllot) * 100)}%`, trend: "5 pts", icon: <Check />, spark: [52, 55, 58, 57, 61, 63, 66, 68] },
          { label: "Featured", value: String(rows.filter((r) => r.featured).length), icon: <Star />, note: "Pinned on home page" },
        ]}
      />

      <Panel title="Properties" icon={<Building2 />} flush style={enter(4)}>
        <Toolbar>
          <SearchBox value={q} onChange={setQ} placeholder="Search hotel or supplier…" className="flex-1" />
          <MiniSelect label="Destination" value={city} onChange={setCity} options={[{ value: "all", label: "All destinations" }, ...destinations.map((d) => ({ value: d, label: d }))]} />
          <MiniSelect label="Status" value={status} onChange={setStatus} options={[{ value: "all", label: "Any status" }, { value: "active", label: "Active" }, { value: "inactive", label: "Inactive" }]} />
        </Toolbar>
        {picked.length ? (
          <div className="mx-5 mb-3 flex flex-wrap items-center gap-2 rounded-xl border border-brand-200 bg-brand-50 px-3 py-2 text-[13px] animate-in fade-in duration-150">
            <b className="text-brand">{picked.length} selected</b>
            <Btn icon={<Power />} onClick={() => bulk(true)}>Activate</Btn>
            <Btn icon={<CircleOff />} onClick={() => bulk(false)}>Deactivate</Btn>
            <Btn variant="ghost" onClick={() => setPicked([])}>Clear</Btn>
          </div>
        ) : null}
        <DataTable
          rows={list}
          rowKey={(r) => r.id}
          minWidth={1000}
          columns={[
            {
              key: "pick",
              header: <input type="checkbox" aria-label="Select all" checked={allOnPage} onChange={(e) => setPicked(e.target.checked ? list.map((r) => r.id) : [])} className="size-4 accent-[#0b3a97]" />,
              render: (r) => <input type="checkbox" aria-label={`Select ${r.name}`} checked={picked.includes(r.id)} onChange={(e) => setPicked((p) => (e.target.checked ? [...p, r.id] : p.filter((x) => x !== r.id)))} className="size-4 accent-[#0b3a97]" />,
              className: "w-10",
            },
            { key: "n", header: "Hotel", render: (r) => <span><b className="block">{r.name}</b><span className="flex items-center gap-2 text-[11px] text-muted-foreground"><Stars count={r.stars} /> {r.city} · {r.id}</span></span>, sort: (r) => r.name },
            { key: "s", header: "Supplier", render: (r) => <span className="text-secondary-foreground">{r.supplier}</span> },
            { key: "al", header: "Allotment", render: (r) => <span className="block w-28"><span className="text-[12px] font-semibold">{r.sold}/{r.allotment} sold</span><Meter value={(r.sold / r.allotment) * 100} tone={r.sold / r.allotment > 0.9 ? "warning" : "sky"} className="mt-1" /></span>, sort: (r) => r.sold / r.allotment },
            { key: "r", header: "From", render: (r) => <span><b>{usd(r.rate)}</b><span className="block text-[11px] text-muted-foreground">+{r.markup}% markup</span></span>, sort: (r) => r.rate },
            { key: "pol", header: "Policy", render: (r) => <Pill tone={r.refundable ? "success" : "neutral"} dot={false}>{r.refundable ? "Refundable" : "Non-refundable"}</Pill> },
            { key: "f", header: "Featured", render: (r) => <Toggle size="sm" label={`Feature ${r.name}`} checked={r.featured} onChange={(v) => { patch(r.id, { featured: v }); toast(`${r.name} ${v ? "featured" : "unfeatured"}.`); }} /> },
            { key: "a", header: "Active", render: (r) => <Toggle size="sm" label={`Activate ${r.name}`} checked={r.active} onChange={(v) => { patch(r.id, { active: v }); toast(`${r.name} ${v ? "is now bookable" : "hidden from sale"}.`); }} /> },
            { key: "x", header: "", render: (r) => <span className="flex justify-end"><IconBtn label="Preview" onClick={() => toast(`Opening customer preview of ${r.name}…`)}><Eye /></IconBtn><IconBtn label="Edit hotel" onClick={() => setSel(r)}><Pencil /></IconBtn></span> },
          ]}
        />
      </Panel>

      <Drawer
        open={!!sel}
        onClose={() => setSel(null)}
        title={sel?.name ?? ""}
        sub={sel ? `${sel.city} · ${sel.supplier}` : ""}
        footer={<><Btn onClick={() => setSel(null)}>Close</Btn><Btn variant="primary" onClick={() => { toast("Rates & availability saved."); setSel(null); }}>Save changes</Btn></>}
      >
        {sel ? (
          <div className="space-y-5">
            <div className="flex items-center justify-between rounded-xl border border-border p-3">
              <span><b className="block text-[13.5px]">Bookable</b><span className="text-[12px] text-muted-foreground">Show this property in search results</span></span>
              <Toggle label="Bookable" checked={sel.active} onChange={(v) => patch(sel.id, { active: v })} />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <FieldRow label="Base rate (USD)"><In type="number" value={sel.rate} onChange={(e) => patch(sel.id, { rate: Number(e.target.value) })} /></FieldRow>
              <FieldRow label="Hotel markup (%)"><In type="number" value={sel.markup} onChange={(e) => patch(sel.id, { markup: Number(e.target.value) })} /></FieldRow>
              <FieldRow label="Allotment (rooms)"><In type="number" value={sel.allotment} onChange={(e) => patch(sel.id, { allotment: Number(e.target.value) })} /></FieldRow>
              <FieldRow label="Release period"><Sel defaultValue="3"><option value="1">1 day</option><option value="3">3 days</option><option value="7">7 days</option></Sel></FieldRow>
              <FieldRow label="Cancellation policy" className="col-span-2">
                <Sel value={sel.refundable ? "free" : "nr"} onChange={(e) => patch(sel.id, { refundable: e.target.value === "free" })}>
                  <option value="free">Free cancellation up to 48 h before check-in</option>
                  <option value="nr">Non-refundable</option>
                </Sel>
              </FieldRow>
            </div>
            <section>
              <div className="mb-2 flex items-center justify-between">
                <p className="eyebrow text-muted-foreground">Availability · next 14 nights</p>
                <span className="text-[11px] text-muted-foreground">Click a night to stop-sell</span>
              </div>
              <div className="grid grid-cols-7 gap-1.5">
                {days.map((d) => {
                  const stopped = stop.includes(d.key);
                  const left = Math.max(0, Math.round(sel.allotment - sel.sold * (0.6 + ((d.key * 7) % 5) / 10)));
                  return (
                    <button
                      key={d.key}
                      onClick={() => setStop((s) => (s.includes(d.key) ? s.filter((x) => x !== d.key) : [...s, d.key]))}
                      className={cn("rounded-lg border p-1.5 text-center transition-colors", stopped ? "border-destructive/40 bg-danger-bg" : "border-border hover:border-brand-200 hover:bg-brand-50")}
                    >
                      <span className="block text-[10px] text-muted-foreground">{d.dow}</span>
                      <span className="block text-[13px] font-bold">{d.day}</span>
                      <span className={cn("block text-[10px] font-semibold", stopped ? "text-destructive" : left < 10 ? "text-warning" : "text-success-text")}>{stopped ? "Stop" : `${left} left`}</span>
                    </button>
                  );
                })}
              </div>
            </section>
          </div>
        ) : null}
      </Drawer>
    </div>
  );
}
