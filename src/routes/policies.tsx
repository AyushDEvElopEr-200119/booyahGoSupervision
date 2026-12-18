import { createFileRoute, Link } from "@tanstack/react-router";
import { useState, type ReactNode } from "react";
import {
  Plane,
  Building2,
  Armchair,
  Coins,
  CalendarClock,
  Globe,
  ArrowRight,
  ShieldCheck,
  TicketCheck,
  FileText,
  Edit3,
  X,
  AlertCircle,
  Hotel,
  TramFront,
  Bus,
  MoreHorizontal,
  CheckCircle2,
} from "lucide-react";
import {
  ArrowUpRight,
  BadgeCheck,
  ChevronDown,
  Clock,
  Download,
  Gauge,
  Headphones,
  History,
  Info,
  Sparkles,
  TriangleAlert,
  UserCheck,
  Users,
  Wallet,
} from "lucide-react";
import corporatePolicyHero from "@/assets/corporate-policy-hero.jpg";
import { Logo } from "@/components/brand/Logo";
import { NotificationDropdown } from "@/components/layout/NotificationDropdown";
import { UserProfileMenu } from "@/components/layout/UserProfileMenu";
import { AppShell, PageHeader } from "@/components/layout/AppShell";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/policies")({
  head: () => ({
    meta: [
      { title: "Corporate Travel Policies | TravGenie" },
      {
        name: "description",
        content: "Guidelines for a compliant and cost-efficient corporate travel experience.",
      },
      { property: "og:title", content: "Corporate Travel Policies | TravGenie" },
      {
        property: "og:description",
        content: "Guidelines for a compliant and cost-efficient travel experience.",
      },
    ],
  }),
  component: PoliciesPage,
});

interface PolicyCardData {
  id: string;
  title: string;
  subtitle: string;
  icon: typeof Plane;
  details: {
    overview: string;
    rules: string[];
    limits: { label: string; value: string }[];
    approvalNeededFor: string[];
  };
}

const policyCards: PolicyCardData[] = [
  {
    id: "flight",
    title: "Flight Policy",
    subtitle: "Approved airlines, fare limits, cabin class and booking rules.",
    icon: Plane,
    details: {
      overview:
        "All corporate flight bookings must prioritize negotiated contracted partner carriers and Lowest Logical Fares (LLF) within policy tolerance.",
      rules: [
        "Contracted partner airlines (Emirates, Oman Air, Qatar Airways) should be selected first when available.",
        "Flights must be booked within ±2 hours of the requested departure time if a cheaper alternative is available.",
        "Direct flights are permitted if the fare is within 15% of the cheapest 1-stop option.",
        "Excess baggage allowance is covered up to 1 piece (23kg) for domestic and 2 pieces for international trips.",
      ],
      limits: [
        { label: "Domestic Flight Cap", value: "USD 250 / sector" },
        { label: "Regional Flight Cap", value: "USD 500 / sector" },
        { label: "International Flight Cap", value: "USD 1,200 / sector" },
      ],
      approvalNeededFor: [
        "Any booking exceeding the sector fare cap",
        "Flights booked less than 7 days prior to departure",
        "Upgrades to Business Class on flights under 6 hours duration",
      ],
    },
  },
  {
    id: "hotel",
    title: "Hotel Policy",
    subtitle: "Preferred hotels, rate limits and location guidelines.",
    icon: Building2,
    details: {
      overview:
        "Hotel accommodations must be selected from company-preferred properties within safe, business-ready districts with breakfast and flexible cancellation.",
      rules: [
        "Employees must choose from approved 3-star or 4-star corporate partner properties (e.g., Rove, Taj, Hilton, Hyatt).",
        "Hotel must be located within 15 km of the client office or conference venue.",
        "Complimentary high-speed WiFi and breakfast must be included in the room rate.",
        "Incidentals (minibar, laundry, room service) are reimbursed against original itemized tax receipts up to daily per-diem.",
      ],
      limits: [
        { label: "Tier 1 Cities (Dubai, London, NYC)", value: "Up to USD 280 / night" },
        { label: "Tier 2 Cities (Bangalore, Muscat)", value: "Up to USD 160 / night" },
        { label: "Standard Room Type", value: "Standard / Deluxe King" },
      ],
      approvalNeededFor: [
        "Nightly rates exceeding local city cap by more than 10%",
        "5-Star luxury properties without prior VP authorization",
        "Stays extending beyond the business event dates",
      ],
    },
  },
  {
    id: "class-wise",
    title: "Class-wise Policy",
    subtitle: "Economy by default. Business class with approval.",
    icon: Armchair,
    details: {
      overview:
        "Travel classes are structured by flight duration and executive banding to balance employee wellbeing and corporate budget efficiency.",
      rules: [
        "Economy Class is the standard booking tier for all domestic flights and short-haul flights under 6 hours.",
        "Premium Economy is permitted for non-stop flights exceeding 6 hours for Senior Managers and Directors.",
        "Business Class is automatically permitted for flights exceeding 8 continuous hours for VP level and above.",
        "Red-eye flights with same-day client meetings qualify for an automatic class upgrade review.",
      ],
      limits: [
        { label: "< 6 Hours Duration", value: "Economy Standard" },
        { label: "6 to 8 Hours Duration", value: "Premium Economy (Dir+)" },
        { label: "> 8 Hours Duration", value: "Business Class (VP+)" },
      ],
      approvalNeededFor: [
        "Business class requested by staff below Director grade",
        "First Class travel on any domestic or international sector",
      ],
    },
  },
  {
    id: "fare-restriction",
    title: "Fare Restriction",
    subtitle: "Book within approved fare limits.",
    icon: Coins,
    details: {
      overview:
        "Dynamic fare capping ensures tickets reflect fair market value while leveraging corporate discount codes and negotiated bulk tariffs.",
      rules: [
        "Travellers must select among the three lowest logical fares offered within the designated search window.",
        "Refundable or flexible ticket options are recommended for high-uncertainty client meetings.",
        "Non-refundable fares should be utilized for confirmed training and annual conferences.",
        "Ancillary add-ons (seat selection, fast track) are covered up to USD 40 per trip.",
      ],
      limits: [
        { label: "Lowest Logical Fare Window", value: "±2 Hours" },
        { label: "Fare Deviation Tolerance", value: "10% over LLF" },
        { label: "Seat Selection Allowance", value: "USD 40 max" },
      ],
      approvalNeededFor: [
        "Selecting a fare more than 15% above the lowest logical fare",
        "Purchasing unrestricted fully-flexible premium tickets",
      ],
    },
  },
  {
    id: "advance-booking",
    title: "Advance Booking",
    subtitle: "Bookings allowed up to 30 days in advance.",
    icon: CalendarClock,
    details: {
      overview:
        "Booking in advance unlocks substantial corporate savings and ensures hotel availability near key business districts.",
      rules: [
        "Domestic travel should ideally be booked at least 14 days prior to departure date.",
        "International travel should be booked at least 21 days in advance.",
        "Bookings can be made up to a maximum of 30 days in advance of the travel date.",
        "Late bookings (under 7 days) incur dynamic surcharge warnings and require immediate manager sign-off.",
      ],
      limits: [
        { label: "Recommended Lead Time", value: "14 – 21 Days" },
        { label: "Maximum Advance Window", value: "30 Days" },
        { label: "Urgent Threshold", value: "< 7 Days before travel" },
      ],
      approvalNeededFor: [
        "Bookings made within 72 hours of departure",
        "Reservations requested further than 30 days in advance",
      ],
    },
  },
  {
    id: "domestic-international",
    title: "Domestic / International",
    subtitle: "Policy varies by travel type and destination.",
    icon: Globe,
    details: {
      overview:
        "Rules, visa allowances, travel insurance, and per diem allowances vary depending on whether travel is within the home territory or abroad.",
      rules: [
        "Domestic travel does not require executive visa processing; automated e-receipts are accepted.",
        "International travel automatically activates CWS Group corporate health & medical travel insurance.",
        "Visa application fees, passport expediting, and required entry inoculations are 100% company reimbursed.",
        "International daily per diem covers meals and incidental local transport (taxis, metro).",
      ],
      limits: [
        { label: "Domestic Meal Per Diem", value: "USD 50 / day" },
        { label: "International Meal Per Diem", value: "USD 95 / day" },
        { label: "Medical Travel Insurance", value: "USD 500,000 Coverage" },
      ],
      approvalNeededFor: [
        "High-risk country destination travel (requires Security team sign-off)",
        "Extended international stays beyond 14 business days",
      ],
    },
  },
];

export function PoliciesPage() {
  const selectedCompany = "DCB Bank";
  const [activeModalPolicy, setActiveModalPolicy] = useState<PolicyCardData | null>(null);
  const [isPolicyChangeOpen, setIsPolicyChangeOpen] = useState(false);
  const [policyChangeSuccess, setPolicyChangeSuccess] = useState(false);
  const [isDownloading, setIsDownloading] = useState(false);
  const [group, setGroup] = useState<"all" | PolicyGroup>("all");

  const handleDownload = () => {
    setIsDownloading(true);
    setTimeout(() => {
      setIsDownloading(false);
      // Create a programmatic download for the policy document
      const element = document.createElement("a");
      const file = new Blob(
        [
          `TRAVGENIE CORPORATE TRAVEL POLICY\nCompany: ${selectedCompany}\nEffective Date: 2026\nCompliance Threshold: 92%\n\n1. Flight Policy: Contracted partners, Lowest Logical Fare, economy default.\n2. Hotel Policy: 3-4 star preferred properties, USD 280/night cap.\n3. Class-wise Policy: Economy < 6h, Business > 8h with VP approval.\n4. Advance Booking: Bookings up to 30 days in advance.`,
        ],
        { type: "text/plain" },
      );
      element.href = URL.createObjectURL(file);
      element.download = `${selectedCompany.replace(/\s+/g, "_")}_Travel_Policy.txt`;
      document.body.appendChild(element);
      element.click();
      document.body.removeChild(element);
    }, 600);
  };

  return (
    <AppShell active="policies">
      {/* ---------------------------------------------------------- header */}
      <header className="flex flex-wrap items-end justify-between gap-5 pt-2 fade-up">
        <div>
          <h1 className="font-display text-[24px] leading-tight text-ink sm:text-[26px]">
            Corporate Travel <em className="text-ink">Policies</em>
          </h1>
          <p className="mt-1 text-[14px] text-secondary-foreground">
            Guidelines for a compliant and cost-efficient travel experience.
          </p>
          <div className="mt-3 flex flex-wrap items-center gap-2 text-[11.5px] font-bold">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-brand px-2.5 py-1 text-white">
              <Building2 className="size-3 text-lime-400" /> {selectedCompany}
            </span>
            <span className="rounded-full border border-border bg-card px-2.5 py-1 text-secondary-foreground">
              Version 3.2
            </span>
            <span className="rounded-full border border-border bg-card px-2.5 py-1 text-secondary-foreground">
              Effective 01 Jan 2026
            </span>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={handleDownload}
            disabled={isDownloading}
            className="flex h-11 items-center gap-2 rounded-full border border-border bg-card px-4 text-[13px] font-bold transition-colors hover:border-brand disabled:opacity-50"
          >
            <Download className="size-4" /> {isDownloading ? "Downloading..." : "Download Policy"}
          </button>
          <button
            onClick={() => setIsPolicyChangeOpen(true)}
            className="flex h-11 items-center gap-2 rounded-full bg-brand px-5 text-[13px] font-bold text-white transition-colors hover:bg-brand-2"
          >
            <Edit3 className="size-4 text-lime-400" /> Request Policy Change
          </button>
        </div>
      </header>

      {/* ------------------------------------------------- compliance + glance */}
      <div className="mt-6 grid gap-3 lg:grid-cols-12">
        <ComplianceHero />
        <AtAGlance />
      </div>

      {/* ------------------------------------------------------- policy cards */}
      <SectionHead
        eyebrow="Policy Library"
        title="Six policies, one standard"
        action={
          <div className="flex gap-1 rounded-full bg-muted p-1 text-[12px] font-bold">
            {(
              [
                ["all", "All"],
                ["travel", "Travel"],
                ["stay", "Stay"],
                ["booking", "Booking rules"],
              ] as const
            ).map(([k, label]) => (
              <button
                key={k}
                onClick={() => setGroup(k)}
                className={cn(
                  "rounded-full px-3 py-1.5 whitespace-nowrap transition-colors",
                  group === k ? "bg-brand text-white" : "text-secondary-foreground hover:text-ink",
                )}
              >
                {label}
              </button>
            ))}
          </div>
        }
      />
      <div className="grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-3">
        {policyCards
          .filter((c) => group === "all" || policyGroups[c.id] === group)
          .map((card, idx) => (
            <PolicyCard
              key={card.id}
              card={card}
              index={policyCards.indexOf(card)}
              delay={idx}
              onOpen={() => setActiveModalPolicy(card)}
            />
          ))}
      </div>

      {/* ---------------------------------------------------- policy checker */}
      <SectionHead eyebrow="Self-check" title="Will my booking be in policy?" />
      <div className="grid gap-3 lg:grid-cols-12">
        <PolicyChecker />
        <ApprovalFlow />
      </div>

      {/* ---------------------------------------------------- entitlements */}
      <SectionHead eyebrow="Entitlements" title="Cabin class & allowances" />
      <div className="grid gap-3 lg:grid-cols-12">
        <CabinMatrix />
        <AllowancesCard />
      </div>

      {/* ---------------------------------------------------------- partners */}
      <SectionHead eyebrow="Preferred Partners" title="Book these first for the best corporate rates" />
      <PartnersStrip />

      {/* ------------------------------------------------- FAQ + updates + help */}
      <div className="mt-10 grid grid-cols-1 gap-3 lg:grid-cols-12">
        <FaqCard />
        <div className="flex flex-col gap-3 lg:col-span-5">
          <UpdatesCard />
          {/* Quick Actions */}
          <div className="rounded-[16px] bg-brand p-6 text-white fade-up">
            <h2 className="font-display text-[24px] leading-none">Quick Actions</h2>
            <div className="mt-5 space-y-3">
              <div className="flex items-center justify-between gap-3 rounded-2xl bg-white/[0.06] p-3 transition-colors hover:bg-white/10">
                <div className="flex min-w-0 items-center gap-3">
                  <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-lime-400 text-ink">
                    <FileText className="size-5" />
                  </div>
                  <span className="truncate text-[14px] font-semibold text-white">Download Full Policy Document</span>
                </div>
                <button
                  onClick={handleDownload}
                  disabled={isDownloading}
                  className="shrink-0 cursor-pointer rounded-full bg-white px-4 py-2 text-[13px] font-bold text-ink transition-all duration-200 hover:bg-lime-400 active:scale-97 disabled:opacity-50"
                >
                  {isDownloading ? "Downloading..." : "Download"}
                </button>
              </div>
              <div className="flex items-center justify-between gap-3 rounded-2xl bg-white/[0.06] p-3 transition-colors hover:bg-white/10">
                <div className="flex min-w-0 items-center gap-3">
                  <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-lime-400 text-ink">
                    <Edit3 className="size-5" />
                  </div>
                  <span className="truncate text-[14px] font-semibold text-white">Request Policy Change</span>
                </div>
                <button
                  onClick={() => setIsPolicyChangeOpen(true)}
                  className="shrink-0 cursor-pointer rounded-full bg-white px-4 py-2 text-[13px] font-bold text-ink transition-all duration-200 hover:bg-lime-400 active:scale-97"
                >
                  Request
                </button>
              </div>
              <div className="flex items-center justify-between gap-3 rounded-2xl bg-white/[0.06] p-3 transition-colors hover:bg-white/10">
                <div className="flex min-w-0 items-center gap-3">
                  <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-white/10 text-lime-400">
                    <Headphones className="size-5" />
                  </div>
                  <span className="min-w-0">
                    <span className="block truncate text-[14px] font-semibold">Ask the Travel Desk</span>
                    <span className="block text-[11.5px] text-white/50">Replies within 2 business hours</span>
                  </span>
                </div>
                <button className="shrink-0 cursor-pointer rounded-full border border-white/20 px-4 py-2 text-[13px] font-bold transition-colors hover:bg-white hover:text-ink">
                  Contact
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 5. MODAL: DETAILED POLICY VIEWER */}
      {activeModalPolicy && (
        <PolicyDetailModal
          policy={activeModalPolicy}
          company={selectedCompany}
          onClose={() => setActiveModalPolicy(null)}
        />
      )}

      {/* 6. MODAL: REQUEST POLICY CHANGE */}
      {isPolicyChangeOpen && (
        <RequestPolicyChangeModal
          company={selectedCompany}
          onClose={() => setIsPolicyChangeOpen(false)}
          onSuccess={() => {
            setIsPolicyChangeOpen(false);
            setPolicyChangeSuccess(true);
            setTimeout(() => setPolicyChangeSuccess(false), 4000);
          }}
        />
      )}

      {/* Success Toast */}
      {policyChangeSuccess && (
        <div className="fixed right-6 bottom-6 z-50 flex items-center gap-3 rounded-2xl bg-brand px-5 py-3.5 text-white shadow-float animate-in slide-in-from-bottom-5 duration-300">
          <CheckCircle2 className="size-5 text-lime-400" />
          <span className="text-[14px] font-medium">Policy change request submitted to HR & Travel Desk!</span>
        </div>
      )}
    </AppShell>
  );
}

/* ====================================================================== */
/*                         Travel Policy — sections                       */
/* ====================================================================== */

type PolicyGroup = "travel" | "stay" | "booking";

const policyGroups: Record<string, PolicyGroup> = {
  flight: "travel",
  "class-wise": "travel",
  hotel: "stay",
  "domestic-international": "stay",
  "fare-restriction": "booking",
  "advance-booking": "booking",
};

function SectionHead({ eyebrow, title, action }: { eyebrow: string; title: string; action?: ReactNode }) {
  return (
    <div className="mt-10 mb-4 flex flex-wrap items-end justify-between gap-3">
      <div>
        <p className="eyebrow text-muted-foreground">{eyebrow}</p>
        <h2 className="mt-1 font-display text-[26px] leading-none tracking-[-0.02em] text-ink sm:text-[30px]">{title}</h2>
      </div>
      {action}
    </div>
  );
}

function ComplianceHero() {
  const segments = [
    { label: "Within Policy", value: 42, color: "#16A35A", dot: "bg-success" },
    { label: "Needs Approval", value: 5, color: "#E07B0C", dot: "bg-warning" },
    { label: "Out of Policy", value: 1, color: "#E2483D", dot: "bg-destructive" },
  ];
  const total = segments.reduce((s, x) => s + x.value, 0);
  const C = 2 * Math.PI * 52;
  let offset = 0;
  return (
    <section className="relative overflow-hidden rounded-[18px] bg-brand p-6 text-white fade-up sm:p-7 lg:col-span-7">
      <img
        src={corporatePolicyHero}
        alt=""
        className="absolute inset-y-0 right-0 h-full w-[55%] object-cover opacity-40 [mask-image:linear-gradient(to_left,black,transparent)]"
      />
      <div className="pointer-events-none absolute inset-0 bg-grid [mask-image:radial-gradient(ellipse_at_top_left,black,transparent_60%)]" />
      <div className="relative">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-display text-[24px] leading-none">Policy Compliance Summary</h2>
          <span className="inline-flex items-center gap-1 rounded-full bg-lime-400 px-2.5 py-1 text-[11px] font-extrabold text-ink">
            <BadgeCheck className="size-3.5" /> Top 10% of peers
          </span>
        </div>
        <div className="mt-6 flex flex-col items-center gap-7 sm:flex-row">
          <div className="relative size-48 shrink-0">
            <svg className="size-full -rotate-90" viewBox="0 0 140 140">
              <circle cx="70" cy="70" r="52" stroke="rgba(255,255,255,0.1)" strokeWidth="14" fill="transparent" />
              {segments.map((s) => {
                const len = (s.value / total) * C;
                const el = (
                  <circle
                    key={s.label}
                    cx="70"
                    cy="70"
                    r="52"
                    stroke={s.color}
                    strokeWidth="14"
                    fill="transparent"
                    strokeDasharray={`${Math.max(len - 3, 1)} ${C}`}
                    strokeDashoffset={-offset}
                    strokeLinecap="butt"
                  />
                );
                offset += len;
                return el;
              })}
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
              <span className="text-[40px] leading-none font-extrabold tracking-[-0.05em]">92%</span>
              <span className="mt-1 text-[12px] text-white/55">Within Policy</span>
            </div>
          </div>
          <div className="w-full flex-1 space-y-2">
            {segments.map((s) => (
              <div key={s.label} className="flex items-center gap-3 rounded-2xl bg-white/[0.06] px-3.5 py-2.5 backdrop-blur">
                <span className={cn("size-2.5 rounded-full", s.dot)} />
                <span className="flex-1 text-[13.5px] font-semibold">{s.label}</span>
                <span className="text-[11px] text-white/45">{Math.round((s.value / total) * 100)}%</span>
                <span className="w-7 text-right text-[16px] font-extrabold">{s.value}</span>
              </div>
            ))}
            <p className="flex items-center gap-1.5 pt-1 text-[11.5px] text-white/55">
              <Sparkles className="size-3.5 text-lime-400" /> Up 4 pts vs. last quarter · 48 bookings reviewed
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

function AtAGlance() {
  const tiles = [
    { icon: Plane, label: "Domestic flight cap", value: "USD 250", unit: "/ sector" },
    { icon: Globe, label: "International flight cap", value: "USD 1,200", unit: "/ sector" },
    { icon: Hotel, label: "Tier 1 hotel cap", value: "USD 280", unit: "/ night" },
    { icon: Wallet, label: "Int'l meal per diem", value: "USD 95", unit: "/ day" },
    { icon: CalendarClock, label: "Max advance window", value: "30", unit: "days" },
    { icon: Armchair, label: "Default cabin", value: "Economy", unit: "< 6 hrs" },
  ];
  return (
    <section
      className="rounded-[18px] border border-lime-400 bg-lime-400 p-5 fade-up sm:p-6 lg:col-span-5"
      style={{ animationDelay: "80ms" }}
    >
      <div className="flex items-center justify-between">
        <h2 className="font-display text-[24px] leading-none text-ink">At a glance</h2>
        <Gauge className="size-5 text-ink/60" />
      </div>
      <div className="mt-5 grid grid-cols-2 gap-2">
        {tiles.map((t) => (
          <div key={t.label} className="group rounded-2xl bg-ink/[0.06] p-3 transition-colors hover:bg-brand hover:text-white">
            <t.icon className="size-4 text-ink/60 transition-colors group-hover:text-lime-400" />
            <p className="mt-2 text-[19px] leading-none font-extrabold tracking-[-0.03em]">
              {t.value} <span className="text-[11px] font-semibold opacity-55">{t.unit}</span>
            </p>
            <p className="mt-1 text-[11.5px] font-semibold opacity-65">{t.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function PolicyCard({
  card,
  index,
  delay,
  onOpen,
}: {
  card: PolicyCardData;
  index: number;
  delay: number;
  onOpen: () => void;
}) {
  const Icon = card.icon;
  return (
    <article
      className="group relative flex flex-col overflow-hidden rounded-[16px] border border-border bg-card p-5 transition-all duration-300 fade-up hover:-translate-y-1 hover:border-ink/20 hover:shadow-card-hover"
      style={{ animationDelay: `${delay * 60}ms` }}
    >
      <span className="pointer-events-none absolute -top-6 -right-2 font-display text-[72px] leading-none text-muted transition-colors group-hover:text-lime-100">
        {String(index + 1).padStart(2, "0")}
      </span>
      <div className="relative flex items-center gap-3">
        <span className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-brand text-lime-400 transition-transform duration-300 group-hover:rotate-[-6deg]">
          <Icon className={cn("size-[22px]", card.id === "flight" && "-rotate-45")} />
        </span>
        <span className="rounded-full bg-muted px-2 py-0.5 text-[10.5px] font-bold text-secondary-foreground capitalize">
          {policyGroups[card.id] === "booking" ? "Booking rules" : policyGroups[card.id]}
        </span>
      </div>
      <h3 className="relative mt-5 font-display text-[24px] leading-none text-ink">{card.title}</h3>
      <p className="relative mt-1.5 text-[13px] leading-relaxed text-secondary-foreground">{card.subtitle}</p>

      <ul className="relative mt-4 space-y-1.5">
        {card.details.limits.map((l) => (
          <li key={l.label} className="flex items-center justify-between gap-3 rounded-xl bg-surface px-3 py-2 text-[12px]">
            <span className="truncate text-secondary-foreground">{l.label}</span>
            <span className="shrink-0 font-extrabold text-ink">{l.value}</span>
          </li>
        ))}
      </ul>

      <div className="relative mt-auto flex items-center justify-between gap-2 pt-5">
        <span className="inline-flex items-center gap-1.5 text-[11.5px] font-bold text-warning">
          <AlertCircle className="size-3.5" />
          {card.details.approvalNeededFor.length} approval triggers
        </span>
        <button
          onClick={onOpen}
          className="group/btn inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-brand px-4 py-2 text-[12.5px] font-semibold text-white transition-all duration-200 hover:bg-brand-2 active:scale-97"
        >
          <span>View Details</span>
          <ArrowRight className="size-3.5 transition-transform duration-200 group-hover/btn:translate-x-1" />
        </button>
      </div>
    </article>
  );
}

const fareCaps = { domestic: 250, regional: 500, international: 1200 } as const;

function Seg<T extends string>({ value, onChange, options }: { value: T; onChange: (v: T) => void; options: T[] }) {
  return (
    <div className="flex flex-wrap gap-1 rounded-2xl bg-muted p-1">
      {options.map((o) => (
        <button
          key={o}
          onClick={() => onChange(o)}
          className={cn(
            "flex-1 rounded-xl px-3 py-2 text-[12px] font-bold whitespace-nowrap capitalize transition-colors",
            value === o ? "bg-brand text-white" : "text-secondary-foreground hover:text-ink",
          )}
        >
          {o}
        </button>
      ))}
    </div>
  );
}

function Slider({
    label,
    value,
    display,
    min,
    max,
    step,
    onChange,
  }: {
    label: string;
    value: number;
    display: string;
    min: number;
    max: number;
    step: number;
    onChange: (v: number) => void;
  }) {
  return (
    <label className="block">
      <span className="mb-1.5 flex items-baseline justify-between text-[12px] font-bold text-secondary-foreground">
        {label} <span className="text-[15px] font-extrabold text-ink">{display}</span>
      </span>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="w-full accent-[#0B3A97]"
      />
    </label>
  );
}

function PolicyChecker() {
  const [type, setType] = useState<keyof typeof fareCaps>("international");
  const [fare, setFare] = useState(980);
  const [days, setDays] = useState(12);
  const [cabin, setCabin] = useState<"Economy" | "Premium Economy" | "Business">("Economy");
  const [hours, setHours] = useState(7);

  const cap = fareCaps[type];
  const issues: string[] = [];
  if (fare > cap) issues.push(`Fare is USD ${(fare - cap).toLocaleString()} above the ${type} cap of USD ${cap.toLocaleString()}.`);
  if (days < 7) issues.push("Booked less than 7 days before departure.");
  if (days > 30) issues.push("Beyond the 30-day maximum advance window.");
  if (cabin === "Business" && hours <= 8) issues.push("Business class needs a flight longer than 8 hours (VP+).");
  if (cabin === "Premium Economy" && hours < 6) issues.push("Premium Economy needs a flight of 6+ hours (Director+).");
  const tips: string[] = [];
  if (days >= 7 && days < (type === "domestic" ? 14 : 21))
    tips.push(`Book ${type === "domestic" ? 14 : 21}+ days ahead for the best ${type} fares.`);
  const ok = issues.length === 0;

  return (
    <section className="grid gap-5 rounded-[18px] border border-border bg-card p-5 fade-up sm:p-6 md:grid-cols-[1.2fr_1fr] lg:col-span-8">
      <div className="space-y-4">
        <div>
          <p className="mb-1.5 text-[12px] font-bold text-secondary-foreground">Travel type</p>
          <Seg value={type} onChange={setType} options={["domestic", "regional", "international"]} />
        </div>
        <Slider label="Fare per sector" value={fare} display={`USD ${fare.toLocaleString()}`} min={50} max={2500} step={10} onChange={setFare} />
        <Slider label="Days before departure" value={days} display={`${days} days`} min={0} max={45} step={1} onChange={setDays} />
        <div>
          <p className="mb-1.5 text-[12px] font-bold text-secondary-foreground">Cabin class</p>
          <Seg value={cabin} onChange={setCabin} options={["Economy", "Premium Economy", "Business"]} />
        </div>
        <Slider label="Flight duration" value={hours} display={`${hours} hrs`} min={1} max={16} step={1} onChange={setHours} />
      </div>

      <div
        className={cn(
          "flex flex-col rounded-[14px] p-5 transition-colors duration-300",
          ok ? "bg-brand text-white" : "bg-warning-bg text-ink",
        )}
      >
        <span
          className={cn(
            "flex size-12 items-center justify-center rounded-2xl",
            ok ? "bg-lime-400 text-ink" : "bg-warning text-white",
          )}
        >
          {ok ? <ShieldCheck className="size-6" /> : <TriangleAlert className="size-6" />}
        </span>
        <p className={cn("mt-4 eyebrow text-[10px]", ok ? "text-white/50" : "text-warning")}>Result</p>
        <p className="mt-1 font-display text-[26px] leading-[1.05]">{ok ? "Within policy" : "Needs approval"}</p>
        <ul className="mt-4 space-y-2 text-[12.5px] leading-snug">
          {ok ? (
            <li className="flex gap-2 text-white/75">
              <CheckCircle2 className="mt-px size-4 shrink-0 text-lime-400" />
              You can book instantly — no manager approval needed.
            </li>
          ) : (
            issues.map((i) => (
              <li key={i} className="flex gap-2">
                <AlertCircle className="mt-px size-4 shrink-0 text-warning" /> {i}
              </li>
            ))
          )}
          {tips.map((t) => (
            <li key={t} className={cn("flex gap-2", ok ? "text-white/60" : "text-secondary-foreground")}>
              <Info className="mt-px size-4 shrink-0" /> {t}
            </li>
          ))}
        </ul>
        <Link
          to="/flights"
          className={cn(
            "mt-auto inline-flex h-10 items-center justify-center gap-1.5 rounded-full pt-0 text-[12.5px] font-extrabold transition-colors",
            ok ? "mt-6 bg-lime-400 text-ink hover:bg-lime-300" : "mt-6 bg-brand text-white hover:bg-brand-2",
          )}
        >
          {ok ? "Search flights" : "Book & request approval"} <ArrowUpRight className="size-3.5" />
        </Link>
      </div>
    </section>
  );
}

function ApprovalFlow() {
  const steps = [
    { icon: Plane, title: "Traveller books", sub: "Search & select on TravGenie", time: "Instant" },
    { icon: ShieldCheck, title: "Policy engine check", sub: "Fare, cabin, lead time & hotel caps", time: "< 1 sec" },
    { icon: UserCheck, title: "Line manager", sub: "Only when a trigger is hit", time: "~4 hrs" },
    { icon: Wallet, title: "Finance review", sub: "Above cap by more than 15%", time: "~1 day" },
    { icon: TicketCheck, title: "Ticketed", sub: "E-ticket & voucher issued", time: "Instant" },
  ];
  return (
    <section className="rounded-[18px] border border-border bg-card p-5 fade-up sm:p-6 lg:col-span-4" style={{ animationDelay: "80ms" }}>
      <h3 className="flex items-center gap-2 text-[15px] font-extrabold tracking-[-0.02em]">
        <span className="flex size-7 items-center justify-center rounded-lg bg-muted">
          <Clock className="size-3.5" />
        </span>
        Approval workflow
      </h3>
      <ol className="relative mt-5 space-y-4 before:absolute before:top-4 before:bottom-4 before:left-[17px] before:border-l-2 before:border-dashed before:border-border">
        {steps.map((s, i) => (
          <li key={s.title} className="group relative flex items-start gap-3">
            <span
              className={cn(
                "relative z-10 flex size-9 shrink-0 items-center justify-center rounded-xl border-2 border-card transition-colors",
                i === 0 || i === steps.length - 1 ? "bg-brand text-lime-400" : "bg-muted text-ink group-hover:bg-lime-400",
              )}
            >
              <s.icon className="size-4" />
            </span>
            <span className="min-w-0 flex-1 pt-0.5">
              <span className="flex items-baseline justify-between gap-2">
                <span className="text-[13px] font-extrabold">{s.title}</span>
                <span className="shrink-0 rounded-full bg-surface px-2 py-px text-[10.5px] font-bold text-secondary-foreground">
                  {s.time}
                </span>
              </span>
              <span className="block text-[11.5px] text-muted-foreground">{s.sub}</span>
            </span>
          </li>
        ))}
      </ol>
    </section>
  );
}

function CabinMatrix() {
  const cols = ["< 6 hrs", "6 – 8 hrs", "> 8 hrs"];
  const rows: { grade: string; cells: string[] }[] = [
    { grade: "Staff", cells: ["Economy", "Economy", "Economy"] },
    { grade: "Senior Manager", cells: ["Economy", "Premium Economy", "Premium Economy"] },
    { grade: "Director", cells: ["Economy", "Premium Economy", "Premium Economy"] },
    { grade: "VP & above", cells: ["Economy", "Premium Economy", "Business"] },
  ];
  const tone = (c: string) =>
    c === "Business" ? "bg-brand text-lime-400" : c === "Premium Economy" ? "bg-cobalt-50 text-cobalt" : "bg-surface text-secondary-foreground";
  return (
    <section className="min-w-0 rounded-[18px] border border-border bg-card p-5 fade-up sm:p-6 lg:col-span-7">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <h3 className="flex items-center gap-2 text-[15px] font-extrabold tracking-[-0.02em]">
          <span className="flex size-7 items-center justify-center rounded-lg bg-muted">
            <Armchair className="size-3.5" />
          </span>
          Cabin entitlement by grade
        </h3>
        <span className="text-[11.5px] font-semibold text-muted-foreground">By continuous flight duration</span>
      </div>
      <div className="no-scrollbar overflow-x-auto">
        <table className="w-full min-w-[460px] border-separate border-spacing-1.5 text-[12.5px]">
          <thead>
            <tr>
              <th className="text-left text-[10.5px] font-bold tracking-[0.1em] text-muted-foreground uppercase">Grade</th>
              {cols.map((c) => (
                <th key={c} className="text-left text-[10.5px] font-bold tracking-[0.1em] text-muted-foreground uppercase">
                  {c}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.grade}>
                <td className="pr-2 font-extrabold whitespace-nowrap">
                  <span className="flex items-center gap-2">
                    <Users className="size-3.5 text-muted-foreground" /> {r.grade}
                  </span>
                </td>
                {r.cells.map((c, i) => (
                  <td key={i} className={cn("rounded-xl px-3 py-2.5 font-bold whitespace-nowrap", tone(c))}>
                    {c}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mt-3 flex items-start gap-1.5 text-[11.5px] text-muted-foreground">
        <Info className="mt-px size-3.5 shrink-0" /> Red-eye flights with same-day client meetings qualify for an automatic
        class upgrade review. First Class always needs approval.
      </p>
    </section>
  );
}

function AllowancesCard() {
  const tiers = [
    { tier: "Tier 1", cities: "Dubai, London, NYC", hotel: "USD 280", meal: "USD 95" },
    { tier: "Tier 2", cities: "Bangalore, Muscat", hotel: "USD 160", meal: "USD 50" },
  ];
  const extras = [
    { label: "Seat selection & fast track", value: "USD 40 / trip" },
    { label: "Checked baggage", value: "1 pc dom · 2 pcs intl" },
    { label: "Medical travel insurance", value: "USD 500,000" },
    { label: "Visa & passport fees", value: "100% covered" },
  ];
  return (
    <section className="rounded-[18px] bg-brand p-5 text-white fade-up sm:p-6 lg:col-span-5" style={{ animationDelay: "80ms" }}>
      <h3 className="flex items-center gap-2 text-[15px] font-extrabold tracking-[-0.02em]">
        <span className="flex size-7 items-center justify-center rounded-lg bg-white/10 text-lime-400">
          <Wallet className="size-3.5" />
        </span>
        City tiers & per diem
      </h3>
      <div className="mt-4 grid grid-cols-2 gap-2">
        {tiers.map((t) => (
          <div key={t.tier} className="rounded-2xl bg-white/[0.06] p-3.5">
            <span className="rounded-full bg-lime-400 px-2 py-px text-[10.5px] font-extrabold text-ink">{t.tier}</span>
            <p className="mt-2 truncate text-[11.5px] text-white/55">{t.cities}</p>
            <p className="mt-2 text-[18px] leading-none font-extrabold">{t.hotel}</p>
            <p className="text-[10.5px] text-white/45">hotel / night</p>
            <p className="mt-2 text-[15px] leading-none font-extrabold">{t.meal}</p>
            <p className="text-[10.5px] text-white/45">meals / day</p>
          </div>
        ))}
      </div>
      <ul className="mt-4 divide-y divide-white/10">
        {extras.map((e) => (
          <li key={e.label} className="flex items-center justify-between gap-3 py-2.5 text-[12.5px]">
            <span className="text-white/65">{e.label}</span>
            <span className="text-right font-extrabold">{e.value}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}

function PartnersStrip() {
  const partners = [
    { name: "Emirates", kind: "Airline", code: "EK", deal: "Up to 12% off", color: "#D71921" },
    { name: "Oman Air", kind: "Airline", code: "WY", deal: "Up to 15% off", color: "#9C7C3C" },
    { name: "Qatar Airways", kind: "Airline", code: "QR", deal: "Up to 10% off", color: "#5C0632" },
    { name: "Rove Hotels", kind: "Hotel", code: "RV", deal: "Breakfast incl.", color: "#F15A29" },
    { name: "Taj Hotels", kind: "Hotel", code: "TJ", deal: "Late checkout", color: "#A07B3B" },
    { name: "Hilton", kind: "Hotel", code: "HL", deal: "Corporate rate", color: "#104C97" },
    { name: "Hyatt", kind: "Hotel", code: "HY", deal: "Free Wi-Fi + upgrade", color: "#1B1B1B" },
  ];
  return (
    <div className="no-scrollbar -mx-1 flex gap-3 overflow-x-auto px-1 pb-1">
      {partners.map((p, i) => (
        <div
          key={p.name}
          className="group flex w-[190px] shrink-0 flex-col gap-4 rounded-[14px] border border-border bg-card p-4 fade-up lift"
          style={{ animationDelay: `${i * 40}ms` }}
        >
          <div className="flex items-center justify-between">
            <span
              className="flex size-11 items-center justify-center rounded-2xl bg-muted text-[14px] font-extrabold text-ink"
              style={{ boxShadow: `inset 0 -3px 0 ${p.color}` }}
            >
              {p.code}
            </span>
            <span className="flex items-center gap-1 rounded-full bg-muted px-2 py-0.5 text-[10.5px] font-bold text-secondary-foreground">
              {p.kind === "Airline" ? <Plane className="size-3" /> : <Hotel className="size-3" />}
              {p.kind}
            </span>
          </div>
          <div>
            <p className="text-[15px] font-extrabold tracking-[-0.02em]">{p.name}</p>
            <p className="mt-1 inline-flex items-center gap-1 rounded-full bg-lime-100 px-2 py-0.5 text-[11px] font-bold text-lime-800">
              <BadgeCheck className="size-3" /> {p.deal}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
}

const faqs = [
  {
    q: "What happens if I book outside policy?",
    a: "You can still complete the booking, but it is routed to your line manager for approval. Tickets are held for up to 24 hours at the locked corporate fare while approval is pending.",
  },
  {
    q: "Can I choose a direct flight that costs more?",
    a: "Yes — direct flights are permitted when the fare is within 15% of the cheapest 1-stop option on the same route.",
  },
  {
    q: "Who approves Business Class requests?",
    a: "Business Class is automatic for VP and above on flights over 8 hours. Anyone below Director grade needs explicit approval for Business Class.",
  },
  {
    q: "How are incidentals reimbursed?",
    a: "Minibar, laundry and room service are reimbursed against original itemised tax receipts, up to your daily per diem for that city tier.",
  },
  {
    q: "Is travel insurance automatic?",
    a: "Yes. International trips automatically activate corporate health & medical travel insurance with USD 500,000 coverage.",
  },
];

function FaqCard() {
  const [open, setOpen] = useState(0);
  return (
    <section className="min-w-0 rounded-[18px] border border-border bg-card p-5 fade-up sm:p-6 lg:col-span-7">
      <p className="eyebrow text-muted-foreground">FAQ</p>
      <h2 className="mt-1 font-display text-[26px] leading-none tracking-[-0.02em]">Common questions</h2>
      <ul className="mt-5 divide-y divide-border">
        {faqs.map((f, i) => (
          <li key={f.q}>
            <button
              onClick={() => setOpen(open === i ? -1 : i)}
              aria-expanded={open === i}
              className="flex w-full items-center justify-between gap-4 py-4 text-left"
            >
              <span className="flex min-w-0 items-center gap-3 text-[14px] font-extrabold">
                <span className="shrink-0 font-display text-[18px] font-medium text-muted-foreground">
                  {String(i + 1).padStart(2, "0")}
                </span>
                {f.q}
              </span>
              <span
                className={cn(
                  "flex size-8 shrink-0 items-center justify-center rounded-full border transition-all duration-300",
                  open === i ? "rotate-180 border-brand bg-brand text-lime-400" : "border-border",
                )}
              >
                <ChevronDown className="size-4" />
              </span>
            </button>
            <div
              className={cn(
                "grid grid-cols-[minmax(0,1fr)] transition-[grid-template-rows] duration-300",
                open === i ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
              )}
            >
              <p className="overflow-hidden pr-12 pl-9 text-[13px] leading-relaxed text-secondary-foreground">
                <span className="block pb-4">{f.a}</span>
              </p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}

function UpdatesCard() {
  const updates = [
    { date: "28 Sep 2026", tag: "Fares", text: "New discounted corporate fares added for Dubai and London routes." },
    { date: "25 Sep 2026", tag: "Approvals", text: "Advance approval now required for all business class travel." },
    { date: "22 Sep 2026", tag: "Hotels", text: "New partner hotels added in Dubai and Singapore." },
  ];
  return (
    <section className="rounded-[16px] border border-border bg-card p-5 fade-up">
      <h3 className="mb-4 flex items-center gap-2 text-[15px] font-extrabold tracking-[-0.02em]">
        <span className="flex size-7 items-center justify-center rounded-lg bg-muted">
          <History className="size-3.5" />
        </span>
        Recent policy updates
      </h3>
      <ol className="space-y-3">
        {updates.map((u, i) => (
          <li key={u.date} className="flex gap-3">
            <span className="flex flex-col items-center">
              <span className={cn("mt-1 size-2.5 rounded-full", i === 0 ? "bg-lime-500" : "bg-border")} />
              {i < updates.length - 1 ? <span className="w-px flex-1 bg-border" /> : null}
            </span>
            <span className="pb-1">
              <span className="flex items-center gap-2 text-[11px] font-bold text-muted-foreground">
                {u.date}
                <span className="rounded-full bg-muted px-1.5 py-px text-[10px] text-secondary-foreground">{u.tag}</span>
              </span>
              <span className="mt-0.5 block text-[13px] leading-snug font-semibold">{u.text}</span>
            </span>
          </li>
        ))}
      </ol>
    </section>
  );
}

/** Detailed Policy Dialog */
function PolicyDetailModal({
  policy,
  company,
  onClose,
}: {
  policy: PolicyCardData;
  company: string;
  onClose: () => void;
}) {
  const Icon = policy.icon;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-ink/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-[18px] bg-white shadow-float p-6 sm:p-8 animate-in zoom-in-95 duration-200">
        <button
          onClick={onClose}
          className="absolute top-5 right-5 flex size-9 items-center justify-center rounded-full bg-muted text-secondary-foreground hover:bg-muted hover:text-ink transition-colors cursor-pointer"
          aria-label="Close dialog"
        >
          <X className="size-4.5" />
        </button>

        {/* Header */}
        <div className="flex items-center gap-4 pb-5 border-b border-border">
          <div className="flex size-14 shrink-0 items-center justify-center rounded-2xl bg-lime-50 border border-lime-300 text-lime-700">
            <Icon className="size-7 text-lime-700" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-[20px] sm:text-[22px] font-bold text-ink">
                {policy.title}
              </h2>
              <span className="rounded-md bg-lime-50 px-2.5 py-0.5 text-[12px] font-semibold text-lime-800 border border-lime-300">
                {company}
              </span>
            </div>
            <p className="text-[13px] text-secondary-foreground mt-0.5">{policy.subtitle}</p>
          </div>
        </div>

        {/* Content */}
        <div className="mt-6 space-y-6">
          {/* Overview */}
          <div className="rounded-xl bg-surface p-4 border border-border">
            <h3 className="text-[13px] font-bold text-ink uppercase tracking-wider">
              Policy Overview
            </h3>
            <p className="mt-1.5 text-[14px] leading-relaxed text-secondary-foreground">
              {policy.details.overview}
            </p>
          </div>

          {/* Core Rules */}
          <div>
            <h3 className="text-[14px] font-bold text-ink">Guidelines & Mandates</h3>
            <ul className="mt-3 space-y-2">
              {policy.details.rules.map((rule, i) => (
                <li key={i} className="flex items-start gap-2.5 text-[13.5px] text-secondary-foreground">
                  <CheckCircle2 className="size-4 text-success-text shrink-0 mt-0.5" />
                  <span>{rule}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Limits & Thresholds */}
          <div>
            <h3 className="text-[14px] font-bold text-ink">Configured Thresholds</h3>
            <div className="mt-3 grid grid-cols-1 sm:grid-cols-3 gap-3">
              {policy.details.limits.map((lim, i) => (
                <div key={i} className="rounded-xl border border-border p-3 bg-surface">
                  <span className="text-[11.5px] text-muted-foreground block">{lim.label}</span>
                  <span className="text-[14px] font-bold text-ink block mt-0.5">
                    {lim.value}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Approval Triggers */}
          <div className="rounded-xl bg-lime-50 p-4 border border-lime-300">
            <div className="flex items-center gap-2 text-warning font-bold text-[13.5px]">
              <AlertCircle className="size-4 shrink-0" />
              <span>Manager Approval Trigger Conditions</span>
            </div>
            <ul className="mt-2 space-y-1.5 text-[13px] text-warning">
              {policy.details.approvalNeededFor.map((appr, i) => (
                <li key={i} className="flex items-start gap-2">
                  <span className="size-1.5 rounded-full bg-warning shrink-0 mt-2" />
                  <span>{appr}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Actions */}
          <div className="pt-2 flex justify-end">
            <button
              onClick={onClose}
              className="rounded-full bg-brand px-6 py-2.5 text-[14px] font-semibold text-white shadow-xs hover:bg-brand transition-colors cursor-pointer"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

/** Request Policy Change Modal */
function RequestPolicyChangeModal({
  company,
  onClose,
  onSuccess,
}: {
  company: string;
  onClose: () => void;
  onSuccess: () => void;
}) {
  const [category, setCategory] = useState("Flight Cap");
  const [reason, setReason] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSuccess();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-ink/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="relative w-full max-w-md rounded-[18px] bg-white shadow-float p-6 sm:p-7 animate-in zoom-in-95 duration-200">
        <button
          onClick={onClose}
          className="absolute top-5 right-5 flex size-8 items-center justify-center rounded-full bg-muted text-secondary-foreground hover:bg-muted transition-colors cursor-pointer"
        >
          <X className="size-4" />
        </button>

        <h2 className="font-display text-[25px] leading-none font-medium text-ink">Request Policy Exception / Change</h2>
        <p className="mt-1 text-[13px] text-secondary-foreground">
          Submit a request to update limits for{" "}
          <span className="font-semibold text-ink">{company}</span>.
        </p>

        <form onSubmit={handleSubmit} className="mt-5 space-y-4">
          <div>
            <label className="block text-[13px] font-semibold text-ink mb-1">
              Policy Category
            </label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full rounded-xl border border-border bg-white px-3.5 py-2.5 text-[14px] text-ink outline-none focus:border-brand"
            >
              <option value="Flight Cap">Flight Fare Threshold Increase</option>
              <option value="Hotel Cap">Hotel Nightly Cap Adjustment</option>
              <option value="Advance Window">Advance Booking Window Extension</option>
              <option value="Cabin Upgrade">Cabin Class Exception (Business Upgrade)</option>
              <option value="Other">Other Policy Revision</option>
            </select>
          </div>

          <div>
            <label className="block text-[13px] font-semibold text-ink mb-1">
              Business Justification
            </label>
            <textarea
              rows={3}
              required
              placeholder="State the commercial project, client commitment, or emergency rationale..."
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              className="w-full rounded-xl border border-border bg-white p-3 text-[13.5px] text-ink outline-none placeholder:text-muted-foreground focus:border-brand"
            />
          </div>

          <div className="pt-2 flex gap-3">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 rounded-xl border border-border bg-white py-2.5 text-[14px] font-semibold text-secondary-foreground hover:bg-surface transition-colors cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 rounded-full bg-brand py-2.5 text-[14px] font-semibold text-white shadow-xs hover:bg-brand transition-colors cursor-pointer"
            >
              Submit Request
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
