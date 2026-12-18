import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Award, Coins, Crown, Gift, Minus, Plus, Sparkles, Star, Users, Zap } from "lucide-react";
import { useToast } from "@/components/admin/AdminShell";
import {
  Btn,
  DataTable,
  FieldRow,
  In,
  KpiGrid,
  Modal,
  PageIntro,
  Panel,
  Pill,
  Sel,
  SectionLabel,
  Status,
  Toggle,
  enter,
} from "@/components/admin/kit";
import { customers, earnRules as seedRules, redemptions, rewardTiers, rewardsCatalog as seedCatalog } from "@/data/admin";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/admin/rewards")({
  head: () => ({ meta: [{ title: "Rewards & Loyalty | BooyahGo Admin" }] }),
  component: RewardsPage,
});

function RewardsPage() {
  const toast = useToast();
  const [rules, setRules] = useState(seedRules);
  const [catalog, setCatalog] = useState(seedCatalog);
  const [pointValue, setPointValue] = useState(0.01);
  const [adjust, setAdjust] = useState(false);
  const [adj, setAdj] = useState({ customer: customers[0]!.id, points: 500, mode: "add" as "add" | "deduct", reason: "Goodwill gesture" });
  const [newReward, setNewReward] = useState(false);
  const [rw, setRw] = useState({ name: "", points: 3000, stock: "Unlimited" });

  const totalMembers = rewardTiers.reduce((s, t) => s + t.members, 0);

  return (
    <div className="space-y-3">
      <PageIntro
        title={<>Rewards <em className="text-lime-500">&amp; Loyalty</em></>}
        subtitle="BooyahGo Go-Points: tiers, earning rules, reward catalogue and member balances."
        actions={
          <>
            <Btn icon={<Coins />} onClick={() => setAdjust(true)}>Adjust points</Btn>
            <Btn variant="primary" icon={<Plus />} onClick={() => setNewReward(true)}>New reward</Btn>
          </>
        }
      />
      <KpiGrid
        cols={4}
        items={[
          { label: "Loyalty members", value: totalMembers.toLocaleString(), trend: "8.2%", icon: <Users />, spark: [20, 21, 22, 23, 24, 25, 26, 27] },
          { label: "Points issued (MTD)", value: "4.8M", trend: "12%", icon: <Coins />, spark: [3, 3.4, 3.2, 3.9, 4.1, 4.4, 4.6, 4.8], chart: "bar" },
          { label: "Points redeemed (MTD)", value: "1.9M", trend: "6%", icon: <Gift />, note: `≈ USD ${(1_900_000 * pointValue).toLocaleString()} liability cleared` },
          { label: "Outstanding liability", value: `USD ${(31_200_000 * pointValue).toLocaleString()}`, icon: <Award />, note: "31.2M unredeemed points" },
        ]}
      />

      <div className="grid grid-cols-1 gap-3 lg:grid-cols-12">
        <SectionLabel>Tiers</SectionLabel>
        {rewardTiers.map((t, i) => (
          <div
            key={t.tier}
            className={cn("rounded-[16px] border p-5 fade-up lift lg:col-span-3", t.tier === "Platinum" ? "border-transparent bg-brand text-white" : "border-border bg-card")}
            style={enter(4 + i)}
          >
            <div className="flex items-center justify-between">
              <span className={cn("flex size-9 items-center justify-center rounded-xl", t.tier === "Platinum" ? "bg-white/15 text-lime-300" : t.color)}>
                {t.tier === "Platinum" ? <Crown className="size-4" /> : t.tier === "Gold" ? <Star className="size-4" /> : <Award className="size-4" />}
              </span>
              <span className={cn("text-[12px] font-semibold", t.tier === "Platinum" ? "text-white/60" : "text-muted-foreground")}>{t.members.toLocaleString()} members</span>
            </div>
            <p className="mt-3 font-display text-[20px]">{t.tier}</p>
            <p className={cn("text-[12.5px]", t.tier === "Platinum" ? "text-white/70" : "text-secondary-foreground")}>
              From USD {t.min.toLocaleString()} / yr · earns <b>{t.earn}×</b>
            </p>
            <ul className="mt-3 space-y-1.5 text-[12.5px]">
              {t.perks.map((p) => (
                <li key={p} className="flex items-start gap-2"><Sparkles className={cn("mt-0.5 size-3.5 shrink-0", t.tier === "Platinum" ? "text-lime-300" : "text-lime-500")} />{p}</li>
              ))}
            </ul>
            <span className={cn("mt-4 block h-1.5 overflow-hidden rounded-full", t.tier === "Platinum" ? "bg-white/15" : "bg-muted")}>
              <span className={cn("block h-full rounded-full", t.tier === "Platinum" ? "bg-lime-300" : "bg-brand")} style={{ width: `${(t.members / totalMembers) * 100}%` }} />
            </span>
          </div>
        ))}

        <SectionLabel>Programme rules</SectionLabel>
        <Panel title="Earning rules" icon={<Zap />} className="lg:col-span-7" style={enter(9)} flush>
          <DataTable
            rows={rules}
            rowKey={(r) => r.id}
            minWidth={560}
            columns={[
              { key: "n", header: "Rule", render: (r) => <b>{r.name}</b> },
              { key: "t", header: "Trigger", render: (r) => <span className="text-secondary-foreground">{r.trigger}</span> },
              { key: "p", header: "Points", render: (r) => <Pill tone="brand" dot={false}>{r.points}</Pill> },
              { key: "a", header: "Active", render: (r) => <Toggle size="sm" label={`Toggle ${r.name}`} checked={r.active} onChange={(v) => { setRules((rs) => rs.map((x) => (x.id === r.id ? { ...x, active: v } : x))); toast(`${r.name} ${v ? "enabled" : "disabled"}.`); }} /> },
            ]}
          />
        </Panel>
        <Panel title="Programme settings" icon={<Coins />} className="lg:col-span-5" style={enter(10)}>
          <div className="space-y-4">
            <FieldRow label="Value of 1 point (USD)" hint={`100 points = USD ${(100 * pointValue).toFixed(2)}`}>
              <In type="number" step={0.001} min={0} value={pointValue} onChange={(e) => setPointValue(Number(e.target.value))} />
            </FieldRow>
            <FieldRow label="Points expiry"><Sel defaultValue="24"><option value="12">12 months of inactivity</option><option value="24">24 months of inactivity</option><option value="0">Never expire</option></Sel></FieldRow>
            <FieldRow label="Max. % of booking payable with points"><Sel defaultValue="50"><option>25</option><option>50</option><option>100</option></Sel></FieldRow>
            <Btn variant="primary" onClick={() => toast("Programme settings saved.")}>Save settings</Btn>
          </div>
        </Panel>

        <SectionLabel>Catalogue & redemptions</SectionLabel>
        <Panel title="Reward catalogue" icon={<Gift />} className="lg:col-span-6" style={enter(11)} flush>
          <DataTable
            rows={catalog}
            rowKey={(r) => r.id}
            minWidth={520}
            columns={[
              { key: "n", header: "Reward", render: (r) => <b>{r.name}</b> },
              { key: "p", header: "Points", render: (r) => r.points.toLocaleString(), sort: (r) => r.points },
              { key: "s", header: "Stock", render: (r) => <span className="text-secondary-foreground">{r.stock}</span> },
              { key: "r", header: "Redeemed", render: (r) => r.redeemed.toLocaleString(), sort: (r) => r.redeemed },
              { key: "a", header: "Live", render: (r) => <Toggle size="sm" label={`Toggle ${r.name}`} checked={r.active} onChange={(v) => { setCatalog((cs) => cs.map((x) => (x.id === r.id ? { ...x, active: v } : x))); toast(`${r.name} ${v ? "published" : "hidden"}.`); }} /> },
            ]}
          />
        </Panel>
        <Panel title="Recent redemptions" icon={<Award />} className="lg:col-span-6" style={enter(12)} flush>
          <DataTable
            rows={redemptions}
            rowKey={(r) => r.id}
            minWidth={520}
            columns={[
              { key: "c", header: "Member", render: (r) => <span><b className="block">{r.customer}</b><span className="text-[11px] text-muted-foreground">{r.id} · {r.date}</span></span> },
              { key: "r", header: "Reward", render: (r) => r.reward },
              { key: "p", header: "Points", render: (r) => r.points.toLocaleString() },
              { key: "s", header: "Status", render: (r) => <Status value={r.status} /> },
            ]}
          />
        </Panel>
      </div>

      <Modal
        open={adjust}
        onClose={() => setAdjust(false)}
        title="Adjust member points"
        sub="Every adjustment is written to the audit log."
        footer={
          <>
            <Btn onClick={() => setAdjust(false)}>Cancel</Btn>
            <Btn variant="primary" onClick={() => { const c = customers.find((x) => x.id === adj.customer); toast(`${adj.mode === "add" ? "Added" : "Deducted"} ${adj.points.toLocaleString()} pts ${adj.mode === "add" ? "to" : "from"} ${c?.name ?? adj.customer}.`); setAdjust(false); }}>Apply adjustment</Btn>
          </>
        }
      >
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <FieldRow label="Member" className="sm:col-span-2">
            <Sel value={adj.customer} onChange={(e) => setAdj({ ...adj, customer: e.target.value })}>
              {customers.slice(0, 20).map((c) => <option key={c.id} value={c.id}>{c.name} — {c.id} ({c.points.toLocaleString()} pts)</option>)}
            </Sel>
          </FieldRow>
          <FieldRow label="Action">
            <span className="flex gap-2">
              <Btn variant={adj.mode === "add" ? "primary" : "outline"} icon={<Plus />} onClick={() => setAdj({ ...adj, mode: "add" })}>Add</Btn>
              <Btn variant={adj.mode === "deduct" ? "primary" : "outline"} icon={<Minus />} onClick={() => setAdj({ ...adj, mode: "deduct" })}>Deduct</Btn>
            </span>
          </FieldRow>
          <FieldRow label="Points"><In type="number" min={1} value={adj.points} onChange={(e) => setAdj({ ...adj, points: Number(e.target.value) })} /></FieldRow>
          <FieldRow label="Reason" className="sm:col-span-2"><In value={adj.reason} onChange={(e) => setAdj({ ...adj, reason: e.target.value })} /></FieldRow>
        </div>
      </Modal>

      <Modal
        open={newReward}
        onClose={() => setNewReward(false)}
        title="New reward"
        footer={
          <>
            <Btn onClick={() => setNewReward(false)}>Cancel</Btn>
            <Btn variant="primary" disabled={!rw.name} onClick={() => { setCatalog((cs) => [...cs, { id: `RW-${cs.length + 1}`, name: rw.name, points: rw.points, stock: rw.stock, redeemed: 0, active: true }]); toast(`Reward "${rw.name}" added.`); setNewReward(false); setRw({ name: "", points: 3000, stock: "Unlimited" }); }}>Add reward</Btn>
          </>
        }
      >
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <FieldRow label="Reward name" className="sm:col-span-2"><In value={rw.name} onChange={(e) => setRw({ ...rw, name: e.target.value })} placeholder="e.g. Free dhow cruise" /></FieldRow>
          <FieldRow label="Points cost"><In type="number" min={1} value={rw.points} onChange={(e) => setRw({ ...rw, points: Number(e.target.value) })} /></FieldRow>
          <FieldRow label="Stock"><In value={rw.stock} onChange={(e) => setRw({ ...rw, stock: e.target.value })} /></FieldRow>
        </div>
      </Modal>
    </div>
  );
}
