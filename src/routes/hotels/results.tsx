import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import {
  Building2,
  CalendarDays,
  ChevronDown,
  Dumbbell,
  Heart,
  MapPin,
  Presentation,
  ShipWheel,
  User,
  Utensils,
  Wifi,
} from "lucide-react";
import { AppShell } from "@/components/layout/AppShell";
import {
  Button,
  Card,
  Checkbox,
  Chip,
  PolicyBadge,
  RangeSlider,
  Stars,
  UnderlineTabs,
} from "@/components/ui/primitives";
import {
  amenityFilters,
  hotelPolicyFilters,
  hotels,
  starFilters,
} from "@/data/travel";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/hotels/results")({
  head: () => ({
    meta: [
      { title: "Dubai Hotels | TravGenie Corporate Travel" },
      {
        name: "description",
        content:
          "Company-preferred Dubai hotels for 12–15 Nov 2026 with nightly corporate rates, policy badges and amenities.",
      },
      { property: "og:title", content: "Dubai Hotels | TravGenie" },
      {
        property: "og:description",
        content: "In-policy Dubai stays from USD 75 per night.",
      },
    ],
  }),
  component: HotelResultsPage,
});

const amenityIcons: Record<string, typeof Wifi> = {
  "Free Wi-Fi": Wifi,
  "Breakfast Included": Utensils,
  "Airport Shuttle": ShipWheel,
  "Meeting Facilities": Presentation,
  Gym: Dumbbell,
};

function FilterSection({
  title,
  suffix,
  children,
}: {
  title: string;
  suffix?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="border-t border-dashed border-border pt-5 first:border-t-0 first:pt-0">
      <h3 className="eyebrow mb-3.5 text-[10.5px] text-muted-foreground">
        {title}
        {suffix ? <span className="tracking-normal normal-case"> {suffix}</span> : null}
      </h3>
      {children}
    </div>
  );
}

function HotelCard({ hotel }: { hotel: (typeof hotels)[number] }) {
  const [fav, setFav] = useState(false);
  return (
    <Card className="group flex flex-col overflow-hidden lift sm:flex-row">
      <div className="relative shrink-0 overflow-hidden sm:w-[280px]">
        <img
          src={hotel.image}
          alt={hotel.name}
          loading="lazy"
          className="h-[200px] w-full object-cover transition-transform duration-500 group-hover:scale-105 sm:h-full"
        />
        <span className="absolute top-3 left-3">
          <PolicyBadge kind={hotel.policy} />
        </span>
        <button
          onClick={() => setFav((f) => !f)}
          aria-label={fav ? "Remove from favourites" : "Add to favourites"}
          className="absolute top-3 right-3 flex size-9 items-center justify-center rounded-full bg-card/90 backdrop-blur"
        >
          <Heart className={cn("size-4 transition-colors", fav ? "fill-destructive text-destructive" : "text-ink")} />
        </button>
      </div>

      <div className="flex min-w-0 flex-1 flex-col justify-center gap-2.5 p-5">
        <Stars count={hotel.stars} />
        <h3 className="font-display text-[24px] leading-[1.02]">{hotel.name}</h3>
        <p className="flex items-center gap-1.5 text-[13.5px] font-medium text-secondary-foreground">
          <MapPin className="size-4" />
          {hotel.area} · {hotel.distance}
        </p>
        <div className="mt-1 flex flex-wrap gap-1.5">
          {hotel.amenities.map((a) => (
            <Chip key={a}>{a}</Chip>
          ))}
        </div>
      </div>

      <div className="flex shrink-0 items-center justify-between gap-4 border-t border-dashed border-border bg-surface p-5 sm:w-[200px] sm:flex-col sm:items-stretch sm:justify-center sm:border-t-0 sm:border-l">
        <div>
          <p className="text-[11px] font-bold tracking-[0.12em] text-muted-foreground">USD</p>
          <p className="text-[34px] leading-none font-extrabold tracking-[-0.03em]">{hotel.price}</p>
          <p className="mt-1 text-[12px] text-muted-foreground">per night</p>
        </div>
        <Link to="/hotels/book">
          <Button className="w-[140px] sm:w-full">Select Room</Button>
        </Link>
      </div>
    </Card>
  );
}

function HotelResultsPage() {
  const [policies, setPolicies] = useState<string[]>(["within"]);
  const [stars, setStars] = useState<number[]>([5]);
  const [price, setPrice] = useState<[number, number]>([0, 500]);
  const [tab, setTab] = useState("all");

  return (
    <AppShell active="hotels" service="hotel" user={{ initials: "AR", name: "Ayush" }}>
      <section className="relative overflow-hidden rounded-[18px] bg-brand p-6 text-white sm:p-8">
        <div className="pointer-events-none absolute inset-0 bg-grid [mask-image:linear-gradient(to_left,black,transparent_70%)]" />
        <div className="relative flex flex-wrap items-center gap-x-8 gap-y-5">
          <div className="flex items-center gap-4">
            <span className="flex size-12 items-center justify-center rounded-2xl bg-lime-400 text-ink">
              <MapPin className="size-5" />
            </span>
            <span>
              <span className="eyebrow block text-[10px] text-white/50">Hotel Search</span>
              <span className="font-display block text-[30px] leading-none sm:text-[34px]">
                Dubai, United Arab Emirates
              </span>
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-2 text-[13px] font-semibold">
            <span className="flex items-center gap-2 rounded-full border border-white/15 px-3 py-1.5 text-white/80">
              <CalendarDays className="size-4" /> Tue, 12 Nov 2026
            </span>
            <span className="flex items-center gap-2 rounded-full border border-white/15 px-3 py-1.5 text-white/80">
              <CalendarDays className="size-4" /> Fri, 15 Nov 2026
            </span>
            <span className="flex items-center gap-2 rounded-full border border-white/15 px-3 py-1.5 text-white/80">
              <User className="size-4" /> 1 Room, 1 Guest
            </span>
          </div>
          <Link to="/hotels" className="ml-auto">
            <Button variant="lime">Modify Search</Button>
          </Link>
        </div>
      </section>

      <div className="mt-6 flex flex-col gap-6 lg:flex-row">
        <Card className="h-fit shrink-0 space-y-5 p-5 lg:sticky lg:top-24 lg:w-[270px]">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-[21px] leading-none">Filter Results</h2>
            <button
              onClick={() => {
                setPolicies([]);
                setStars([]);
                setPrice([0, 500]);
              }}
              className="text-[13px] font-semibold text-secondary-foreground hover:text-ink"
            >
              Clear All
            </button>
          </div>

          <FilterSection title="Company Policy">
            <ul className="space-y-3">
              {hotelPolicyFilters.map((p) => (
                <li key={p.id} className="flex items-center justify-between gap-2">
                  <Checkbox
                    checked={policies.includes(p.id)}
                    onChange={() =>
                      setPolicies(
                        policies.includes(p.id)
                          ? policies.filter((n) => n !== p.id)
                          : [...policies, p.id],
                      )
                    }
                    label={p.label}
                  />
                  <span className="text-[12.5px] font-medium text-muted-foreground">{p.count}</span>
                </li>
              ))}
            </ul>
          </FilterSection>

          <FilterSection title="Price Range" suffix="(USD per night)">
            <p className="text-[13px] font-semibold">
              USD {price[0]} – USD {price[1]}
            </p>
            <RangeSlider label="Price per night" min={0} max={500} value={price} onChange={setPrice} />
          </FilterSection>

          <FilterSection title="Star Rating">
            <ul className="space-y-3">
              {starFilters.map((s) => (
                <li key={s.stars} className="flex items-center justify-between gap-2">
                  <Checkbox
                    checked={stars.includes(s.stars)}
                    onChange={() =>
                      setStars(
                        stars.includes(s.stars) ? stars.filter((n) => n !== s.stars) : [...stars, s.stars],
                      )
                    }
                    label={<Stars count={s.stars} />}
                  />
                  <span className="text-[12.5px] font-medium text-muted-foreground">{s.count}</span>
                </li>
              ))}
            </ul>
          </FilterSection>

          <FilterSection title="Amenities">
            <ul className="space-y-3">
              {amenityFilters.map((a) => {
                const Icon = amenityIcons[a.name] ?? Building2;
                return (
                  <li key={a.name} className="flex items-center justify-between gap-2 text-[14px] font-medium">
                    <span className="flex items-center gap-2.5">
                      <span className="flex size-7 items-center justify-center rounded-lg bg-muted">
                        <Icon className="size-4" />
                      </span>
                      {a.name}
                    </span>
                    <span className="text-[12.5px] text-muted-foreground">{a.count}</span>
                  </li>
                );
              })}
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
                { value: "all", label: "All Hotels (312)" },
                { value: "preferred", label: "Company Preferred (48)" },
                { value: "near", label: "Near Me (52)" },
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
                  <option>Star rating</option>
                </select>
                <ChevronDown className="pointer-events-none absolute top-1/2 right-3 size-4 -translate-y-1/2 text-secondary-foreground" />
              </span>
            </div>
          </div>

          <div className="mt-4 space-y-3">
            {hotels.map((h) => (
              <HotelCard key={h.id} hotel={h} />
            ))}
          </div>
        </div>
      </div>
    </AppShell>
  );
}
