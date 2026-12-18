import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import {
  ArrowLeftRight,
  Briefcase,
  ChevronDown,
  Luggage,
  Plane,
} from "lucide-react";
import { AirlineLogo } from "@/components/brand/AirlineLogo";
import { AppShell } from "@/components/layout/AppShell";
import {
  Button,
  Card,
  Checkbox,
  RangeSlider,
  UnderlineTabs,
} from "@/components/ui/primitives";
import { airlineFilters, flights, stopFilters } from "@/data/travel";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/flights/results")({
  head: () => ({
    meta: [
      { title: "Muscat to Dubai Flights | TravGenie" },
      {
        name: "description",
        content:
          "Compare corporate flights from Muscat (MCT) to Dubai (DXB) on 12 Nov 2026 with fares, baggage and fare rules side by side.",
      },
      { property: "og:title", content: "Muscat to Dubai Flights | TravGenie" },
      {
        property: "og:description",
        content: "Direct MCT to DXB corporate fares from USD 196 per traveller.",
      },
    ],
  }),
  component: FlightResultsPage,
});

function FilterSection({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="border-t border-dashed border-border pt-5 first:border-t-0 first:pt-0">
      <h3 className="eyebrow mb-3.5 text-[10.5px] text-muted-foreground">{title}</h3>
      {children}
    </div>
  );
}

function FlightCard({ flight }: { flight: (typeof flights)[number] }) {
  const [open, setOpen] = useState(false);
  return (
    <Card className="group overflow-hidden lift">
      <div className="flex flex-col 2xl:flex-row">
        <div className="flex min-w-0 flex-1 flex-col gap-5 p-5 sm:flex-row sm:items-center">
          <div className="flex items-center gap-3.5 sm:w-[170px] sm:shrink-0">
            <AirlineLogo name={flight.airline} size={52} />
            <div>
              <p className="text-[15px] font-bold">{flight.airline}</p>
              <p className="text-[12.5px] font-medium text-muted-foreground">{flight.code}</p>
            </div>
          </div>

          <div className="flex flex-1 items-center gap-4">
            <div>
              <p className="text-[30px] leading-none font-extrabold tracking-[-0.03em]">{flight.depart}</p>
              <p className="mt-1 text-[12px] font-bold tracking-[0.12em] text-muted-foreground">
                {flight.departCode}
              </p>
            </div>
            <div className="flex min-w-[110px] flex-1 flex-col items-center gap-1.5">
              <span className="text-[12px] font-semibold text-secondary-foreground">{flight.duration}</span>
              <span className="flex w-full items-center">
                <span className="size-2 rounded-full border-2 border-brand" />
                <span className="h-0 flex-1 border-t-2 border-dashed border-ink/20" />
                <Plane className="size-4 rotate-45 text-ink" />
                <span className="h-0 flex-1 border-t-2 border-dashed border-ink/20" />
                <span className="size-2 rounded-full bg-brand" />
              </span>
              <span className="rounded-full bg-success-bg px-2 py-0.5 text-[11px] font-bold text-success-text">
                {flight.stops}
              </span>
            </div>
            <div className="text-right">
              <p className="text-[30px] leading-none font-extrabold tracking-[-0.03em]">{flight.arrive}</p>
              <p className="mt-1 text-[12px] font-bold tracking-[0.12em] text-muted-foreground">
                {flight.arriveCode}
              </p>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-dashed border-border px-5 py-4 2xl:w-[200px] 2xl:flex-col 2xl:items-start 2xl:justify-center 2xl:border-t-0 2xl:border-l">
          <span className="flex items-center gap-2 text-[13px] font-medium text-secondary-foreground">
            <Briefcase className="size-4" /> {flight.checkedBag}
          </span>
          <span className="flex items-center gap-2 text-[13px] font-medium text-secondary-foreground">
            <Luggage className="size-4" /> {flight.cabinBag}
          </span>
          <div className="flex items-center gap-3 text-[12.5px] font-semibold">
            <button className="text-ink underline decoration-lime-500 decoration-2 underline-offset-4 hover:decoration-ink">
              Fare Rules
            </button>
            <button
              onClick={() => setOpen((o) => !o)}
              aria-expanded={open}
              className="flex items-center gap-1 text-secondary-foreground hover:text-ink"
            >
              View Details
              <ChevronDown className={cn("size-3.5 transition-transform duration-200", open && "rotate-180")} />
            </button>
          </div>
        </div>

        <div className="flex items-center justify-between gap-5 bg-surface px-5 py-4 2xl:w-[200px] 2xl:flex-col 2xl:items-stretch 2xl:justify-center 2xl:border-l 2xl:border-border">
          <div className="2xl:text-left">
            <p className="text-[11px] font-bold tracking-[0.12em] text-muted-foreground">USD</p>
            <p className="text-[32px] leading-none font-extrabold tracking-[-0.03em]">{flight.price}</p>
            <p className="mt-1 text-[12px] text-muted-foreground">per traveller</p>
          </div>
          <Link to="/flights/book">
            <Button className="w-[120px] 2xl:w-full">Select</Button>
          </Link>
        </div>
      </div>

      <div
        className={cn(
          "grid overflow-hidden transition-all duration-200 ease-out",
          open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0",
        )}
      >
        <div className="min-h-0">
          <div className="m-3 mt-0 rounded-2xl bg-brand p-4 text-[13px] text-white/70">
            <p className="font-bold text-white">
              {flight.airline} {flight.id} · Economy (Y)
            </p>
            <p className="mt-1">
              {flight.departCode} {flight.depart} → {flight.arriveCode} {flight.arrive} · {flight.duration} ·{" "}
              {flight.stops}
            </p>
            <p className="mt-1">
              Baggage: {flight.checkedBag} check-in + {flight.cabinBag} cabin · Complimentary meal · Seat
              selection at check-in
            </p>
          </div>
        </div>
      </div>
    </Card>
  );
}

function FlightResultsPage() {
  const [stops, setStops] = useState<string[]>(["Direct"]);
  const [airlines, setAirlines] = useState<string[]>(["Oman Air"]);
  const [depTime, setDepTime] = useState<[number, number]>([0, 24]);
  const [arrTime, setArrTime] = useState<[number, number]>([0, 24]);
  const [tab, setTab] = useState("recommended");

  const toggle = (list: string[], set: (v: string[]) => void, name: string) =>
    set(list.includes(name) ? list.filter((n) => n !== name) : [...list, name]);

  const clearAll = () => {
    setStops([]);
    setAirlines([]);
    setDepTime([0, 24]);
    setArrTime([0, 24]);
  };

  const shown = flights.filter((f) => airlines.length === 0 || airlines.includes(f.airline));

  return (
    <AppShell active="flights" service="flight" user={{ initials: "AR", name: "Ayush" }}>
      <section className="relative overflow-hidden rounded-[18px] bg-brand p-6 text-white sm:p-8">
        <div className="pointer-events-none absolute inset-0 bg-grid [mask-image:linear-gradient(to_left,black,transparent_70%)]" />
        <div className="relative flex flex-wrap items-center gap-x-8 gap-y-5">
          <div className="flex items-center gap-4">
            <span className="font-display text-[32px] leading-none sm:text-[38px]">Muscat (MCT)</span>
            <span className="flex size-10 items-center justify-center rounded-full bg-lime-400 text-ink">
              <ArrowLeftRight className="size-4" />
            </span>
            <span className="font-display text-[32px] leading-none sm:text-[38px]">Dubai (DXB)</span>
          </div>
          <div className="flex flex-wrap items-center gap-2 text-[13px] font-semibold">
            {["Tue, 12 Nov 2026 – Fri, 15 Nov 2026", "1 Traveller", "Economy"].map((t) => (
              <span key={t} className="rounded-full border border-white/15 px-3 py-1.5 text-white/80">
                {t}
              </span>
            ))}
          </div>
          <Link to="/flights" className="ml-auto">
            <Button variant="lime">Modify Search</Button>
          </Link>
        </div>
      </section>

      <div className="mt-6 flex flex-col gap-6 lg:flex-row">
        <Card className="h-fit shrink-0 space-y-5 p-5 lg:sticky lg:top-24 lg:w-[270px]">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-[21px] leading-none">Filter Results</h2>
            <button onClick={clearAll} className="text-[13px] font-semibold text-secondary-foreground hover:text-ink">
              Clear All
            </button>
          </div>

          <FilterSection title="Stops">
            <ul className="space-y-3">
              {stopFilters.map((s) => (
                <li key={s.name} className="flex items-center justify-between gap-2">
                  <Checkbox
                    checked={stops.includes(s.name)}
                    onChange={() => toggle(stops, setStops, s.name)}
                    label={s.name}
                  />
                  <span className="text-[12.5px] font-medium text-muted-foreground">USD {s.price}</span>
                </li>
              ))}
            </ul>
          </FilterSection>

          <FilterSection title="Departure Time (MCT)">
            <RangeSlider label="Departure time" value={depTime} onChange={setDepTime} />
            <p className="mt-2 text-[13px] font-semibold">
              {String(depTime[0]).padStart(2, "0")}:00 – {String(depTime[1]).padStart(2, "0")}:00
            </p>
          </FilterSection>

          <FilterSection title="Arrival Time (DXB)">
            <RangeSlider label="Arrival time" value={arrTime} onChange={setArrTime} />
            <p className="mt-2 text-[13px] font-semibold">
              {String(arrTime[0]).padStart(2, "0")}:00 – {String(arrTime[1]).padStart(2, "0")}:00
            </p>
          </FilterSection>

          <FilterSection title="Airlines">
            <ul className="space-y-3">
              {airlineFilters.map((a) => (
                <li key={a.name} className="flex items-center justify-between gap-2">
                  <Checkbox
                    checked={airlines.includes(a.name)}
                    onChange={() => toggle(airlines, setAirlines, a.name)}
                    label={a.name}
                  />
                  <span className="text-[12.5px] font-medium text-muted-foreground">USD {a.price}</span>
                </li>
              ))}
            </ul>
            <Button variant="link" className="mt-4 text-[13px]">
              Show more
            </Button>
          </FilterSection>
        </Card>

        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center justify-between gap-4 rounded-full border border-border bg-card py-1 pr-1 pl-2">
            <UnderlineTabs
              value={tab}
              onChange={setTab}
              options={[
                { value: "recommended", label: "Recommended (42)" },
                { value: "lowest", label: "Lowest Price (38)" },
                { value: "shortest", label: "Shortest Duration (15)" },
              ]}
            />
            <div className="flex items-center gap-2">
              <span className="text-[13px] font-medium text-muted-foreground">Sort by</span>
              <span className="relative">
                <select
                  aria-label="Sort by"
                  className="h-10 appearance-none rounded-full bg-muted pr-9 pl-4 text-[13.5px] font-semibold outline-none"
                >
                  <option>Recommended</option>
                  <option>Price (low to high)</option>
                  <option>Duration</option>
                </select>
                <ChevronDown className="pointer-events-none absolute top-1/2 right-3 size-4 -translate-y-1/2 text-secondary-foreground" />
              </span>
            </div>
          </div>

          <div className="mt-4 space-y-3">
            {shown.length ? (
              shown.map((f) => <FlightCard key={f.id} flight={f} />)
            ) : (
              <Card className="p-12 text-center">
                <p className="font-display text-[24px]">No flights match your filters</p>
                <Button variant="link" className="mt-3" onClick={clearAll}>
                  Clear All
                </Button>
              </Card>
            )}
          </div>
        </div>
      </div>
    </AppShell>
  );
}
