import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import {
  ArrowRight,
  CalendarDays,
  ChevronDown,
  Info,
  MapPin,
  User,
  X,
} from "lucide-react";
import hotelRoom from "@/assets/hotel-room.jpg";
import { SearchShell } from "@/components/layout/SearchShell";
import { Button, Checkbox, PillTabs } from "@/components/ui/primitives";

export const Route = createFileRoute("/hotels/")({
  head: () => ({
    meta: [
      { title: "Hotel Search | TravGenie Corporate Travel" },
      {
        name: "description",
        content:
          "Find company-preferred hotels with negotiated corporate rates, free cancellation and in-policy stays worldwide.",
      },
      { property: "og:title", content: "Hotel Search | TravGenie" },
      {
        property: "og:description",
        content: "Better stays, higher productivity for every business trip.",
      },
    ],
  }),
  component: HotelSearchPage,
});

function Cell({
  label,
  icon,
  value,
  trailing,
}: {
  label: string;
  icon: React.ReactNode;
  value: string;
  trailing?: React.ReactNode;
}) {
  return (
    <button className="flex min-w-0 flex-1 flex-col justify-center gap-1.5 bg-card px-5 py-4 text-left transition-colors hover:bg-surface">
      <span className="eyebrow flex items-center gap-1.5 text-[10px] text-muted-foreground [&>svg]:size-3.5">
        {icon}
        {label}
      </span>
      <span className="flex items-center gap-2.5">
        <span className="truncate text-[18px] font-bold tracking-[-0.02em]">{value}</span>
        {trailing}
      </span>
    </button>
  );
}

function HotelSearchPage() {
  const navigate = useNavigate();
  const [mode, setMode] = useState("city");
  const [business, setBusiness] = useState(false);
  const [preferred, setPreferred] = useState(true);
  const [inPolicy, setInPolicy] = useState(true);

  return (
    <SearchShell
      tab="hotel"
      user={{ initials: "AR", name: "Ayush" }}
      image={hotelRoom}
      kicker="Corporate rates"
      headline="Book a hotel"
      tagline="Find policy-compliant stays at your company rates, worldwide."
      benefits={[
        { icon: "policy", title: "Policy Compliant Stays", sub: "Stay within company policy" },
        { icon: "fare", title: "Exclusive Corporate Rates", sub: "Negotiated hotel rates" },
        { icon: "flex", title: "Flexible Booking Options", sub: "Free cancellation where available" },
        { icon: "support", title: "24/7 Travel Support", sub: "We're here for you" },
      ]}
    >
      <div className="flex flex-wrap items-center justify-between gap-4">
        <PillTabs
          style="solid"
          value={mode}
          onChange={setMode}
          options={[
            { value: "city", label: "City Search" },
            { value: "near", label: "Near Me" },
            { value: "multi", label: "Multiple Cities" },
          ]}
        />
        <button className="flex items-center gap-2 rounded-full border border-border px-3.5 py-2 text-[13px] font-semibold text-secondary-foreground transition-colors hover:border-brand hover:text-ink">
          Travel Policy <Info className="size-4" />
        </button>
      </div>

      <div className="mt-5 flex flex-col gap-3 lg:flex-row lg:items-stretch">
        <div className="grid flex-1 gap-px overflow-hidden rounded-[14px] border border-border bg-border lg:grid-cols-[1.5fr_1fr_1fr_1fr]">
          <Cell
            label="Destination"
            icon={<MapPin />}
            value="Dubai, United Arab Emirates"
            trailing={<X className="size-4 shrink-0 text-muted-foreground hover:text-foreground" />}
          />
          <Cell label="Check-in" icon={<CalendarDays />} value="Tue, 12 Nov 2026" />
          <Cell label="Check-out" icon={<CalendarDays />} value="Fri, 15 Nov 2026" />
          <Cell
            label="Rooms & Guests"
            icon={<User />}
            value="1 Room, 1 Guest"
            trailing={<ChevronDown className="size-4 text-secondary-foreground" />}
          />
        </div>
        <Button
          size="lg"
          className="h-auto min-h-[56px] w-full shrink-0 rounded-[14px] lg:w-[200px]"
          icon={<ArrowRight className="size-5" />}
          onClick={() => navigate({ to: "/hotels/results" })}
        >
          Search Hotels
        </Button>
      </div>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-5">
        <div className="flex flex-wrap items-center gap-x-7 gap-y-3">
          <Checkbox checked={business} onChange={setBusiness} label="Business trip" />
          <Checkbox checked={preferred} onChange={setPreferred} label="Company preferred hotels" />
          <Checkbox checked={inPolicy} onChange={setInPolicy} label="Show hotels within policy" />
        </div>
        <button className="flex items-center gap-1.5 text-[14px] font-semibold text-ink underline decoration-lime-500 decoration-2 underline-offset-4 hover:decoration-ink">
          Advanced Search <ChevronDown className="size-4" />
        </button>
      </div>
    </SearchShell>
  );
}
