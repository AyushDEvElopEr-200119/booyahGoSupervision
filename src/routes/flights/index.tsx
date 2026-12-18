import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import {
  ArrowLeftRight,
  ArrowRight,
  CalendarDays,
  ChevronDown,
  Info,
  PlaneLanding,
  PlaneTakeoff,
  User,
} from "lucide-react";
import skyClouds from "@/assets/sky-clouds.jpg";
import { SearchShell } from "@/components/layout/SearchShell";
import { Button, Checkbox, PillTabs } from "@/components/ui/primitives";

export const Route = createFileRoute("/flights/")({
  head: () => ({
    meta: [
      { title: "Flight Search | TravGenie Corporate Travel" },
      {
        name: "description",
        content:
          "Search corporate flights with negotiated fares, policy checks and flexible booking between Muscat, Dubai and beyond.",
      },
      { property: "og:title", content: "Flight Search | TravGenie" },
      {
        property: "og:description",
        content: "Business travel made simple: better choices, greater control.",
      },
    ],
  }),
  component: FlightSearchPage,
});

function FieldCell({
  label,
  icon,
  value,
  sub,
  className,
  trailing,
}: {
  label: string;
  icon?: React.ReactNode;
  value: string;
  sub?: string;
  className?: string;
  trailing?: React.ReactNode;
}) {
  return (
    <button
      className={`group flex min-w-0 flex-1 flex-col justify-center gap-1.5 bg-card px-5 py-4 text-left transition-colors hover:bg-surface ${className ?? ""}`}
    >
      <span className="eyebrow flex items-center gap-1.5 text-[10px] text-muted-foreground [&>svg]:size-3.5">
        {icon}
        {label}
      </span>
      <span className="flex items-center gap-2.5">
        <span className="truncate text-[18px] font-bold tracking-[-0.02em]">{value}</span>
        {trailing}
      </span>
      {sub ? <span className="truncate text-[12px] text-muted-foreground">{sub}</span> : null}
    </button>
  );
}

function FlightSearchPage() {
  const navigate = useNavigate();
  const [trip, setTrip] = useState("one-way");
  const [swapped, setSwapped] = useState(false);
  const [direct, setDirect] = useState(false);
  const [corporate, setCorporate] = useState(true);
  const [nearby, setNearby] = useState(false);

  const from = swapped
    ? { city: "Dubai (DXB)", airport: "Dubai International Airport" }
    : { city: "Muscat (MCT)", airport: "Muscat International Airport" };
  const to = swapped
    ? { city: "Muscat (MCT)", airport: "Muscat International Airport" }
    : { city: "Dubai (DXB)", airport: "Dubai International Airport" };

  return (
    <SearchShell
      tab="flight"
      user={{ initials: "AR", name: "Ayush" }}
      image={skyClouds}
      kicker="Corporate fares"
      headline="Book a flight"
      tagline="Search negotiated corporate fares for domestic and international flights."
      benefits={[
        { icon: "policy", title: "Policy Compliant Travel", sub: "Stay within company policy" },
        { icon: "fare", title: "Best Corporate Fares", sub: "Exclusive negotiated rates" },
        { icon: "flex", title: "Flexible Booking", sub: "Free changes where allowed" },
        { icon: "support", title: "24/7 Support", sub: "We're here for you" },
      ]}
    >
      <div className="flex flex-wrap items-center justify-between gap-4">
        <PillTabs
          style="solid"
          value={trip}
          onChange={setTrip}
          options={[
            { value: "one-way", label: "One Way" },
            { value: "round", label: "Round Trip" },
            { value: "multi", label: "Multi City" },
          ]}
        />
        <button className="flex items-center gap-2 rounded-full border border-border px-3.5 py-2 text-[13px] font-semibold text-secondary-foreground transition-colors hover:border-brand hover:text-ink">
          Travel Policy <Info className="size-4" />
        </button>
      </div>

      <div className="relative mt-5 grid gap-px overflow-hidden rounded-[14px] border border-border bg-border lg:grid-cols-[1fr_1fr_1fr_1fr_1.1fr]">
        <FieldCell
          label="From"
          icon={<PlaneTakeoff />}
          value={from.city}
          sub={from.airport}
          className="lg:pr-8"
        />
        <FieldCell label="To" icon={<PlaneLanding />} value={to.city} sub={to.airport} className="lg:pl-8" />
        <FieldCell label="Departure" value="Tue, 12 Nov 2026" icon={<CalendarDays />} />
        <FieldCell
          label="Return"
          value="Fri, 15 Nov 2026"
          icon={<CalendarDays />}
          className={trip === "one-way" ? "opacity-45" : ""}
        />
        <FieldCell
          label="Travellers & Class"
          value="1 Traveller"
          sub="Economy"
          icon={<User />}
          trailing={<ChevronDown className="size-4 text-secondary-foreground" />}
        />
        <button
          onClick={() => setSwapped((s) => !s)}
          aria-label="Swap origin and destination"
          className="absolute top-1/2 left-[20%] z-10 hidden size-11 items-center justify-center rounded-full border-4 border-card bg-lime-400 text-ink transition-transform duration-300 ease-out hover:bg-lime-300 lg:flex"
          style={{ transform: `translate(-50%,-50%) rotate(${swapped ? 180 : 0}deg)` }}
        >
          <ArrowLeftRight className="size-4" />
        </button>
      </div>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-5">
        <div className="flex flex-wrap items-center gap-x-7 gap-y-3">
          <Checkbox checked={direct} onChange={setDirect} label="Direct flights only" />
          <Checkbox checked={corporate} onChange={setCorporate} label="Show corporate fares only" />
          <Checkbox checked={nearby} onChange={setNearby} label="Include nearby airports" />
        </div>
        <Button
          size="lg"
          className="w-full sm:w-[260px]"
          icon={<ArrowRight className="size-5" />}
          onClick={() => navigate({ to: "/flights/results" })}
        >
          Search Flights
        </Button>
      </div>
    </SearchShell>
  );
}
