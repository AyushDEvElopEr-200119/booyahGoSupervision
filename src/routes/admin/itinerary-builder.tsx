import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import {
  ArrowDown,
  ArrowUp,
  BedDouble,
  Building2,
  CalendarDays,
  Car,
  Clock,
  Copy,
  FileText,
  MapPin,
  Minus,
  Plus,
  Save,
  Send,
  Sparkles,
  Star,
  Trash2,
  Users,
  Utensils,
} from "lucide-react";
import { useToast } from "@/components/admin/AdminShell";
import { Btn, FieldRow, IconBtn, In, PageIntro, Panel, Pill, SearchBox, Sel, Seg, enter, usd } from "@/components/admin/kit";
import { activityInventory, customers, destinations, discounts, hotelInventory } from "@/data/admin";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/admin/itinerary-builder")({
  head: () => ({ meta: [{ title: "Itinerary Builder | BooyahGo Admin" }] }),
  component: ItineraryBuilder,
});

type ItemKind = "activity" | "hotel" | "transfer" | "meal";
type Item = { uid: string; kind: ItemKind; refId: string; title: string; time: string; duration: string; unit: number; qty: number; note?: string };

const extras: { kind: ItemKind; title: string; unit: number; duration: string }[] = [
  { kind: "transfer", title: "Private airport transfer", unit: 45, duration: "1h" },
  { kind: "transfer", title: "Full-day car with driver", unit: 160, duration: "8h" },
  { kind: "meal", title: "Welcome dinner (set menu)", unit: 55, duration: "2h" },
  { kind: "meal", title: "Lunch at local restaurant", unit: 25, duration: "1h" },
];

const kindIcon = { activity: Sparkles, hotel: BedDouble, transfer: Car, meal: Utensils };
let uidN = 0;
const uid = () => `it-${++uidN}`;

const fmtDay = (start: string, offset: number) => {
  const d = new Date(start);
  d.setDate(d.getDate() + offset);
  return d.toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "short" });
};

function ItineraryBuilder() {
  const toast = useToast();
  const [title, setTitle] = useState("Dubai family adventure");
  const [customer, setCustomer] = useState(customers[0]!.id);
  const [city, setCity] = useState<string>("Dubai");
  const [start, setStart] = useState("2027-01-14");
  const [adults, setAdults] = useState(2);
  const [children, setChildren] = useState(2);
  const [markup, setMarkup] = useState(15);
  const [coupon, setCoupon] = useState("");
  const [days, setDays] = useState<Item[][]>(() => {
    const h = hotelInventory.find((x) => x.city === "Dubai") ?? hotelInventory[0]!;
    const acts = activityInventory.filter((a) => a.city === "Dubai");
    const a0 = acts[0] ?? activityInventory[0]!;
    const a1 = acts[1] ?? activityInventory[1]!;
    return [
      [
        { uid: uid(), kind: "transfer", refId: "x0", title: "Private airport transfer", time: "10:00", duration: "1h", unit: 45, qty: 1 },
        { uid: uid(), kind: "hotel", refId: h.id, title: h.name, time: "14:00", duration: "Check-in", unit: h.rate, qty: 2 },
      ],
      [{ uid: uid(), kind: "activity", refId: a0.id, title: a0.name, time: "15:00", duration: a0.duration, unit: a0.price, qty: 4 }],
      [{ uid: uid(), kind: "activity", refId: a1.id, title: a1.name, time: "09:00", duration: a1.duration, unit: a1.price, qty: 4 }],
    ];
  });
  const [activeDay, setActiveDay] = useState(0);
  const [tab, setTab] = useState<"activities" | "hotels" | "extras">("activities");
  const [q, setQ] = useState("");

  const pax = adults + children;
  const catalog = useMemo(() => {
    const s = q.toLowerCase();
    if (tab === "activities") return activityInventory.filter((a) => a.active && (a.city === city || s) && (a.name + a.category).toLowerCase().includes(s));
    if (tab === "hotels") return hotelInventory.filter((h) => h.active && (h.city === city || s) && h.name.toLowerCase().includes(s));
    return [];
  }, [tab, q, city]);

  const add = (item: Omit<Item, "uid">) => {
    setDays((ds) => ds.map((d, i) => (i === activeDay ? [...d, { ...item, uid: uid() }].sort((a, b) => a.time.localeCompare(b.time)) : d)));
    toast(`Added "${item.title}" to Day ${activeDay + 1}.`);
  };
  const update = (day: number, id: string, p: Partial<Item>) => setDays((ds) => ds.map((d, i) => (i === day ? d.map((x) => (x.uid === id ? { ...x, ...p } : x)) : d)));
  const remove = (day: number, id: string) => setDays((ds) => ds.map((d, i) => (i === day ? d.filter((x) => x.uid !== id) : d)));
  const move = (day: number, idx: number, dir: -1 | 1) =>
    setDays((ds) =>
      ds.map((d, i) => {
        if (i !== day) return d;
        const n = [...d];
        const j = idx + dir;
        if (j < 0 || j >= n.length) return d;
        [n[idx], n[j]] = [n[j]!, n[idx]!];
        return n;
      }),
    );
  const moveToDay = (from: number, id: string, to: number) =>
    setDays((ds) => {
      const it = ds[from]!.find((x) => x.uid === id);
      if (!it || to < 0 || to >= ds.length) return ds;
      return ds.map((d, i) => (i === from ? d.filter((x) => x.uid !== id) : i === to ? [...d, it] : d));
    });

  const net = days.flat().reduce((s, i) => s + i.unit * i.qty, 0);
  const mk = (net * markup) / 100;
  const code = discounts.find((d) => d.code === coupon.trim().toUpperCase() && d.status === "Active");
  const disc = code ? (code.type === "Percentage" ? Math.min(code.maxDiscount, ((net + mk) * code.value) / 100) : code.value) : 0;
  const total = net + mk - disc;
  const cust = customers.find((c) => c.id === customer);

  return (
    <div className="space-y-3">
      <PageIntro
        title="Itinerary builder"
        subtitle="Package hotels, activities, transfers and meals day by day, then quote or book in one go."
        actions={
          <>
            <Btn icon={<Copy />} onClick={() => toast("Itinerary duplicated as a template.")}>Save as template</Btn>
            <Btn icon={<Save />} onClick={() => toast(`Draft "${title}" saved.`)}>Save draft</Btn>
            <Btn variant="primary" icon={<Send />} onClick={() => toast(`Quote for ${usd(total)} emailed to ${cust?.name ?? "customer"}.`)}>Send quote</Btn>
          </>
        }
      />

      <div className="grid grid-cols-1 gap-3 xl:grid-cols-12">
        {/* setup */}
        <Panel title="Trip details" icon={<FileText />} className="xl:col-span-3" style={enter(1)}>
          <div className="space-y-3">
            <FieldRow label="Itinerary name"><In value={title} onChange={(e) => setTitle(e.target.value)} /></FieldRow>
            <FieldRow label="Customer"><Sel value={customer} onChange={(e) => setCustomer(e.target.value)}>{customers.slice(0, 24).map((c) => <option key={c.id} value={c.id}>{c.name} · {c.tier}</option>)}</Sel></FieldRow>
            <FieldRow label="Destination"><Sel value={city} onChange={(e) => setCity(e.target.value)}>{destinations.map((d) => <option key={d}>{d}</option>)}</Sel></FieldRow>
            <FieldRow label="Start date"><In type="date" value={start} onChange={(e) => setStart(e.target.value)} /></FieldRow>
            <div className="grid grid-cols-2 gap-3">
              {([["Adults", adults, setAdults, 1], ["Children", children, setChildren, 0]] as const).map(([l, v, set, min]) => (
                <FieldRow key={l} label={l}>
                  <span className="flex h-10 items-center justify-between rounded-lg border border-border px-1.5">
                    <IconBtn label={`Fewer ${l}`} onClick={() => set(Math.max(min, v - 1))}><Minus /></IconBtn>
                    <b className="text-[14px]">{v}</b>
                    <IconBtn label={`More ${l}`} onClick={() => set(v + 1)}><Plus /></IconBtn>
                  </span>
                </FieldRow>
              ))}
            </div>
            <div className="flex items-center gap-2 rounded-xl bg-surface p-3 text-[12.5px] text-secondary-foreground">
              <CalendarDays className="size-4 text-brand" />
              <span><b className="text-ink">{days.length} days</b> · {fmtDay(start, 0)} – {fmtDay(start, days.length - 1)}</span>
            </div>
            <div className="flex items-center gap-2 rounded-xl bg-surface p-3 text-[12.5px] text-secondary-foreground">
              <Users className="size-4 text-brand" />
              <span><b className="text-ink">{pax} travellers</b> · {cust?.tier ?? "Explorer"} member</span>
            </div>
          </div>
        </Panel>

        {/* timeline */}
        <section className="space-y-3 xl:col-span-6">
          <div className="flex flex-wrap items-center gap-1.5 rounded-[14px] border border-border bg-card p-2 fade-up">
            {days.map((d, i) => (
              <button key={i} onClick={() => setActiveDay(i)} className={cn("flex h-9 items-center gap-1.5 rounded-lg px-3 text-[12.5px] font-semibold transition-colors", activeDay === i ? "bg-brand text-white" : "text-secondary-foreground hover:bg-surface hover:text-ink")}>
                Day {i + 1}
                <span className={cn("rounded-full px-1.5 text-[10.5px]", activeDay === i ? "bg-white/20" : "bg-muted")}>{d.length}</span>
              </button>
            ))}
            <Btn variant="ghost" icon={<Plus />} onClick={() => { setDays((ds) => [...ds, []]); setActiveDay(days.length); }}>Add day</Btn>
          </div>

          {days.map((d, di) => (
            <Panel
              key={di}
              className={cn("transition-shadow", activeDay === di && "ring-2 ring-brand-200")}
              style={enter(2 + di)}
            >
              <div className="mb-3 flex items-center justify-between gap-2" onClick={() => setActiveDay(di)}>
                <h3 className="flex items-center gap-2 text-[15px] font-extrabold">
                  <span className="flex size-8 items-center justify-center rounded-lg bg-brand text-[12px] text-lime-300">D{di + 1}</span>
                  {fmtDay(start, di)}
                  <span className="text-[12px] font-medium text-muted-foreground">{city}</span>
                </h3>
                <span className="flex items-center gap-1">
                  <span className="text-[12.5px] font-bold">{usd(d.reduce((s, i) => s + i.unit * i.qty, 0))}</span>
                  {days.length > 1 ? <IconBtn label={`Delete day ${di + 1}`} tone="danger" onClick={() => { setDays((ds) => ds.filter((_, i) => i !== di)); setActiveDay(0); }}><Trash2 /></IconBtn> : null}
                </span>
              </div>
              {d.length === 0 ? (
                <button onClick={() => setActiveDay(di)} className="w-full rounded-xl border border-dashed border-border bg-surface py-6 text-[12.5px] text-muted-foreground hover:border-brand-200 hover:text-brand">
                  Free day — select it and add items from the catalogue →
                </button>
              ) : (
                <ol className="relative space-y-2 border-l-2 border-dashed border-border pl-4">
                  {d.map((it, idx) => {
                    const Icon = kindIcon[it.kind];
                    return (
                      <li key={it.uid} className="relative rounded-xl border border-border bg-card p-3 transition-colors hover:border-brand-200">
                        <span className="absolute top-4 -left-[23px] flex size-3.5 items-center justify-center rounded-full border-2 border-card bg-lime-400" />
                        <div className="flex items-start gap-3">
                          <span className={cn("flex size-9 shrink-0 items-center justify-center rounded-lg", it.kind === "hotel" ? "bg-brand text-lime-300" : "bg-brand-50 text-brand")}><Icon className="size-4" /></span>
                          <div className="min-w-0 flex-1">
                            <p className="truncate text-[13.5px] font-bold">{it.title}</p>
                            <div className="mt-1 flex flex-wrap items-center gap-2 text-[11.5px] text-muted-foreground">
                              <label className="flex items-center gap-1"><Clock className="size-3" /><input type="time" aria-label="Start time" value={it.time} onChange={(e) => update(di, it.uid, { time: e.target.value })} className="rounded border border-transparent bg-transparent px-0.5 font-semibold text-ink hover:border-border" /></label>
                              <span>{it.duration}</span>
                              <span className="flex items-center gap-1">
                                {it.kind === "hotel" ? "Rooms × nights" : it.kind === "transfer" ? "Vehicles" : "Pax"}
                                <input type="number" min={1} aria-label="Quantity" value={it.qty} onChange={(e) => update(di, it.uid, { qty: Math.max(1, Number(e.target.value)) })} className="w-12 rounded border border-border bg-card px-1 text-center font-semibold text-ink" />
                              </span>
                            </div>
                          </div>
                          <div className="text-right">
                            <p className="text-[13px] font-extrabold">{usd(it.unit * it.qty)}</p>
                            <p className="text-[10.5px] text-muted-foreground">{usd(it.unit)} each</p>
                          </div>
                        </div>
                        <div className="mt-2 flex flex-wrap items-center justify-end gap-0.5 border-t border-divider pt-2">
                          <IconBtn label="Move up" onClick={() => move(di, idx, -1)}><ArrowUp /></IconBtn>
                          <IconBtn label="Move down" onClick={() => move(di, idx, 1)}><ArrowDown /></IconBtn>
                          <select aria-label="Move to day" value={di} onChange={(e) => moveToDay(di, it.uid, Number(e.target.value))} className="h-8 rounded-lg border border-border bg-card px-2 text-[12px] font-semibold">
                            {days.map((_, j) => <option key={j} value={j}>Day {j + 1}</option>)}
                          </select>
                          <IconBtn label="Remove item" tone="danger" onClick={() => remove(di, it.uid)}><Trash2 /></IconBtn>
                        </div>
                      </li>
                    );
                  })}
                </ol>
              )}
            </Panel>
          ))}
        </section>

        {/* catalogue + pricing */}
        <div className="space-y-3 xl:col-span-3">
          <Panel title={`Add to Day ${activeDay + 1}`} icon={<Plus />} style={enter(3)}>
            <Seg value={tab} onChange={setTab} options={[{ value: "activities", label: "Activities" }, { value: "hotels", label: "Hotels" }, { value: "extras", label: "Extras" }]} />
            {tab !== "extras" ? <SearchBox value={q} onChange={setQ} placeholder={`Search ${tab}…`} className="mt-3 w-full min-w-0" /> : null}
            <ul className="no-scrollbar mt-3 max-h-[420px] space-y-2 overflow-y-auto">
              {tab === "activities"
                ? (catalog as typeof activityInventory).map((a) => (
                    <li key={a.id} className="rounded-xl border border-border p-2.5 transition-colors hover:border-brand-200">
                      <p className="text-[12.5px] font-bold">{a.name}</p>
                      <p className="mt-0.5 flex flex-wrap items-center gap-1.5 text-[11px] text-muted-foreground"><MapPin className="size-3" />{a.city} · <Clock className="size-3" />{a.duration} · <Star className="size-3 fill-[#f5a524] text-[#f5a524]" />{a.rating}</p>
                      <div className="mt-2 flex items-center justify-between">
                        <b className="text-[12.5px]">{usd(a.price)} <span className="font-normal text-muted-foreground">/ pax</span></b>
                        <Btn variant="primary" icon={<Plus />} onClick={() => add({ kind: "activity", refId: a.id, title: a.name, time: "10:00", duration: a.duration, unit: a.price, qty: pax })}>Add</Btn>
                      </div>
                    </li>
                  ))
                : tab === "hotels"
                  ? (catalog as typeof hotelInventory).map((h) => (
                      <li key={h.id} className="rounded-xl border border-border p-2.5 transition-colors hover:border-brand-200">
                        <p className="text-[12.5px] font-bold">{h.name}</p>
                        <p className="mt-0.5 flex items-center gap-1.5 text-[11px] text-muted-foreground"><Building2 className="size-3" />{h.city} · {h.stars}★ · {h.refundable ? "Refundable" : "Non-refundable"}</p>
                        <div className="mt-2 flex items-center justify-between">
                          <b className="text-[12.5px]">{usd(h.rate)} <span className="font-normal text-muted-foreground">/ night</span></b>
                          <Btn variant="primary" icon={<Plus />} onClick={() => add({ kind: "hotel", refId: h.id, title: h.name, time: "14:00", duration: "Check-in", unit: h.rate, qty: Math.ceil(pax / 2) * Math.max(1, days.length - activeDay - 1) })}>Add</Btn>
                        </div>
                      </li>
                    ))
                  : extras.map((x) => {
                      const Icon = kindIcon[x.kind];
                      return (
                        <li key={x.title} className="flex items-center gap-2.5 rounded-xl border border-border p-2.5 transition-colors hover:border-brand-200">
                          <span className="flex size-8 items-center justify-center rounded-lg bg-brand-50 text-brand"><Icon className="size-4" /></span>
                          <span className="min-w-0 flex-1"><b className="block truncate text-[12.5px]">{x.title}</b><span className="text-[11px] text-muted-foreground">{usd(x.unit)}</span></span>
                          <IconBtn label={`Add ${x.title}`} onClick={() => add({ kind: x.kind, refId: x.title, title: x.title, time: x.kind === "meal" ? "19:30" : "09:00", duration: x.duration, unit: x.unit, qty: x.kind === "meal" ? pax : 1 })}><Plus /></IconBtn>
                        </li>
                      );
                    })}
              {tab !== "extras" && catalog.length === 0 ? <li className="py-6 text-center text-[12.5px] text-muted-foreground">Nothing in {city} matches — search across all destinations.</li> : null}
            </ul>
          </Panel>

          <Panel title="Quote" icon={<FileText />} dark style={enter(4)}>
            <div className="space-y-2 text-[12.5px]">
              <div className="flex justify-between"><span className="text-white/70">Supplier net ({days.flat().length} items)</span><span>{usd(net)}</span></div>
              <div className="flex items-center justify-between gap-2">
                <span className="text-white/70">Package markup</span>
                <span className="flex items-center gap-1.5">
                  <input type="number" min={0} max={60} aria-label="Markup percent" value={markup} onChange={(e) => setMarkup(Number(e.target.value))} className="w-14 rounded-md border border-white/20 bg-white/10 px-1.5 py-0.5 text-right text-white" />%
                  <span className="w-20 text-right text-lime-300">+{usd(mk)}</span>
                </span>
              </div>
              <div className="flex items-center justify-between gap-2">
                <span className="text-white/70">Coupon</span>
                <input value={coupon} onChange={(e) => setCoupon(e.target.value)} placeholder="e.g. WINTER15" aria-label="Coupon code" className="w-28 rounded-md border border-white/20 bg-white/10 px-2 py-0.5 text-right font-mono text-[12px] text-white uppercase placeholder:text-white/40" />
              </div>
              {coupon ? <p className={cn("text-right text-[11px]", code ? "text-lime-300" : "text-[#ffb4a6]")}>{code ? `${code.title} · −${usd(disc)}` : "Code not valid or inactive"}</p> : null}
            </div>
            <div className="mt-4 border-t border-white/15 pt-3">
              <p className="text-[12px] text-white/60">Total for {pax} travellers</p>
              <p className="text-[28px] font-extrabold tracking-tight">{usd(total)}</p>
              <p className="text-[12px] text-white/60">{usd(total / Math.max(pax, 1))} per person · margin {usd(mk - disc)}</p>
            </div>
            <button
              onClick={() => toast(`Itinerary booked: ${days.flat().length} items sent to suppliers.`)}
              className="mt-4 flex h-10 w-full items-center justify-center gap-2 rounded-lg bg-white text-[13px] font-bold text-brand transition-colors hover:bg-brand-50"
            >
              Convert to booking
            </button>
            <p className="mt-2 flex flex-wrap justify-center gap-1">
              <Pill tone="neutral" dot={false}>{days.flat().filter((i) => i.kind === "activity").length} activities</Pill>
              <Pill tone="neutral" dot={false}>{days.flat().filter((i) => i.kind === "hotel").length} stays</Pill>
            </p>
          </Panel>
        </div>
      </div>
    </div>
  );
}
