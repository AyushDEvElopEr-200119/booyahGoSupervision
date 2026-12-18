import { useEffect, useState, type ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import {
  BarChart3,
  Bell,
  Briefcase,
  Building2,
  Bus,
  Car,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
  CircleCheckBig,
  CircleHelp,
  House,
  Menu,
  MoreHorizontal,
  Plane,
  Plus,
  Search,
  ShieldCheck,
  TramFront,
  User,
  X,
} from "lucide-react";
import { Logo } from "@/components/brand/Logo";
import { NotificationDropdown } from "@/components/layout/NotificationDropdown";
import { UserProfileMenu } from "@/components/layout/UserProfileMenu";
import { cn } from "@/lib/utils";

export type NavKey =
  | "dashboard"
  | "flights"
  | "hotels"
  | "trips"
  | "approvals"
  | "policies"
  | "reports"
  | "notifications"
  | "profile";

export type ServiceTab = "flight" | "hotel" | "train" | "bus" | "car" | "more";

type NavItem = { key: NavKey; label: string; icon: typeof Plane; to: string; badge?: string };

const groups: { title: string; items: NavItem[] }[] = [
  {
    title: "Overview",
    items: [
      { key: "dashboard", label: "Dashboard", icon: House, to: "/dashboard" },
      { key: "reports", label: "Reports", icon: BarChart3, to: "/reports" },
    ],
  },
  {
    title: "Booking",
    items: [
      { key: "flights", label: "Flights", icon: Plane, to: "/flights" },
      { key: "hotels", label: "Hotels", icon: Building2, to: "/hotels" },
      { key: "trips", label: "My Trips", icon: Briefcase, to: "/trips" },
    ],
  },
  {
    title: "Management",
    items: [
      { key: "approvals", label: "Approvals", icon: CircleCheckBig, to: "/approvals", badge: "3" },
      { key: "policies", label: "Travel Policy", icon: ShieldCheck, to: "/policies" },
    ],
  },
  {
    title: "Account",
    items: [
      { key: "notifications", label: "Notifications", icon: Bell, to: "/notifications", badge: "2" },
      { key: "profile", label: "My Profile", icon: User, to: "/profile" },
    ],
  },
];

const crumbs: Record<NavKey, [string, string]> = {
  dashboard: ["Overview", "Dashboard"],
  reports: ["Overview", "Reports"],
  flights: ["Booking", "Flights"],
  hotels: ["Booking", "Hotels"],
  trips: ["Booking", "My Trips"],
  approvals: ["Management", "Approvals"],
  policies: ["Management", "Travel Policy"],
  notifications: ["Account", "Notifications"],
  profile: ["Account", "My Profile"],
};

export const serviceTabs: { key: ServiceTab; label: string; icon: typeof Plane; to?: string }[] = [
  { key: "flight", label: "Flight", icon: Plane, to: "/flights" },
  { key: "hotel", label: "Hotel", icon: Building2, to: "/hotels" },
  { key: "train", label: "Train", icon: TramFront },
  { key: "bus", label: "Bus", icon: Bus },
  { key: "car", label: "Car", icon: Car },
  { key: "more", label: "More", icon: MoreHorizontal },
];

const linkSearch = (to: string) => (to === "/dashboard" ? { variant: "A" } : {}) as any;

/* ------------------------------------------------------------------ Sidebar */

function Sidebar({
  active,
  collapsed,
  onToggle,
  onNavigate,
}: {
  active?: NavKey | undefined;
  collapsed: boolean;
  onToggle?: (() => void) | undefined;
  onNavigate?: (() => void) | undefined;
}) {
  return (
    <div className="flex h-full flex-col border-r border-border bg-card">
      <div className={cn("flex h-16 shrink-0 items-center border-b border-border", collapsed ? "justify-center px-2" : "px-5")}>
        <Link to="/dashboard" search={{ variant: "A" }} onClick={onNavigate} aria-label="TravGenie home">
          {collapsed ? (
            <span className="flex size-9 items-center justify-center rounded-lg bg-gradient-to-br from-brand to-lime-400 font-display text-[17px] text-white">
              B
            </span>
          ) : (
            <Logo width={112} />
          )}
        </Link>
      </div>

      <div className={cn("shrink-0 pt-4", collapsed ? "px-3" : "px-4")}>
        <Link
          to="/flights"
          onClick={onNavigate}
          title="New booking"
          className={cn(
            "flex h-10 items-center justify-center gap-2 rounded-lg bg-brand text-[13.5px] font-semibold text-white shadow-[0_6px_14px_-6px_rgba(20,20,20,0.6)] transition-colors hover:bg-brand-2",
            collapsed ? "w-10" : "w-full",
          )}
        >
          <Plus className="size-4" />
          {collapsed ? null : "New booking"}
        </Link>
      </div>

      <nav className="no-scrollbar flex-1 space-y-5 overflow-y-auto px-3 py-5">
        {groups.map((group) => (
          <div key={group.title}>
            {collapsed ? (
              <span className="mx-auto mb-2 block h-px w-6 bg-border" />
            ) : (
              <p className="px-3 pb-1.5 text-[11px] font-semibold tracking-[0.06em] text-muted-foreground uppercase">
                {group.title}
              </p>
            )}
            <ul className="space-y-0.5">
              {group.items.map((item) => {
                const isActive = item.key === active;
                return (
                  <li key={item.key}>
                    <Link
                      to={item.to}
                      search={linkSearch(item.to)}
                      onClick={onNavigate}
                      title={collapsed ? item.label : undefined}
                      aria-current={isActive ? "page" : undefined}
                      className={cn(
                        "relative flex h-10 items-center gap-3 rounded-lg text-[13.5px] font-medium transition-colors",
                        collapsed ? "justify-center px-0" : "px-3",
                        isActive
                          ? "bg-brand-50 font-semibold text-ink [&_svg]:text-lime-500"
                          : "text-secondary-foreground hover:bg-surface hover:text-ink",
                      )}
                    >
                      {isActive && !collapsed ? (
                        <span className="absolute top-2 bottom-2 -left-3 w-[3px] rounded-r-full bg-lime-400" />
                      ) : null}
                      <item.icon className="size-[17px] shrink-0" />
                      {collapsed ? null : <span className="flex-1 truncate">{item.label}</span>}
                      {item.badge ? (
                        <span
                          className={cn(
                            "flex items-center justify-center rounded-full bg-coral font-bold text-white",
                            collapsed
                              ? "absolute top-1 right-1.5 size-4 text-[9.5px]"
                              : "h-5 min-w-5 px-1.5 text-[11px]",
                          )}
                        >
                          {item.badge}
                        </span>
                      ) : null}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </nav>

      {collapsed ? null : (
        <div className="mx-3 mb-3 rounded-xl border border-border bg-surface p-3.5">
          <p className="text-[12px] font-medium text-muted-foreground">Organisation</p>
          <p className="mt-0.5 text-[13.5px] font-semibold text-ink">DCB Bank</p>
          <div className="mt-2.5 flex items-center justify-between text-[11.5px] text-secondary-foreground">
            <span>Annual budget used</span>
            <span className="font-semibold text-ink">31%</span>
          </div>
          <span className="mt-1.5 block h-1.5 overflow-hidden rounded-full bg-muted">
            <span className="block h-full w-[31%] rounded-full bg-lime-400" />
          </span>
        </div>
      )}

      {onToggle ? (
        <button
          onClick={onToggle}
          aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
          className={cn(
            "flex h-11 shrink-0 items-center gap-2 border-t border-border text-[12.5px] font-medium text-muted-foreground transition-colors hover:text-ink",
            collapsed ? "justify-center" : "px-5",
          )}
        >
          {collapsed ? <ChevronsRight className="size-4" /> : <ChevronsLeft className="size-4" />}
          {collapsed ? null : "Collapse"}
        </button>
      ) : null}
    </div>
  );
}

/* ------------------------------------------------------------------- TopBar */

function TopBar({
  active,
  user,
  service,
  onMenu,
}: {
  active?: NavKey | undefined;
  user?: { initials: string; name: string } | undefined;
  service?: ServiceTab | undefined;
  onMenu: () => void;
}) {
  const [section, page] = active ? crumbs[active] : ["Workspace", "Home"];
  return (
    <header className="not-print sticky top-0 z-30 border-b border-border bg-card/90 backdrop-blur-xl">
      <div className="flex h-16 items-center gap-3 px-4 lg:px-6">
        <button
          onClick={onMenu}
          aria-label="Open menu"
          className="flex size-9 items-center justify-center rounded-lg border border-border lg:hidden"
        >
          <Menu className="size-[18px]" />
        </button>

        <nav aria-label="Breadcrumb" className="flex min-w-0 items-center gap-1.5 text-[13.5px]">
          <span className="hidden text-muted-foreground sm:inline">{section}</span>
          <ChevronRight className="hidden size-3.5 text-muted-foreground sm:block" />
          <span className="truncate font-semibold text-ink">{page}</span>
        </nav>

        <div className="ml-auto flex shrink-0 items-center gap-1.5">
          <label className="hidden h-9 w-[280px] items-center gap-2 rounded-lg border border-border bg-surface px-3 transition-[border-color,box-shadow,background-color] focus-within:border-brand focus-within:bg-card focus-within:shadow-[0_0_0_4px_rgba(26,176,236,0.28)] md:flex">
            <Search className="size-4 shrink-0 text-muted-foreground" />
            <input
              aria-label="Search trips, bookings, travellers"
              placeholder="Search trips, bookings, travellers…"
              className="h-full w-full bg-transparent text-[13px] outline-none placeholder:text-muted-foreground"
            />
            <kbd className="rounded border border-border bg-card px-1.5 text-[10.5px] font-semibold text-muted-foreground">
              Ctrl K
            </kbd>
          </label>
          <button
            title="Help"
            aria-label="Help"
            className="hidden size-9 items-center justify-center rounded-lg text-secondary-foreground transition-colors hover:bg-surface hover:text-ink sm:flex"
          >
            <CircleHelp className="size-[18px]" />
          </button>
          <NotificationDropdown />
          {user ? <UserProfileMenu user={user} /> : <UserProfileMenu />}
        </div>
      </div>

      {service ? (
        <div className="no-scrollbar flex items-center gap-1 overflow-x-auto border-t border-border px-4 lg:px-6">
          {serviceTabs.map((tab) => {
            const isActive = tab.key === service;
            const cls = cn(
              "relative flex h-11 shrink-0 items-center gap-2 px-3 text-[13.5px] font-medium transition-colors",
              isActive ? "text-brand" : tab.to ? "text-secondary-foreground hover:text-ink" : "text-muted-foreground",
            );
            const content = (
              <>
                <tab.icon className="size-[15px]" />
                {tab.label}
                {!tab.to ? (
                  <span className="rounded bg-muted px-1 text-[10px] font-semibold text-muted-foreground">Soon</span>
                ) : null}
                {isActive ? <span className="absolute inset-x-2 bottom-0 h-[2px] rounded-t-full bg-lime-400" /> : null}
              </>
            );
            return tab.to ? (
              <Link key={tab.key} to={tab.to} className={cls}>
                {content}
              </Link>
            ) : (
              <button key={tab.key} className={cls} disabled>
                {content}
              </button>
            );
          })}
        </div>
      ) : null}
    </header>
  );
}

/* ------------------------------------------------------------------- Shell */

const COLLAPSE_KEY = "tg.sidebar.collapsed";

export function AppShell({
  active,
  service,
  user,
  children,
  className,
}: {
  active?: NavKey;
  service?: ServiceTab | undefined;
  user?: { initials: string; name: string } | undefined;
  search?: boolean | undefined;
  children: ReactNode;
  className?: string;
}) {
  const [open, setOpen] = useState(false);
  const [collapsed, setCollapsed] = useState(false);

  useEffect(() => {
    setCollapsed(window.localStorage.getItem(COLLAPSE_KEY) === "1");
  }, []);

  const toggle = () => {
    setCollapsed((c) => {
      window.localStorage.setItem(COLLAPSE_KEY, c ? "0" : "1");
      return !c;
    });
  };

  return (
    <div
      className={cn(
        "min-h-screen bg-canvas transition-[padding] duration-200",
        collapsed ? "lg:pl-[72px]" : "lg:pl-[248px]",
      )}
    >
      <aside
        className={cn(
          "not-print fixed inset-y-0 left-0 z-40 hidden transition-[width] duration-200 lg:block",
          collapsed ? "w-[72px]" : "w-[248px]",
        )}
      >
        <Sidebar active={active} collapsed={collapsed} onToggle={toggle} />
      </aside>

      {open ? (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-ink/30 backdrop-blur-sm" onClick={() => setOpen(false)} />
          <div className="absolute inset-y-0 left-0 w-[264px] shadow-float animate-in slide-in-from-left-6 duration-200">
            <Sidebar active={active} collapsed={false} onNavigate={() => setOpen(false)} />
            <button
              onClick={() => setOpen(false)}
              aria-label="Close menu"
              className="absolute top-4 -right-12 flex size-9 items-center justify-center rounded-lg bg-card"
            >
              <X className="size-4" />
            </button>
          </div>
        </div>
      ) : null}

      <div className="min-w-0">
        <TopBar active={active} user={user} service={service} onMenu={() => setOpen(true)} />
        <main className={cn("mx-auto w-full max-w-[1480px] px-4 pt-6 pb-12 lg:px-6", className)}>{children}</main>
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------- PageHeader */

export function PageHeader({
  title,
  subtitle,
  actions,
  className,
}: {
  eyebrow?: string;
  title: ReactNode;
  subtitle?: ReactNode;
  actions?: ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("mb-5 flex flex-wrap items-end justify-between gap-4", className)}>
      <div className="min-w-0">
        <h1 className="font-display text-[24px] leading-tight text-ink sm:text-[26px]">{title}</h1>
        {subtitle ? <p className="mt-1 text-[14px] text-secondary-foreground">{subtitle}</p> : null}
      </div>
      {actions ? <div className="flex flex-wrap items-center gap-2">{actions}</div> : null}
    </div>
  );
}
