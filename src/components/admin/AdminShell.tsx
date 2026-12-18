import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { Link, useRouterState } from "@tanstack/react-router";
import {
  Activity,
  ArrowLeftRight,
  BadgePercent,
  BarChart3,
  Boxes,
  Building2,
  CalendarRange,
  ChevronDown,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
  CircleHelp,
  Gift,
  HeartPulse,
  House,
  Map,
  Menu,
  Network,
  PenLine,
  Percent,
  ScrollText,
  Search,
  Settings,
  ShieldCheck,
  Sparkles,
  Ticket,
  Truck,
  UserCog,
  Users,
  X,
  XCircle,
} from "lucide-react";
import { Logo } from "@/components/brand/Logo";
import { NotificationDropdown } from "@/components/layout/NotificationDropdown";
import { UserProfileMenu } from "@/components/layout/UserProfileMenu";
import { cn } from "@/lib/utils";

/* ------------------------------------------------------------------ nav config */

type Icon = typeof House;
type NavLeaf = { label: string; to: string; icon: Icon; badge?: string };
type NavItem = NavLeaf & { children?: NavLeaf[] };
type NavGroup = { title: string; items: NavItem[] };

export const adminNav: NavGroup[] = [
  {
    title: "Overview",
    items: [
      { label: "Dashboard", to: "/admin", icon: House },
      { label: "B2C Reports", to: "/admin/reports", icon: BarChart3 },
    ],
  },
  {
    title: "Bookings",
    items: [
      { label: "All Bookings", to: "/admin/bookings", icon: Ticket },
      { label: "Cancellations", to: "/admin/cancellations", icon: XCircle, badge: "6" },
      { label: "Amendments", to: "/admin/amendments", icon: PenLine, badge: "4" },
      { label: "Itinerary Builder", to: "/admin/itinerary-builder", icon: Map },
    ],
  },
  {
    title: "Catalog & Supply",
    items: [
      {
        label: "Inventory",
        to: "/admin/inventory",
        icon: Boxes,
        children: [
          { label: "Hotels", to: "/admin/inventory/hotels", icon: Building2 },
          { label: "Activities", to: "/admin/inventory/activities", icon: Sparkles },
        ],
      },
      { label: "Suppliers", to: "/admin/suppliers", icon: Truck },
      {
        label: "API Hub",
        to: "/admin/api-hub",
        icon: Network,
        children: [
          { label: "Hub Overview", to: "/admin/api-hub", icon: Network },
          { label: "Hotel APIs", to: "/admin/api-hub/hotels", icon: Building2 },
          { label: "Activity APIs", to: "/admin/api-hub/activities", icon: Sparkles },
        ],
      },
    ],
  },
  {
    title: "Revenue",
    items: [
      { label: "Markups", to: "/admin/markups", icon: Percent },
      { label: "Discounts & Coupons", to: "/admin/discounts", icon: BadgePercent },
      { label: "Rewards & Loyalty", to: "/admin/rewards", icon: Gift },
    ],
  },
  {
    title: "Customers",
    items: [{ label: "B2C Customers", to: "/admin/customers", icon: Users }],
  },
  {
    title: "System",
    items: [
      { label: "Logs", to: "/admin/logs", icon: ScrollText },
      { label: "System Health", to: "/admin/health", icon: HeartPulse },
      { label: "Users & Roles", to: "/admin/users", icon: UserCog },
      { label: "Settings", to: "/admin/settings", icon: Settings },
    ],
  },
];

const norm = (p: string) => (p.length > 1 ? p.replace(/\/+$/, "") : p);

function findCrumb(path: string): [string, string] {
  for (const g of adminNav) {
    for (const item of g.items) {
      for (const c of item.children ?? []) if (norm(c.to) === path) return [item.label, c.label];
      if (norm(item.to) === path) return [g.title, item.label];
    }
  }
  return ["Admin", "Overview"];
}

/* ------------------------------------------------------------------ toast ctx */

type ToastFn = (msg: string) => void;
const ToastCtx = createContext<ToastFn>(() => {});
export const useToast = () => useContext(ToastCtx);

/* ------------------------------------------------------------------ sidebar */

function Sidebar({
  path,
  collapsed,
  onToggle,
  onNavigate,
}: {
  path: string;
  collapsed: boolean;
  onToggle?: (() => void) | undefined;
  onNavigate?: (() => void) | undefined;
}) {
  const initiallyOpen = adminNav
    .flatMap((g) => g.items)
    .filter((i) => i.children && path.startsWith(norm(i.to)))
    .map((i) => i.label);
  const [open, setOpen] = useState<string[]>(initiallyOpen);
  const toggleGroup = (label: string) =>
    setOpen((o) => (o.includes(label) ? o.filter((x) => x !== label) : [...o, label]));

  const itemCls = (isActive: boolean) =>
    cn(
      "relative flex h-10 w-full items-center gap-3 rounded-lg text-[13.5px] font-medium transition-colors",
      collapsed ? "justify-center px-0" : "px-3",
      isActive
        ? "bg-brand-50 font-semibold text-ink [&_svg]:text-lime-500"
        : "text-secondary-foreground hover:bg-surface hover:text-ink",
    );

  const badgeEl = (badge?: string) =>
    badge ? (
      <span
        className={cn(
          "flex items-center justify-center rounded-full bg-coral font-bold text-white",
          collapsed ? "absolute top-1 right-1.5 size-4 text-[9.5px]" : "h-5 min-w-5 px-1.5 text-[11px]",
        )}
      >
        {badge}
      </span>
    ) : null;

  return (
    <div className="flex h-full flex-col border-r border-border bg-card">
      <div className={cn("flex h-16 shrink-0 items-center border-b border-border", collapsed ? "justify-center px-2" : "px-5")}>
        <Link to={"/admin" as any} onClick={onNavigate} aria-label="BooyahGo admin home" className="flex items-center gap-2">
          {collapsed ? (
            <span className="flex size-9 items-center justify-center rounded-lg bg-gradient-to-br from-brand to-lime-400 font-display text-[17px] text-white">
              B
            </span>
          ) : (
            <>
              <Logo width={104} />
              <span className="rounded-md bg-brand-50 px-1.5 py-0.5 text-[10px] font-bold tracking-[0.06em] text-brand uppercase">
                Admin
              </span>
            </>
          )}
        </Link>
      </div>

      <div className={cn("shrink-0 pt-4", collapsed ? "px-3" : "px-4")}>
        <Link
          to={"/admin/itinerary-builder" as any}
          onClick={onNavigate}
          title="Build itinerary"
          className={cn(
            "flex h-10 items-center justify-center gap-2 rounded-lg bg-brand text-[13.5px] font-semibold text-white shadow-[0_6px_14px_-6px_rgba(20,20,20,0.6)] transition-colors hover:bg-brand-2",
            collapsed ? "w-10" : "w-full",
          )}
        >
          <CalendarRange className="size-4" />
          {collapsed ? null : "Build itinerary"}
        </Link>
      </div>

      <nav className="no-scrollbar flex-1 space-y-5 overflow-y-auto px-3 py-5">
        {adminNav.map((group) => (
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
                if (item.children && !collapsed) {
                  const isOpen = open.includes(item.label);
                  const childActive = item.children.some((c) => norm(c.to) === path);
                  return (
                    <li key={item.label}>
                      <button
                        onClick={() => toggleGroup(item.label)}
                        aria-expanded={isOpen}
                        className={cn(itemCls(false), childActive && "font-semibold text-ink")}
                      >
                        <item.icon className={cn("size-[17px] shrink-0", childActive && "text-lime-500")} />
                        <span className="flex-1 truncate text-left">{item.label}</span>
                        <ChevronDown className={cn("size-4 transition-transform duration-200", isOpen && "rotate-180")} />
                      </button>
                      {isOpen ? (
                        <ul className="relative mt-0.5 ml-[21px] space-y-0.5 border-l border-border pl-3">
                          {item.children.map((c) => {
                            const isActive = norm(c.to) === path;
                            return (
                              <li key={c.to}>
                                <Link
                                  to={c.to as any}
                                  onClick={onNavigate}
                                  aria-current={isActive ? "page" : undefined}
                                  className={cn(
                                    "flex h-9 items-center gap-2.5 rounded-lg px-3 text-[13px] font-medium transition-colors",
                                    isActive
                                      ? "bg-brand-50 font-semibold text-ink [&_svg]:text-lime-500"
                                      : "text-secondary-foreground hover:bg-surface hover:text-ink",
                                  )}
                                >
                                  <c.icon className="size-[15px] shrink-0" />
                                  <span className="truncate">{c.label}</span>
                                </Link>
                              </li>
                            );
                          })}
                        </ul>
                      ) : null}
                    </li>
                  );
                }
                const target = item.children ? item.children[0]!.to : item.to;
                const isActive = item.children ? path.startsWith(norm(item.to)) : norm(item.to) === path;
                return (
                  <li key={item.label}>
                    <Link
                      to={target as any}
                      onClick={onNavigate}
                      title={collapsed ? item.label : undefined}
                      aria-current={isActive ? "page" : undefined}
                      className={itemCls(isActive)}
                    >
                      {isActive && !collapsed ? (
                        <span className="absolute top-2 bottom-2 -left-3 w-[3px] rounded-r-full bg-lime-400" />
                      ) : null}
                      <item.icon className="size-[17px] shrink-0" />
                      {collapsed ? null : <span className="flex-1 truncate">{item.label}</span>}
                      {badgeEl(item.badge)}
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
          <div className="flex items-center justify-between">
            <p className="text-[12px] font-medium text-muted-foreground">System status</p>
            <span className="flex items-center gap-1.5 text-[11px] font-semibold text-success-text">
              <span className="size-1.5 animate-pulse rounded-full bg-success" /> Operational
            </span>
          </div>
          <div className="mt-2.5 flex items-center justify-between text-[11.5px] text-secondary-foreground">
            <span>API uptime (30d)</span>
            <span className="font-semibold text-ink">99.94%</span>
          </div>
          <span className="mt-1.5 block h-1.5 overflow-hidden rounded-full bg-muted">
            <span className="block h-full w-[99%] rounded-full bg-lime-400" />
          </span>
          <Link
            to={"/dashboard" as any}
            search={{ variant: "A" } as any}
            onClick={onNavigate}
            className="mt-3 flex items-center gap-1.5 text-[12px] font-semibold text-brand hover:underline"
          >
            <ArrowLeftRight className="size-3.5" /> Switch to traveller app
          </Link>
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

/* ------------------------------------------------------------------ top bar */

function TopBar({ path, onMenu }: { path: string; onMenu: () => void }) {
  const [section, page] = findCrumb(path);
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
          <span className="hidden items-center gap-1.5 text-muted-foreground sm:flex">
            <ShieldCheck className="size-3.5 text-lime-500" /> Admin
          </span>
          <ChevronRight className="hidden size-3.5 text-muted-foreground sm:block" />
          <span className="hidden text-muted-foreground sm:inline">{section}</span>
          <ChevronRight className="hidden size-3.5 text-muted-foreground sm:block" />
          <span className="truncate font-semibold text-ink">{page}</span>
        </nav>

        <div className="ml-auto flex shrink-0 items-center gap-1.5">
          <label className="hidden h-9 w-[280px] items-center gap-2 rounded-lg border border-border bg-surface px-3 transition-[border-color,box-shadow,background-color] focus-within:border-brand focus-within:bg-card focus-within:shadow-[0_0_0_4px_rgba(26,176,236,0.28)] md:flex">
            <Search className="size-4 shrink-0 text-muted-foreground" />
            <input
              aria-label="Search bookings, customers, suppliers"
              placeholder="Search bookings, customers, suppliers…"
              className="h-full w-full bg-transparent text-[13px] outline-none placeholder:text-muted-foreground"
            />
            <kbd className="rounded border border-border bg-card px-1.5 text-[10.5px] font-semibold text-muted-foreground">
              Ctrl K
            </kbd>
          </label>
          <Link
            to={"/admin/health" as any}
            title="System health"
            aria-label="System health"
            className="hidden size-9 items-center justify-center rounded-lg text-secondary-foreground transition-colors hover:bg-surface hover:text-ink sm:flex"
          >
            <Activity className="size-[18px]" />
          </Link>
          <button
            title="Help"
            aria-label="Help"
            className="hidden size-9 items-center justify-center rounded-lg text-secondary-foreground transition-colors hover:bg-surface hover:text-ink sm:flex"
          >
            <CircleHelp className="size-[18px]" />
          </button>
          <NotificationDropdown />
          <UserProfileMenu
            user={{ initials: "AR", name: "Ayush", empId: "SUPER ADMIN", email: "ayush@booyahgo.com" }}
          />
        </div>
      </div>
    </header>
  );
}

/* ------------------------------------------------------------------ shell */

const COLLAPSE_KEY = "bg.admin.sidebar.collapsed";

export function AdminShell({ children, className }: { children: ReactNode; className?: string }) {
  const path = norm(useRouterState({ select: (s) => s.location.pathname }));
  const [open, setOpen] = useState(false);
  const [collapsed, setCollapsed] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    setCollapsed(window.localStorage.getItem(COLLAPSE_KEY) === "1");
  }, []);

  const notify = useCallback<ToastFn>((msg) => {
    setToast(msg);
    window.setTimeout(() => setToast((t) => (t === msg ? null : t)), 3200);
  }, []);

  const toggle = () =>
    setCollapsed((c) => {
      window.localStorage.setItem(COLLAPSE_KEY, c ? "0" : "1");
      return !c;
    });

  return (
    <ToastCtx.Provider value={notify}>
      <div className={cn("min-h-screen bg-canvas transition-[padding] duration-200", collapsed ? "lg:pl-[72px]" : "lg:pl-[248px]")}>
        <aside
          className={cn(
            "not-print fixed inset-y-0 left-0 z-40 hidden transition-[width] duration-200 lg:block",
            collapsed ? "w-[72px]" : "w-[248px]",
          )}
        >
          <Sidebar path={path} collapsed={collapsed} onToggle={toggle} />
        </aside>

        {open ? (
          <div className="fixed inset-0 z-50 lg:hidden">
            <div className="absolute inset-0 bg-ink/30 backdrop-blur-sm" onClick={() => setOpen(false)} />
            <div className="absolute inset-y-0 left-0 w-[264px] shadow-float animate-in slide-in-from-left-6 duration-200">
              <Sidebar path={path} collapsed={false} onNavigate={() => setOpen(false)} />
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
          <TopBar path={path} onMenu={() => setOpen(true)} />
          <main className={cn("mx-auto w-full max-w-[1480px] px-4 pt-6 pb-12 lg:px-6", className)}>{children}</main>
        </div>

        {toast && typeof document !== "undefined"
          ? createPortal(
              <div className="fixed right-6 bottom-6 z-[70] flex items-center gap-3 rounded-2xl bg-brand px-5 py-3.5 text-white shadow-float animate-in slide-in-from-bottom-5 duration-300">
                <Sparkles className="size-4 text-lime-400" />
                <span className="text-[13.5px] font-medium">{toast}</span>
              </div>,
              document.body,
            )
          : null}
      </div>
    </ToastCtx.Provider>
  );
}
