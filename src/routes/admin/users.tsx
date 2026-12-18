import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { KeyRound, Lock, Plus, ShieldCheck, UserCog, UserPlus, Users } from "lucide-react";
import { useToast } from "@/components/admin/AdminShell";
import {
  Avatar,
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
  Status,
  Toggle,
  enter,
} from "@/components/admin/kit";
import { adminUsers, permissionAreas, roles as seedRoles, type Role } from "@/data/admin";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/admin/users")({
  head: () => ({ meta: [{ title: "Users & Roles | BooyahGo Admin" }] }),
  component: UsersPage,
});

type Lvl = "none" | "view" | "edit";
const next: Record<Lvl, Lvl> = { none: "view", view: "edit", edit: "none" };

function UsersPage() {
  const toast = useToast();
  const [users, setUsers] = useState(adminUsers);
  const [roles, setRoles] = useState<Role[]>(seedRoles);
  const [roleId, setRoleId] = useState(seedRoles[1]!.id);
  const [invite, setInvite] = useState(false);
  const [draft, setDraft] = useState({ name: "", email: "", role: seedRoles[1]!.name });
  const [enforceMfa, setEnforceMfa] = useState(true);
  const [ipAllow, setIpAllow] = useState(false);

  const role = roles.find((r) => r.id === roleId)!;
  const cycle = (area: string) => {
    if (role.name === "Super Admin") return toast("Super Admin always has full access.");
    setRoles((rs) => rs.map((r) => (r.id === roleId ? { ...r, perms: { ...r.perms, [area]: next[(r.perms[area] ?? "none") as Lvl] } } : r)));
  };

  return (
    <div className="space-y-3">
      <PageIntro
        title={<>Users <em className="text-lime-500">&amp; Roles</em></>}
        subtitle="Admin team accounts, role-based permissions and sign-in security."
        actions={<Btn variant="primary" icon={<UserPlus />} onClick={() => setInvite(true)}>Invite admin</Btn>}
      />
      <KpiGrid
        cols={4}
        items={[
          { label: "Admin users", value: String(users.length), icon: <Users />, note: `${users.filter((u) => u.status === "Active").length} active` },
          { label: "Roles", value: String(roles.length), icon: <UserCog />, note: "Custom permission sets" },
          { label: "MFA coverage", value: `${Math.round((users.filter((u) => u.mfa).length / users.length) * 100)}%`, icon: <KeyRound />, note: "Users with 2-step sign-in" },
          { label: "Sessions now", value: "3", icon: <Lock />, note: "Across 2 countries" },
        ]}
      />

      <div className="grid grid-cols-1 gap-3 lg:grid-cols-12">
        <Panel title="Team" icon={<Users />} className="lg:col-span-12" style={enter(4)} flush>
          <DataTable
            rows={users}
            rowKey={(u) => u.id}
            minWidth={820}
            columns={[
              { key: "n", header: "User", render: (u) => <span className="flex items-center gap-2.5"><Avatar initials={u.initials} highlight={u.role === "Super Admin"} /><span><b className="block">{u.name}</b><span className="text-[11px] text-muted-foreground">{u.email}</span></span></span> },
              {
                key: "r",
                header: "Role",
                render: (u) => (
                  <select
                    aria-label={`Role for ${u.name}`}
                    value={u.role}
                    onChange={(e) => { setUsers((us) => us.map((x) => (x.id === u.id ? { ...x, role: e.target.value } : x))); toast(`${u.name} is now ${e.target.value}.`); }}
                    className="h-8 rounded-lg border border-border bg-card px-2 text-[12.5px] font-semibold"
                  >
                    {roles.map((r) => <option key={r.id}>{r.name}</option>)}
                  </select>
                ),
              },
              { key: "m", header: "MFA", render: (u) => <Pill tone={u.mfa ? "success" : "warning"} dot={false}>{u.mfa ? "Enabled" : "Not set up"}</Pill> },
              { key: "l", header: "Last active", render: (u) => <span className="text-secondary-foreground">{u.lastActive}</span> },
              { key: "s", header: "Status", render: (u) => <Status value={u.status} /> },
              { key: "a", header: "Access", render: (u) => <Toggle size="sm" label={`Access for ${u.name}`} checked={u.status === "Active"} onChange={(v) => { if (u.id === "U1") return toast("You can't suspend your own account."); setUsers((us) => us.map((x) => (x.id === u.id ? { ...x, status: v ? "Active" : "Suspended" } : x))); toast(`${u.name} ${v ? "reactivated" : "suspended"}.`); }} /> },
              { key: "x", header: "", render: (u) => <Btn variant="ghost" onClick={() => toast(`Password reset link sent to ${u.email}.`)}>Reset password</Btn> },
            ]}
          />
        </Panel>

        <Panel title="Roles" icon={<UserCog />} className="lg:col-span-4" style={enter(5)}>
          <ul className="space-y-2">
            {roles.map((r) => (
              <li key={r.id}>
                <button onClick={() => setRoleId(r.id)} className={cn("w-full rounded-xl border p-3 text-left transition-colors", r.id === roleId ? "border-brand bg-brand-50" : "border-border hover:bg-surface")}>
                  <span className="flex items-center justify-between"><b className="text-[13.5px]">{r.name}</b><span className="text-[11.5px] text-muted-foreground">{users.filter((u) => u.role === r.name).length || r.users} users</span></span>
                  <span className="mt-0.5 block text-[12px] text-muted-foreground">{r.description}</span>
                </button>
              </li>
            ))}
          </ul>
          <Btn className="mt-3 w-full" icon={<Plus />} onClick={() => { const id = `R${roles.length + 1}`; setRoles((rs) => [...rs, { id, name: `Custom role ${rs.length + 1}`, description: "New role — set permissions", users: 0, perms: Object.fromEntries(permissionAreas.map((a) => [a, "none"])) }]); setRoleId(id); }}>New role</Btn>
        </Panel>

        <Panel
          title={`Permissions · ${role.name}`}
          icon={<ShieldCheck />}
          className="lg:col-span-8"
          style={enter(6)}
          action={<Btn variant="primary" onClick={() => toast(`Permissions for ${role.name} saved.`)}>Save</Btn>}
        >
          <p className="mb-3 text-[12px] text-muted-foreground">Click a module to cycle: No access → View → Edit.</p>
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 xl:grid-cols-3">
            {permissionAreas.map((a) => {
              const lvl = (role.perms[a] ?? "none") as Lvl;
              return (
                <button key={a} onClick={() => cycle(a)} className="flex items-center justify-between rounded-xl border border-border px-3 py-2.5 text-left transition-colors hover:border-brand-200">
                  <span className="text-[13px] font-semibold">{a}</span>
                  <Pill tone={lvl === "edit" ? "brand" : lvl === "view" ? "info" : "neutral"} dot={false}>{lvl === "edit" ? "Edit" : lvl === "view" ? "View" : "No access"}</Pill>
                </button>
              );
            })}
          </div>
          <div className="mt-5 grid grid-cols-1 gap-2 sm:grid-cols-2">
            <div className="flex items-center justify-between rounded-xl border border-border p-3">
              <span><b className="block text-[13px]">Enforce MFA for all admins</b><span className="text-[11.5px] text-muted-foreground">Authenticator app or passkey</span></span>
              <Toggle size="sm" label="Enforce MFA" checked={enforceMfa} onChange={(v) => { setEnforceMfa(v); toast(`MFA ${v ? "required" : "optional"} for admins.`); }} />
            </div>
            <div className="flex items-center justify-between rounded-xl border border-border p-3">
              <span><b className="block text-[13px]">Office IP allow-list</b><span className="text-[11.5px] text-muted-foreground">Block admin sign-in elsewhere</span></span>
              <Toggle size="sm" label="IP allow-list" checked={ipAllow} onChange={(v) => { setIpAllow(v); toast(`IP allow-list ${v ? "on" : "off"}.`); }} />
            </div>
          </div>
        </Panel>
      </div>

      <Modal
        open={invite}
        onClose={() => setInvite(false)}
        title="Invite admin"
        sub="They'll get an email to set a password and MFA."
        footer={
          <>
            <Btn onClick={() => setInvite(false)}>Cancel</Btn>
            <Btn
              variant="primary"
              disabled={!draft.name || !draft.email.includes("@")}
              onClick={() => {
                const initials = draft.name.split(" ").map((p) => p[0]).join("").slice(0, 2).toUpperCase();
                setUsers((us) => [...us, { id: `U${us.length + 1}`, name: draft.name, initials, email: draft.email, role: draft.role, lastActive: "Invited", mfa: false, status: "Pending" }]);
                toast(`Invitation sent to ${draft.email}.`);
                setInvite(false);
                setDraft({ name: "", email: "", role: seedRoles[1]!.name });
              }}
            >
              Send invite
            </Btn>
          </>
        }
      >
        <div className="grid grid-cols-1 gap-4">
          <FieldRow label="Full name"><In value={draft.name} onChange={(e) => setDraft({ ...draft, name: e.target.value })} /></FieldRow>
          <FieldRow label="Work email"><In type="email" value={draft.email} onChange={(e) => setDraft({ ...draft, email: e.target.value })} /></FieldRow>
          <FieldRow label="Role"><Sel value={draft.role} onChange={(e) => setDraft({ ...draft, role: e.target.value })}>{roles.map((r) => <option key={r.id}>{r.name}</option>)}</Sel></FieldRow>
        </div>
      </Modal>
    </div>
  );
}
