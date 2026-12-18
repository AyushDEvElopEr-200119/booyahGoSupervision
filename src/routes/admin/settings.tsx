import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Bell, Building, CreditCard, Globe2, Mail, Percent, Plus, Save, Settings, Ticket, Trash2 } from "lucide-react";
import { useToast } from "@/components/admin/AdminShell";
import { Area2, Btn, FieldRow, IconBtn, In, PageIntro, Panel, Pill, Sel, Toggle, enter } from "@/components/admin/kit";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/admin/settings")({
  head: () => ({ meta: [{ title: "Settings | BooyahGo Admin" }] }),
  component: SettingsPage,
});

type Section = "general" | "currency" | "payments" | "booking" | "notifications";
const sections: { v: Section; l: string; icon: typeof Settings }[] = [
  { v: "general", l: "General", icon: Building },
  { v: "currency", l: "Currencies & tax", icon: Percent },
  { v: "payments", l: "Payment gateways", icon: CreditCard },
  { v: "booking", l: "Booking rules", icon: Ticket },
  { v: "notifications", l: "Notifications", icon: Bell },
];

function SettingsPage() {
  const toast = useToast();
  const [sec, setSec] = useState<Section>("general");
  const save = () => toast("Settings saved.");

  return (
    <div className="space-y-3">
      <PageIntro title="Settings" subtitle="Platform-wide configuration for the BooyahGo B2C storefront." actions={<Btn variant="primary" icon={<Save />} onClick={save}>Save changes</Btn>} />
      <div className="grid grid-cols-1 gap-3 lg:grid-cols-12">
        <nav className="space-y-1 rounded-[16px] border border-border bg-card p-2 fade-up lg:col-span-3 lg:self-start">
          {sections.map((s) => (
            <button key={s.v} onClick={() => setSec(s.v)} className={cn("flex h-10 w-full items-center gap-3 rounded-lg px-3 text-[13.5px] font-medium transition-colors", sec === s.v ? "bg-brand-50 font-semibold text-ink [&_svg]:text-lime-500" : "text-secondary-foreground hover:bg-surface hover:text-ink")}>
              <s.icon className="size-[17px]" />
              {s.l}
            </button>
          ))}
        </nav>
        <div className="lg:col-span-9">
          {sec === "general" ? <General /> : null}
          {sec === "currency" ? <Currency /> : null}
          {sec === "payments" ? <Payments onToast={toast} /> : null}
          {sec === "booking" ? <BookingRules /> : null}
          {sec === "notifications" ? <Notifications onToast={toast} /> : null}
        </div>
      </div>
    </div>
  );
}

function Row({ t, d, children }: { t: string; d: string; children: React.ReactNode }) {
  return (
    <div className="flex items-center justify-between gap-4 rounded-xl border border-border px-3 py-2.5">
      <span><b className="block text-[13px]">{t}</b><span className="text-[11.5px] text-muted-foreground">{d}</span></span>
      {children}
    </div>
  );
}

function General() {
  const [langs, setLangs] = useState({ en: true, ar: true, hi: false, fr: false });
  return (
    <Panel title="General" icon={<Building />} style={enter(1)}>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <FieldRow label="Brand name"><In defaultValue="BooyahGo" /></FieldRow>
        <FieldRow label="Tagline"><In defaultValue="Making every journey smooth" /></FieldRow>
        <FieldRow label="Support email"><In type="email" defaultValue="support@booyahgo.com" /></FieldRow>
        <FieldRow label="Support phone"><In defaultValue="+971 4 000 0000" /></FieldRow>
        <FieldRow label="Time zone"><Sel defaultValue="Asia/Dubai"><option>Asia/Dubai</option><option>Asia/Muscat</option><option>Europe/London</option><option>Asia/Kolkata</option></Sel></FieldRow>
        <FieldRow label="Date format"><Sel defaultValue="DD MMM YYYY"><option>DD MMM YYYY</option><option>MM/DD/YYYY</option><option>YYYY-MM-DD</option></Sel></FieldRow>
      </div>
      <p className="mt-5 mb-2 text-[12.5px] font-semibold">Storefront languages</p>
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
        {([["en", "English"], ["ar", "العربية"], ["hi", "हिन्दी"], ["fr", "Français"]] as const).map(([k, l]) => (
          <div key={k} className="flex items-center justify-between rounded-xl border border-border px-3 py-2.5">
            <span className="text-[13px] font-semibold">{l}</span>
            <Toggle size="sm" label={l} checked={langs[k]} onChange={(v) => setLangs({ ...langs, [k]: v })} />
          </div>
        ))}
      </div>
    </Panel>
  );
}

function Currency() {
  const [rows, setRows] = useState([
    { code: "USD", rate: 1, on: true, base: true },
    { code: "AED", rate: 3.6725, on: true, base: false },
    { code: "OMR", rate: 0.385, on: true, base: false },
    { code: "SAR", rate: 3.75, on: true, base: false },
    { code: "EUR", rate: 0.92, on: true, base: false },
    { code: "INR", rate: 83.4, on: false, base: false },
  ]);
  return (
    <div className="space-y-3">
      <Panel title="Currencies" icon={<Globe2 />} style={enter(1)}>
        <div className="space-y-2">
          {rows.map((r, i) => (
            <div key={r.code} className="grid grid-cols-[80px_1fr_auto] items-center gap-3 rounded-xl border border-border px-3 py-2">
              <b className="text-[13.5px]">{r.code}{r.base ? <Pill tone="brand" dot={false}>Base</Pill> : null}</b>
              <In type="number" step="0.0001" value={r.rate} disabled={r.base} aria-label={`${r.code} rate`} onChange={(e) => setRows((rs) => rs.map((x, j) => (j === i ? { ...x, rate: Number(e.target.value) } : x)))} />
              <Toggle size="sm" label={`Enable ${r.code}`} checked={r.on} onChange={(v) => setRows((rs) => rs.map((x, j) => (j === i ? { ...x, on: v } : x)))} />
            </div>
          ))}
        </div>
        <Row t="Auto-update FX rates" d="Refresh hourly from the rates provider + 1.5% FX buffer"><Toggle size="sm" label="Auto FX" checked onChange={() => {}} /></Row>
      </Panel>
      <Panel title="Taxes" icon={<Percent />} style={enter(2)}>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <FieldRow label="VAT — UAE (%)"><In type="number" defaultValue={5} /></FieldRow>
          <FieldRow label="VAT — Oman (%)"><In type="number" defaultValue={5} /></FieldRow>
          <FieldRow label="Tourism dirham / night (AED)"><In type="number" defaultValue={15} /></FieldRow>
        </div>
        <div className="mt-3"><Row t="Show prices including tax" d="Display the all-in price on search results"><Toggle size="sm" label="Prices incl. tax" checked onChange={() => {}} /></Row></div>
      </Panel>
    </div>
  );
}

function Payments({ onToast }: { onToast: (m: string) => void }) {
  const [gws, setGws] = useState([
    { id: "card", name: "Card payments (primary acquirer)", desc: "Visa, Mastercard, Amex · 3-D Secure 2", on: true, mode: "Live" },
    { id: "wallet", name: "Apple Pay & Google Pay", desc: "Tokenised wallet payments", on: true, mode: "Live" },
    { id: "bnpl", name: "Buy now, pay later", desc: "Split into 4 instalments for bookings > USD 200", on: false, mode: "Test" },
    { id: "bank", name: "Bank transfer", desc: "For call-centre bookings over USD 2,000", on: true, mode: "Live" },
    { id: "points", name: "Go-Points", desc: "Pay part or all of a booking with reward points", on: true, mode: "Live" },
  ]);
  return (
    <Panel title="Payment gateways" icon={<CreditCard />} style={enter(1)}>
      <div className="space-y-2">
        {gws.map((g) => (
          <div key={g.id} className="flex items-center justify-between gap-3 rounded-xl border border-border px-3 py-3">
            <span className="flex items-center gap-3">
              <span className={cn("flex size-9 items-center justify-center rounded-lg", g.on ? "bg-brand text-lime-300" : "bg-muted text-muted-foreground")}><CreditCard className="size-4" /></span>
              <span><b className="block text-[13px]">{g.name}</b><span className="text-[11.5px] text-muted-foreground">{g.desc}</span></span>
            </span>
            <span className="flex items-center gap-2">
              <Pill tone={g.mode === "Live" ? "success" : "warning"} dot={false}>{g.mode}</Pill>
              <Toggle size="sm" label={`Enable ${g.name}`} checked={g.on} onChange={(v) => { setGws((x) => x.map((y) => (y.id === g.id ? { ...y, on: v } : y))); onToast(`${g.name} ${v ? "enabled" : "disabled"} at checkout.`); }} />
            </span>
          </div>
        ))}
      </div>
      <p className="mt-3 text-[11.5px] text-muted-foreground">Gateway credentials are managed in the secure vault and never shown here.</p>
    </Panel>
  );
}

function BookingRules() {
  return (
    <Panel title="Booking rules" icon={<Ticket />} style={enter(1)}>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <FieldRow label="Hotel price-hold (min)" hint="Price locked during checkout"><In type="number" defaultValue={15} /></FieldRow>
        <FieldRow label="Max rooms per booking"><In type="number" defaultValue={5} /></FieldRow>
        <FieldRow label="Max activity pax"><In type="number" defaultValue={12} /></FieldRow>
        <FieldRow label="Accept price change up to (%)" hint="Auto-accept supplier rate changes"><In type="number" defaultValue={2} /></FieldRow>
        <FieldRow label="Same-day booking cut-off"><In type="time" defaultValue="18:00" /></FieldRow>
        <FieldRow label="Fraud score to hold"><In type="number" defaultValue={70} /></FieldRow>
      </div>
      <div className="mt-4 space-y-2">
        <Row t="Guest checkout" d="Allow booking without creating an account"><Toggle size="sm" label="Guest checkout" checked onChange={() => {}} /></Row>
        <Row t="On-request bookings" d="Allow products without instant confirmation"><Toggle size="sm" label="On-request" checked onChange={() => {}} /></Row>
        <Row t="Auto-cancel unpaid holds" d="Release inventory if payment fails within 30 minutes"><Toggle size="sm" label="Auto-cancel" checked onChange={() => {}} /></Row>
      </div>
    </Panel>
  );
}

function Notifications({ onToast }: { onToast: (m: string) => void }) {
  const [tpl, setTpl] = useState([
    { id: "t1", name: "Booking confirmation", channel: "Email + SMS", on: true },
    { id: "t2", name: "Voucher & e-ticket", channel: "Email", on: true },
    { id: "t3", name: "Cancellation confirmed", channel: "Email", on: true },
    { id: "t4", name: "Amendment approved", channel: "Email + push", on: true },
    { id: "t5", name: "Pre-trip reminder (48 h)", channel: "Push + WhatsApp", on: true },
    { id: "t6", name: "Review request", channel: "Email", on: false },
  ]);
  const [alerts, setAlerts] = useState(["ops@booyahgo.com", "oncall@booyahgo.com"]);
  const [newAlert, setNewAlert] = useState("");
  return (
    <div className="space-y-3">
      <Panel title="Customer notifications" icon={<Mail />} style={enter(1)}>
        <div className="space-y-2">
          {tpl.map((t) => (
            <div key={t.id} className="flex items-center justify-between gap-3 rounded-xl border border-border px-3 py-2.5">
              <span><b className="block text-[13px]">{t.name}</b><span className="text-[11.5px] text-muted-foreground">{t.channel}</span></span>
              <span className="flex items-center gap-2">
                <Btn variant="ghost" onClick={() => onToast(`Preview of "${t.name}" sent to your inbox.`)}>Preview</Btn>
                <Toggle size="sm" label={t.name} checked={t.on} onChange={(v) => setTpl((x) => x.map((y) => (y.id === t.id ? { ...y, on: v } : y)))} />
              </span>
            </div>
          ))}
        </div>
        <FieldRow label="Email footer" className="mt-4"><Area2 defaultValue="BooyahGo — Making every journey smooth. Need help? support@booyahgo.com" /></FieldRow>
      </Panel>
      <Panel title="Ops alerts" sub="API down, payment failures, queue backlog" icon={<Bell />} style={enter(2)}>
        <ul className="space-y-2">
          {alerts.map((a) => (
            <li key={a} className="flex items-center justify-between rounded-xl border border-border px-3 py-2 text-[13px]">
              <span className="font-semibold">{a}</span>
              <IconBtn label={`Remove ${a}`} tone="danger" onClick={() => setAlerts((x) => x.filter((y) => y !== a))}><Trash2 /></IconBtn>
            </li>
          ))}
        </ul>
        <div className="mt-2 flex gap-2">
          <In type="email" value={newAlert} onChange={(e) => setNewAlert(e.target.value)} placeholder="name@booyahgo.com" />
          <Btn icon={<Plus />} disabled={!newAlert.includes("@")} onClick={() => { setAlerts((x) => [...x, newAlert]); setNewAlert(""); }}>Add</Btn>
        </div>
      </Panel>
    </div>
  );
}
