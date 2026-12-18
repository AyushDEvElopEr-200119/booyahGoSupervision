import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import {
  Bell,
  CheckCheck,
  ChevronRight,
  Filter,
  HandCoins,
  Plane,
  Building2,
  FileText,
  Info,
  CheckCircle2,
  Lock,
  Search,
  Trash2,
  ArrowRight,
  ExternalLink,
  ShieldCheck,
  TicketCheck,
  TramFront,
  Bus,
  Car,
  MoreHorizontal,
  Hotel,
  Calendar,
  X,
} from "lucide-react";
import { Logo } from "@/components/brand/Logo";
import { NotificationDropdown } from "@/components/layout/NotificationDropdown";
import { UserProfileMenu } from "@/components/layout/UserProfileMenu";
import { AppShell, PageHeader } from "@/components/layout/AppShell";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/notifications")({
  head: () => ({
    meta: [
      { title: "Notifications | BooyahGo — Corporate Business Travel" },
      {
        name: "description",
        content: "Stay updated on your flight schedules, approval requests, hotel confirmations, and corporate policy changes.",
      },
    ],
  }),
  component: NotificationsCenterPage,
});

type NotificationCategory = "all" | "travel" | "approvals" | "policy" | "system";

interface FullNotificationItem {
  id: string;
  category: "travel" | "approvals" | "policy" | "system";
  title: string;
  message: string;
  time: string;
  group: "Today" | "Yesterday" | "Earlier This Week";
  unread: boolean;
  iconBg: string;
  iconColor: string;
  icon: typeof Bell;
  actionLabel?: string;
  link?: string;
  details?: {
    description: string;
    referenceCode?: string;
    actionType?: string;
    date?: string;
  };
}

const initialAllNotifications: FullNotificationItem[] = [
  {
    id: "notif-1",
    category: "approvals",
    title: "Approval Required",
    message: "Your flight booking TG264876 to Bangalore requires manager sign-off because it exceeds the standard domestic budget limit.",
    time: "10 mins ago",
    group: "Today",
    unread: true,
    iconBg: "bg-warning-bg",
    iconColor: "text-warning",
    icon: HandCoins,
    actionLabel: "Review Booking",
    link: "/trips",
    details: {
      description: "Flight reservation for MCT → BLR on 03 Dec 2026 with Air India AI972 ($680). Awaiting approval from Finance Manager.",
      referenceCode: "TG264876",
      date: "03 Dec 2026",
    },
  },
  {
    id: "notif-2",
    category: "travel",
    title: "Flight Schedule Change",
    message: "Your flight to Dubai (Oman Air WY611) has been rescheduled by 15 minutes. Check updated boarding schedule.",
    time: "1 hour ago",
    group: "Today",
    unread: true,
    iconBg: "bg-cobalt-50",
    iconColor: "text-cobalt",
    icon: Plane,
    actionLabel: "View Itinerary",
    link: "/trips",
    details: {
      description: "Departure updated from 09:45 AM to 10:00 AM from Muscat International Airport (MCT) Terminal 1, Gate B14.",
      referenceCode: "TG264875",
      date: "12 Nov 2026",
    },
  },
  {
    id: "notif-3",
    category: "travel",
    title: "Hotel Booking Confirmed",
    message: "Your corporate hotel reservation at Rove Downtown Dubai has been confirmed with complimentary breakfast and free cancellation.",
    time: "3 hours ago",
    group: "Today",
    unread: false,
    iconBg: "bg-success-bg",
    iconColor: "text-success-text",
    icon: Building2,
    actionLabel: "View Voucher",
    link: "/trips",
    details: {
      description: "Check-in: 12 Nov 2026, 2:00 PM. Room: Rover King Room (City View). Confirmation Voucher Code: RD-998241.",
      referenceCode: "RD-998241",
      date: "12 Nov – 15 Nov 2026",
    },
  },
  {
    id: "notif-4",
    category: "policy",
    title: "Travel Policy Reminder",
    message: "Advance booking is required for international travel. Please book international sectors at least 14 days in advance.",
    time: "1 day ago",
    group: "Yesterday",
    unread: false,
    iconBg: "bg-lime-50",
    iconColor: "text-lime-700",
    icon: FileText,
    actionLabel: "Read Policy",
    link: "/policies",
    details: {
      description: "Bookings created under 7 days before departure now require automated VP approval per Q4 2026 corporate travel policy.",
      referenceCode: "POL-ADV-26",
    },
  },
  {
    id: "notif-5",
    category: "policy",
    title: "New Corporate Hotel Rates Effective",
    message: "New negotiated partner rates for Taj MG Road and Hilton London have been loaded into your corporate booking engine.",
    time: "2 days ago",
    group: "Earlier This Week",
    unread: false,
    iconBg: "bg-muted",
    iconColor: "text-secondary-foreground",
    icon: Info,
    actionLabel: "Explore Hotels",
    link: "/hotels",
    details: {
      description: "Save up to 25% on standard flexible rates with executive lounge access included for business travellers.",
      referenceCode: "CORP-HTL-2026",
    },
  },
  {
    id: "notif-6",
    category: "system",
    title: "Two-Factor Authentication Confirmed",
    message: "A new secure sign-in session was recognized from Windows PC in Muscat, Oman.",
    time: "4 days ago",
    group: "Earlier This Week",
    unread: false,
    iconBg: "bg-surface",
    iconColor: "text-secondary-foreground",
    icon: Lock,
    actionLabel: "Security Settings",
    link: "/profile",
    details: {
      description: "IP: 195.144.20.12, Muscat, Oman. Device: Windows PC (Chrome 128.0).",
      referenceCode: "SEC-LOG-891",
    },
  },
];

export function NotificationsCenterPage() {
  const [activeTab, setActiveTab] = useState<NotificationCategory>("all");
  const [notifications, setNotifications] = useState<FullNotificationItem[]>(initialAllNotifications);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedNotif, setSelectedNotif] = useState<FullNotificationItem | null>(null);
  const [onlyUnread, setOnlyUnread] = useState(false);
  const navigate = useNavigate();

  // Counts
  const unreadCount = notifications.filter((n) => n.unread).length;
  const travelCount = notifications.filter((n) => n.category === "travel").length;
  const approvalsCount = notifications.filter((n) => n.category === "approvals").length;
  const policyCount = notifications.filter((n) => n.category === "policy").length;
  const systemCount = notifications.filter((n) => n.category === "system").length;

  // Filtered
  const filtered = notifications.filter((n) => {
    const matchesTab = activeTab === "all" || n.category === activeTab;
    const matchesSearch =
      n.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      n.message.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesUnread = !onlyUnread || n.unread;
    return matchesTab && matchesSearch && matchesUnread;
  });

  // Group by timeline
  const groups: ("Today" | "Yesterday" | "Earlier This Week")[] = [
    "Today",
    "Yesterday",
    "Earlier This Week",
  ];

  const markAllAsRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, unread: false })));
  };

  const markItemAsRead = (id: string) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, unread: false } : n)),
    );
  };

  const deleteNotification = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setNotifications((prev) => prev.filter((n) => n.id !== id));
  };

  return (
    <AppShell active="notifications">
      {/* 2. MAIN NOTIFICATIONS CENTER */}
      <div className="max-w-[1080px]">
        {/* Title & Controls Bar */}
        <div className="flex flex-col gap-5 pt-4 pb-6 md:flex-row md:items-end md:justify-between">
          <div>
            <div className="flex flex-wrap items-center gap-3">
              <h1 className="font-display text-[24px] leading-tight text-ink sm:text-[26px]">
                Notifications <em className="text-ink">Center</em>
              </h1>
              {unreadCount > 0 && (
                <span className="flex items-center justify-center rounded-full bg-lime-400 px-2.5 py-1 text-[12px] font-extrabold text-ink">
                  {unreadCount} Unread
                </span>
              )}
            </div>
            <p className="mt-1 text-[14px] text-secondary-foreground">
              Stay updated on flight changes, approvals, vouchers, and corporate policies.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {/* Mark All As Read */}
            {unreadCount > 0 && (
              <button
                onClick={markAllAsRead}
                className="inline-flex items-center gap-1.5 rounded-full border border-border bg-white px-4 py-2 text-[13px] font-semibold text-ink transition-all hover:border-brand active:scale-98 cursor-pointer"
              >
                <CheckCheck className="size-4" />
                <span>Mark all as read</span>
              </button>
            )}

            {/* Unread Only Toggle */}
            <button
              onClick={() => setOnlyUnread(!onlyUnread)}
              className={cn(
                "inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-[13px] font-semibold transition-all cursor-pointer",
                onlyUnread
                  ? "bg-brand text-white shadow-xs"
                  : "bg-white border border-border text-secondary-foreground hover:border-brand hover:text-ink",
              )}
            >
              <Filter className="size-3.5" />
              <span>{onlyUnread ? "Showing Unread" : "Filter Unread"}</span>
            </button>
          </div>
        </div>

        {/* Search & Category Tabs Bar */}
        <div className="mt-6 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          {/* Category Tabs */}
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
            <button
              onClick={() => setActiveTab("all")}
              className={cn(
                "rounded-full px-4 py-2 text-[13px] transition-all cursor-pointer whitespace-nowrap",
                activeTab === "all"
                  ? "border border-brand bg-brand font-semibold text-white"
                  : "bg-white border border-border font-medium text-secondary-foreground hover:border-brand hover:text-ink",
              )}
            >
              All ({notifications.length})
            </button>

            <button
              onClick={() => setActiveTab("travel")}
              className={cn(
                "rounded-full px-4 py-2 text-[13px] transition-all cursor-pointer whitespace-nowrap",
                activeTab === "travel"
                  ? "border border-brand bg-brand font-semibold text-white"
                  : "bg-white border border-border font-medium text-secondary-foreground hover:border-brand hover:text-ink",
              )}
            >
              Travel ({travelCount})
            </button>

            <button
              onClick={() => setActiveTab("approvals")}
              className={cn(
                "rounded-full px-4 py-2 text-[13px] transition-all cursor-pointer whitespace-nowrap",
                activeTab === "approvals"
                  ? "border border-brand bg-brand font-semibold text-white"
                  : "bg-white border border-border font-medium text-secondary-foreground hover:border-brand hover:text-ink",
              )}
            >
              Approvals ({approvalsCount})
            </button>

            <button
              onClick={() => setActiveTab("policy")}
              className={cn(
                "rounded-full px-4 py-2 text-[13px] transition-all cursor-pointer whitespace-nowrap",
                activeTab === "policy"
                  ? "border border-brand bg-brand font-semibold text-white"
                  : "bg-white border border-border font-medium text-secondary-foreground hover:border-brand hover:text-ink",
              )}
            >
              Policy ({policyCount})
            </button>

            <button
              onClick={() => setActiveTab("system")}
              className={cn(
                "rounded-full px-4 py-2 text-[13px] transition-all cursor-pointer whitespace-nowrap",
                activeTab === "system"
                  ? "border border-brand bg-brand font-semibold text-white"
                  : "bg-white border border-border font-medium text-secondary-foreground hover:border-brand hover:text-ink",
              )}
            >
              System ({systemCount})
            </button>
          </div>

          {/* Quick Search */}
          <div className="relative w-full md:w-[260px]">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search notifications..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full rounded-full border border-border bg-white py-2.5 pr-4 pl-9 text-[13.5px] font-medium text-ink outline-none placeholder:text-muted-foreground focus:border-brand focus:shadow-[0_0_0_4px_rgba(232,180,74,0.45)]"
            />
          </div>
        </div>

        {/* 3. GROUPED NOTIFICATIONS LIST */}
        <div className="mt-6 space-y-7">
          {filtered.length === 0 ? (
            <div className="rounded-[16px] border border-dashed border-border bg-white p-12 text-center">
              <Bell className="mx-auto size-10 text-muted-foreground" />
              <h3 className="mt-3 font-display text-[24px] text-ink">No notifications found</h3>
              <p className="mt-1 text-[13.5px] text-secondary-foreground">
                {onlyUnread
                  ? "You have no unread notifications right now."
                  : "Try clearing your search query or switching tabs."}
              </p>
            </div>
          ) : (
            groups.map((grp) => {
              const grpItems = filtered.filter((item) => item.group === grp);
              if (grpItems.length === 0) return null;

              return (
                <div key={grp} className="space-y-3">
                  {/* Group Header */}
                  <h3 className="eyebrow flex items-center gap-3 px-1 text-muted-foreground after:h-px after:flex-1 after:bg-border">
                    {grp}
                  </h3>

                  {/* Group Items Card */}
                  <div className="overflow-hidden rounded-[16px] border border-border bg-white divide-y divide-dashed divide-border">
                    {grpItems.map((item) => {
                      const ItemIcon = item.icon;
                      return (
                        <div
                          key={item.id}
                          onClick={() => {
                            markItemAsRead(item.id);
                            setSelectedNotif(item);
                          }}
                          className={cn(
                            "group flex items-start gap-4 p-4 sm:p-5 transition-all duration-200 hover:bg-surface cursor-pointer",
                            item.unread && "bg-surface",
                          )}
                        >
                          {/* Circular Icon */}
                          <div
                            className={cn(
                              "flex size-11 shrink-0 items-center justify-center rounded-full transition-transform group-hover:scale-108",
                              item.iconBg,
                              item.iconColor,
                            )}
                          >
                            <ItemIcon className={cn("size-5.5", item.id === "notif-2" && "-rotate-45")} />
                          </div>

                          {/* Message Body */}
                          <div className="flex-1 min-w-0 pr-2">
                            <div className="flex items-baseline gap-2">
                              <h4 className="text-[15px] sm:text-[15.5px] font-bold text-ink transition-colors truncate">
                                {item.title}
                              </h4>
                              {item.unread && (
                                <span className="size-2 shrink-0 rounded-full bg-lime-500 ring-2 ring-lime-100" />
                              )}
                            </div>
                            <p className="mt-1 text-[13px] sm:text-[13.5px] text-secondary-foreground leading-relaxed">
                              {item.message}
                            </p>

                            {/* Direct Action Link if any */}
                            {item.actionLabel && (
                              <div className="mt-2.5">
                                <span className="inline-flex items-center gap-1 text-[12.5px] font-bold text-ink underline decoration-lime-500 decoration-2 underline-offset-4">
                                  <span>{item.actionLabel}</span>
                                  <ArrowRight className="size-3 transition-transform group-hover:translate-x-0.5" />
                                </span>
                              </div>
                            )}
                          </div>

                          {/* Meta & Delete Button */}
                          <div className="flex flex-col items-end gap-2 shrink-0 pt-0.5">
                            <span className="text-[12px] text-muted-foreground whitespace-nowrap">
                              {item.time}
                            </span>
                            <div className="flex items-center gap-2">
                              <button
                                onClick={(e) => deleteNotification(item.id, e)}
                                title="Dismiss notification"
                                className="opacity-0 group-hover:opacity-100 p-1 rounded-lg text-muted-foreground hover:bg-muted hover:text-destructive transition-all"
                              >
                                <Trash2 className="size-3.5" />
                              </button>
                              <ChevronRight className="size-4 text-muted-foreground group-hover:text-ink group-hover:translate-x-0.5 transition-all" />
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>

      {/* 4. MODAL: DETAILED NOTIFICATION VIEWER */}
      {selectedNotif && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-ink/60 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="relative w-full max-w-lg rounded-[18px] bg-white p-6 sm:p-7 shadow-float animate-in zoom-in-95 duration-200">
            <button
              onClick={() => setSelectedNotif(null)}
              className="absolute top-5 right-5 flex size-8 items-center justify-center rounded-full bg-muted text-secondary-foreground hover:bg-brand hover:text-white transition-colors"
            >
              <X className="size-4" />
            </button>

            {/* Header */}
            <div className="flex items-center gap-3.5 pb-4 border-b border-border">
              <div
                className={cn(
                  "flex size-12 shrink-0 items-center justify-center rounded-2xl",
                  selectedNotif.iconBg,
                  selectedNotif.iconColor,
                )}
              >
                <selectedNotif.icon className="size-6" />
              </div>
              <div>
                <h3 className="font-display text-[22px] leading-none text-ink">{selectedNotif.title}</h3>
                <span className="text-[12.5px] text-muted-foreground">{selectedNotif.time}</span>
              </div>
            </div>

            {/* Body */}
            <div className="mt-5 space-y-4 text-[13.5px]">
              <p className="leading-relaxed text-secondary-foreground">{selectedNotif.message}</p>

              {selectedNotif.details && (
                <div className="rounded-xl bg-surface p-4 border border-border space-y-2">
                  <span className="text-[11.5px] font-bold uppercase tracking-wider text-lime-800 block">
                    Event Particulars
                  </span>
                  <p className="text-ink font-medium leading-relaxed">
                    {selectedNotif.details.description}
                  </p>
                  {selectedNotif.details.referenceCode && (
                    <div className="pt-1 text-[12px] text-secondary-foreground">
                      Reference Code: <strong className="text-ink">{selectedNotif.details.referenceCode}</strong>
                    </div>
                  )}
                </div>
              )}

              {/* Actions */}
              <div className="pt-2 flex gap-3">
                <button
                  onClick={() => setSelectedNotif(null)}
                  className="flex-1 rounded-full border border-border bg-white py-2.5 font-semibold text-ink hover:border-brand transition-colors"
                >
                  Dismiss
                </button>
                {selectedNotif.link && (
                  <button
                    onClick={() => {
                      const dest = selectedNotif.link;
                      setSelectedNotif(null);
                      navigate({ to: dest as any });
                    }}
                    className="flex-1 rounded-full bg-brand py-2.5 font-semibold text-white shadow-xs hover:bg-brand-2 transition-colors inline-flex items-center justify-center gap-1.5"
                  >
                    <span>{selectedNotif.actionLabel || "View Page"}</span>
                    <ArrowRight className="size-4" />
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </AppShell>
  );
}

