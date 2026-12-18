import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Bus, CircleOff, Clock, Pencil, Plus, Power, Sparkles, Star, Users, Zap } from "lucide-react";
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
import { activityInventory, destinations, suppliers, type ActivityInv } from "@/data/admin";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/admin/inventory/activities")({
  head: () => ({ meta: [{ title: "Activity Inventory | BooyahGo Admin" }] }),
  component: ActivityInventoryPage,
});

const categories = ["Adventure", "Attractions", "Cruises", "Culture", "Nature", "Water sports", "Theme parks", "Food & drink"];

function ActivityInventoryPage() {
  const toast = useToast();
  const [rows, setRows] = useState<ActivityInv[]>(activityInventory);
  const [q, setQ] = useState("");
  const [cat, setCat] = useState("all");
  const [status, setStatus] = useState<"all" | "active" | "inactive">("all");
  const [picked, setPicked] = useState<string[]>([]);
  const [sel, setSel] = useState<ActivityInv | null>(null);
  const [slots, setSlots] = useState(["09:00", "13:00", "16:30"]);
  const [newSlot, setNewSlot] = useState("18:00");
  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState({ name: "", city: "Dubai", category: "Adventure", duration: "3h", supplier: "TripVerse Activities", price: 60, capacity: 40 });

  const list = rows.filter((r) => (cat === "all" || r.category === cat) && (status === "all" || (status === "active") === r.active) && (r.name + r.city + r.supplier).toLowerCase().includes(q.toLowerCase()));
  const patch = (id: string, p: Partial<ActivityInv>) => {
    setRows((rs) => rs.map((r) => (r.id === id ? { ...r, ...p } : r)));
    setSel((s) => (s && s.id === id ? { ...s, ...p } : s));
  };
  const bulk = (active: boolean) => {
    setRows((rs) => rs.map((r) => (picked.includes(r.id) ? { ...r, active } : r)));
    toast(`${picked.length} activit${picked.length > 1 ? "ies" : "y"} ${active ? "activated" : "deactivated"}.`);
    setPicked([]);
  };
  const allOnPage = list.length > 0 && list.every((r) => picked.includes(r.id));

  return (
    <div className="space-y-3">
      <PageIntro
        title="Activity inventory"
        subtitle="Tours, attractions and experiences — capacity, time slots, pricing and availability."
        actions={<Btn variant="primary" icon={<Plus />} onClick={() => setOpen(true)}>Add activity</Btn>}
      />
      <KpiGrid
        cols={4}
        items={[
          { label: "Live activities", value: `${rows.filter((r) => r.active).length}/${rows.length}`, icon: <Sparkles />, note: "Bookable now" },
          { label: "Seats today", value: rows.reduce((s, r) => s + r.capacity, 0).toLocaleString(), icon: <Users />, note: "Across all slots" },
          { label: "Instant confirmation", value: `${Math.round((rows.filter((r) => r.instant).length / rows.length) * 100)}%`, icon: <Zap />, note: "No supplier wait" },
          { label: "Avg. rating", value: (rows.reduce((s, r) => s + r.rating, 0) / rows.length).toFixed(1), trend: "0.1", icon: <Star />, note: "From verified reviews" },
        ]}
      />

      <Panel title="Activities" icon={<Sparkles />} flush style={enter(4)}>
        <Toolbar>
          <SearchBox value={q} onChange={setQ} placeholder="Search activity, city or supplier…" className="flex-1" />
          <MiniSelect label="Category" value={cat} onChange={setCat} options={[{ value: "all", label: "All categories" }, ...categories.map((c) => ({ value: c, label: c }))]} />
          <MiniSelect label="Status" value={status} onChange={setStatus} options={[{ value: "all", label: "Any status" }, { value: "active", label: "Active" }, { value: "inactive", label: "Inactive" }]} />
        </Toolbar>
        {picked.length ? (
          <div className="mx-5 mb-3 flex flex-wrap items-center gap-2 rounded-xl border border-brand-200 bg-brand-50 px-3 py-2 text-[13px]">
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
            { key: "n", header: "Activity", render: (r) => <span><b className="block">{r.name}</b><span className="text-[11px] text-muted-foreground">{r.city} · {r.id}</span></span>, sort: (r) => r.name },
            { key: "c", header: "Category", render: (r) => <span className="text-[12px]"><b className="block">{r.category}</b><span className="inline-flex items-center gap-1 text-muted-foreground"><Clock className="size-3" />{r.duration}</span></span> },
            { key: "s", header: "Supplier", render: (r) => <span className="text-secondary-foreground">{r.supplier}</span> },
            { key: "cap", header: "Capacity", render: (r) => <span className="block w-28"><span className="text-[12px] font-semibold">{r.booked}/{r.capacity} booked</span><Meter value={(r.booked / r.capacity) * 100} tone="sky" className="mt-1" /></span>, sort: (r) => r.booked / r.capacity },
            { key: "p", header: "Price", render: (r) => <b>{usd(r.price)}</b>, sort: (r) => r.price },
            { key: "f", header: "Features", render: (r) => <span className="flex flex-wrap gap-1">{r.instant ? <Pill tone="success" dot={false}>Instant</Pill> : <Pill tone="warning" dot={false}>On request</Pill>}{r.pickup ? <Pill tone="info" dot={false}>Pickup</Pill> : null}</span> },
            { key: "a", header: "Active", render: (r) => <Toggle size="sm" label={`Activate ${r.name}`} checked={r.active} onChange={(v) => { patch(r.id, { active: v }); toast(`${r.name} ${v ? "is now bookable" : "hidden from sale"}.`); }} /> },
            { key: "x", header: "", render: (r) => <IconBtn label="Edit activity" onClick={() => setSel(r)}><Pencil /></IconBtn> },
          ]}
        />
      </Panel>

      <Drawer
        open={!!sel}
        onClose={() => setSel(null)}
        title={sel?.name ?? ""}
        sub={sel ? `${sel.city} · ${sel.category} · ${sel.supplier}` : ""}
        footer={<><Btn onClick={() => setSel(null)}>Close</Btn><Btn variant="primary" onClick={() => { toast("Activity saved."); setSel(null); }}>Save changes</Btn></>}
      >
        {sel ? (
          <div className="space-y-5">
            <div className="space-y-2">
              {([
                ["Bookable", "Show in search and itineraries", "active"],
                ["Instant confirmation", "Confirm without waiting for the supplier", "instant"],
                ["Hotel pickup included", "Ask customers for a pickup address", "pickup"],
              ] as const).map(([t, d, k]) => (
                <div key={k} className="flex items-center justify-between rounded-xl border border-border p-3">
                  <span><b className="block text-[13.5px]">{t}</b><span className="text-[12px] text-muted-foreground">{d}</span></span>
                  <Toggle label={t} checked={sel[k]} onChange={(v) => patch(sel.id, { [k]: v } as Partial<ActivityInv>)} />
                </div>
              ))}
            </div>
            <div className="grid grid-cols-2 gap-3">
              <FieldRow label="Adult price (USD)"><In type="number" value={sel.price} onChange={(e) => patch(sel.id, { price: Number(e.target.value) })} /></FieldRow>
              <FieldRow label="Child price (USD)"><In type="number" defaultValue={Math.round(sel.price * 0.7)} /></FieldRow>
              <FieldRow label="Capacity per slot"><In type="number" value={sel.capacity} onChange={(e) => patch(sel.id, { capacity: Number(e.target.value) })} /></FieldRow>
              <FieldRow label="Duration"><In value={sel.duration} onChange={(e) => patch(sel.id, { duration: e.target.value })} /></FieldRow>
            </div>
            <section>
              <p className="eyebrow mb-2 text-muted-foreground">Departure time slots</p>
              <div className="flex flex-wrap gap-2">
                {slots.map((s) => (
                  <span key={s} className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-surface px-2.5 py-1.5 text-[12.5px] font-semibold">
                    <Clock className="size-3.5 text-brand" />{s}
                    <button aria-label={`Remove ${s}`} onClick={() => setSlots((x) => x.filter((y) => y !== s))} className="ml-1 text-muted-foreground hover:text-destructive">×</button>
                  </span>
                ))}
              </div>
              <div className="mt-2 flex gap-2">
                <In type="time" value={newSlot} onChange={(e) => setNewSlot(e.target.value)} className="w-36" />
                <Btn icon={<Plus />} onClick={() => { if (newSlot && !slots.includes(newSlot)) setSlots((x) => [...x, newSlot].sort()); }}>Add slot</Btn>
              </div>
            </section>
            <section className={cn("rounded-xl border border-border p-3", !sel.pickup && "opacity-50")}>
              <p className="flex items-center gap-2 text-[13px] font-semibold"><Bus className="size-4 text-brand" /> Pickup zones</p>
              <p className="mt-1 text-[12px] text-muted-foreground">Downtown, Marina, Palm, Airport hotels (+{usd(15)} surcharge)</p>
            </section>
          </div>
        ) : null}
      </Drawer>

      <Modal
        open={open}
        onClose={() => setOpen(false)}
        title="Add activity"
        sub="New activities start inactive so you can add content and photos first."
        width={640}
        footer={
          <>
            <Btn onClick={() => setOpen(false)}>Cancel</Btn>
            <Btn variant="primary" disabled={!draft.name} onClick={() => { setRows((rs) => [{ ...draft, id: `ACT-${3100 + rs.length}`, booked: 0, rating: 0, active: false, instant: true, pickup: false }, ...rs]); toast(`${draft.name} added as inactive.`); setOpen(false); }}>Add activity</Btn>
          </>
        }
      >
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <FieldRow label="Activity name" className="sm:col-span-2"><In value={draft.name} onChange={(e) => setDraft({ ...draft, name: e.target.value })} /></FieldRow>
          <FieldRow label="Destination"><Sel value={draft.city} onChange={(e) => setDraft({ ...draft, city: e.target.value })}>{destinations.map((d) => <option key={d}>{d}</option>)}</Sel></FieldRow>
          <FieldRow label="Category"><Sel value={draft.category} onChange={(e) => setDraft({ ...draft, category: e.target.value })}>{categories.map((c) => <option key={c}>{c}</option>)}</Sel></FieldRow>
          <FieldRow label="Supplier"><Sel value={draft.supplier} onChange={(e) => setDraft({ ...draft, supplier: e.target.value })}>{suppliers.filter((s) => s.type !== "Hotel").map((s) => <option key={s.id}>{s.name}</option>)}</Sel></FieldRow>
          <FieldRow label="Duration"><In value={draft.duration} onChange={(e) => setDraft({ ...draft, duration: e.target.value })} /></FieldRow>
          <FieldRow label="Price (USD)"><In type="number" value={draft.price} onChange={(e) => setDraft({ ...draft, price: Number(e.target.value) })} /></FieldRow>
          <FieldRow label="Capacity per slot"><In type="number" value={draft.capacity} onChange={(e) => setDraft({ ...draft, capacity: Number(e.target.value) })} /></FieldRow>
        </div>
      </Modal>
    </div>
  );
}
