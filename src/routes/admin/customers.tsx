import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Ban, Coins, Mail, Repeat, ShieldCheck, Users, UserPlus, Wallet } from "lucide-react";
import { useToast } from "@/components/admin/AdminShell";
import {
  Avatar,
  Btn,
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
import { bookings, customers as seed, tiers, type Customer } from "@/data/admin";

export const Route = createFileRoute("/admin/customers")({
  head: () => ({ meta: [{ title: "B2C Customers | BooyahGo Admin" }] }),
  component: CustomersPage,
});

const tierTone = { Explorer: "neutral", Silver: "info", Gold: "warning", Platinum: "brand" } as const;

function CustomersPage() {
  const toast = useToast();
  const [rows, setRows] = useState<Customer[]>(seed);
  const [q, setQ] = useState("");
  const [tier, setTier] = useState<string>("all");
  const [status, setStatus] = useState<"all" | Customer["status"]>("all");
  const [sel, setSel] = useState<Customer | null>(null);

  const list = rows.filter((c) => (tier === "all" || c.tier === tier) && (status === "all" || c.status === status) && (c.name + c.email + c.id).toLowerCase().includes(q.toLowerCase()));
  const setCust = (id: string, p: Partial<Customer>) => {
    setRows((rs) => rs.map((c) => (c.id === id ? { ...c, ...p } : c)));
    setSel((s) => (s && s.id === id ? { ...s, ...p } : s));
  };

  return (
    <div className="space-y-3">
      <PageIntro
        title="B2C customers"
        subtitle="Consumer accounts, loyalty status, lifetime value and booking history."
        actions={<ExportBtn onClick={() => downloadCsv("BooyahGo_customers.csv", ["ID", "Name", "Email", "Country", "Joined", "Bookings", "Spend", "Points", "Tier", "Status"], list.map((c) => [c.id, c.name, c.email, c.country, c.joined, c.bookings, c.spend, c.points, c.tier, c.status]))} />}
      />
      <KpiGrid
        cols={4}
        items={[
          { label: "Customers", value: "27,026", trend: "9.4%", icon: <Users />, spark: [20, 21, 22, 23, 24, 25, 26, 27] },
          { label: "New (30d)", value: "1,524", trend: "12%", icon: <UserPlus />, spark: [80, 92, 88, 110, 104, 120, 131, 140], chart: "bar" },
          { label: "Repeat customers", value: "38%", trend: "2 pts", icon: <Repeat />, note: "2+ bookings" },
          { label: "Avg. lifetime value", value: usd(rows.reduce((s, c) => s + c.spend, 0) / rows.length), icon: <Wallet />, note: "Per customer" },
        ]}
      />

      <Panel flush style={enter(4)}>
        <Toolbar className="pt-4">
          <SearchBox value={q} onChange={setQ} placeholder="Search name, email or customer ID…" className="flex-1" />
          <MiniSelect label="Tier" value={tier} onChange={setTier} options={[{ value: "all", label: "All tiers" }, ...tiers.map((t) => ({ value: t, label: t }))]} />
          <MiniSelect label="Status" value={status} onChange={setStatus} options={[{ value: "all", label: "Any status" }, { value: "Active", label: "Active" }, { value: "Blocked", label: "Blocked" }]} />
        </Toolbar>
        <DataTable
          rows={list}
          rowKey={(c) => c.id}
          onRowClick={setSel}
          pageSize={10}
          minWidth={960}
          columns={[
            { key: "n", header: "Customer", render: (c) => <span className="flex items-center gap-2.5"><Avatar initials={c.initials} highlight={c.tier === "Platinum"} /><span><b className="block">{c.name}</b><span className="text-[11px] text-muted-foreground">{c.email}</span></span></span>, sort: (c) => c.name },
            { key: "co", header: "Country", render: (c) => c.country },
            { key: "j", header: "Joined", render: (c) => <span className="text-secondary-foreground">{c.joined}</span>, sort: (c) => c.joined },
            { key: "b", header: "Bookings", render: (c) => c.bookings, sort: (c) => c.bookings },
            { key: "s", header: "Spend", render: (c) => <b>{usd(c.spend)}</b>, sort: (c) => c.spend },
            { key: "p", header: "Go-Points", render: (c) => c.points.toLocaleString(), sort: (c) => c.points },
            { key: "t", header: "Tier", render: (c) => <Pill tone={tierTone[c.tier]} dot={false}>{c.tier}</Pill> },
            { key: "st", header: "Status", render: (c) => <Status value={c.status} /> },
          ]}
        />
      </Panel>

      <Drawer
        open={!!sel}
        onClose={() => setSel(null)}
        title={sel?.name ?? ""}
        sub={sel ? `${sel.id} · member since ${sel.joined}` : ""}
        footer={
          sel ? (
            <>
              {sel.status === "Active" ? (
                <Btn variant="danger" icon={<Ban />} onClick={() => { setCust(sel.id, { status: "Blocked" }); toast(`${sel.name} blocked from booking.`); }}>Block</Btn>
              ) : (
                <Btn icon={<ShieldCheck />} onClick={() => { setCust(sel.id, { status: "Active" }); toast(`${sel.name} unblocked.`); }}>Unblock</Btn>
              )}
              <Btn icon={<Coins />} onClick={() => { setCust(sel.id, { points: sel.points + 500 }); toast(`500 goodwill points added to ${sel.name}.`); }}>+500 pts</Btn>
              <Btn variant="primary" icon={<Mail />} onClick={() => toast(`Email composer opened for ${sel.email}.`)}>Email</Btn>
            </>
          ) : null
        }
      >
        {sel ? (
          <div className="space-y-5">
            <div className="grid grid-cols-3 gap-2">
              {[["Bookings", String(sel.bookings)], ["Spend", usd(sel.spend)], ["Points", sel.points.toLocaleString()]].map(([k, v]) => (
                <div key={k} className="rounded-xl bg-surface p-3"><p className="text-[11px] text-muted-foreground">{k}</p><p className="text-[16px] font-extrabold">{v}</p></div>
              ))}
            </div>
            <section>
              <KV k="Email" v={sel.email} />
              <KV k="Country" v={sel.country} />
              <KV k="Tier" v={<Pill tone={tierTone[sel.tier]} dot={false}>{sel.tier}</Pill>} />
              <KV k="Preferred channel" v={sel.channel} />
              <KV k="Status" v={<Status value={sel.status} />} />
            </section>
            <section>
              <p className="eyebrow mb-2 text-muted-foreground">Recent bookings</p>
              <ul className="space-y-2">
                {bookings.filter((b) => b.customerId === sel.id).slice(0, 5).map((b) => (
                  <li key={b.ref} className="flex items-center justify-between rounded-xl border border-border px-3 py-2.5 text-[12.5px]">
                    <span className="min-w-0"><span className="block font-mono font-semibold text-brand">{b.ref}</span><span className="block truncate text-muted-foreground">{b.item}</span></span>
                    <span className="text-right"><b className="block">{usd(b.total)}</b><Status value={b.status} /></span>
                  </li>
                ))}
                {bookings.every((b) => b.customerId !== sel.id) ? <li className="text-[12.5px] text-muted-foreground">No bookings in the current sample.</li> : null}
              </ul>
            </section>
          </div>
        ) : null}
      </Drawer>
    </div>
  );
}
