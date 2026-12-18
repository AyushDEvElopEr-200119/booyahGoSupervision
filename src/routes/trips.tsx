import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useState, type ReactNode } from "react";
import { QRCodeSVG } from "qrcode.react";
import {
  ArrowRight,
  Bell,
  BadgeCheck,
  BriefcaseBusiness,
  Building2,
  Calendar,
  CalendarDays,
  CheckCircle2,
  ChevronDown,
  Clock,
  Clock4,
  Coffee,
  Dumbbell,
  ExternalLink,
  FileDown,
  FileText,
  Headphones,
  Hotel,
  Info,
  MapPin,
  MoreHorizontal,
  PauseCircle,
  Plane,
  Plus,
  ShieldCheck,
  Star,
  Timer,
  Ticket,
  TicketCheck,
  TramFront,
  Car,
  Utensils,
  User,
  Waves,
  Wifi,
  X,
} from "lucide-react";
import {
  ArrowUpRight,
  Award,
  CircleCheck,
  Download,
  Globe2,
  LayoutGrid,
  Leaf,
  List,
  Luggage,
  Moon,
  PhoneCall,
  Receipt,
  Search,
  Sparkles,
  Wallet,
} from "lucide-react";
import hotelRoom from "@/assets/hotel-room.jpg";
import dubaiSkyline from "@/assets/dubai-skyline.jpg";
import bangalorePalace from "@/assets/bangalore-palace.jpg";
import londonBigben from "@/assets/london-bigben.jpg";
import hotelDowntown from "@/assets/hotel-downtown.jpg";
import hotelCreek from "@/assets/hotel-creek.jpg";
import { Logo } from "@/components/brand/Logo";
import { NotificationDropdown } from "@/components/layout/NotificationDropdown";
import { UserProfileMenu } from "@/components/layout/UserProfileMenu";
import { AppShell, PageHeader } from "@/components/layout/AppShell";
import { cn } from "@/lib/utils";
import airplaneSunset from "@/assets/airplane-sunset.jpg";

export const Route = createFileRoute("/trips")({
  validateSearch: (search: Record<string, unknown>) => ({
    ticket: typeof search["ticket"] === "string" ? search["ticket"] : undefined,
    view: search["view"] === "hotel" ? ("hotel" as const) : ("flight" as const),
  }),
  head: () => ({
    meta: [
      { title: "My Trips | TravGenie — Corporate Business Travel" },
      {
        name: "description",
        content:
          "Manage all your corporate business trips, flights, and hotel bookings in one place.",
      },
      { property: "og:title", content: "My Trips | TravGenie" },
      {
        property: "og:description",
        content: "Manage all your business trips in one place.",
      },
    ],
  }),
  component: MyTripsPage,
});

type TripStatus = "Confirmed" | "Pending Approval" | "On Hold" | "Completed" | "Cancelled";
type FlightTripType = "one-way" | "round-trip" | "multi-city";

interface FlightLeg {
  route: string;
  date: string;
  airline: string;
  flightNumber: string;
  departTime: string;
  arriveTime: string;
  seat: string;
  terminal: string;
  gate: string;
  cabin: string;
  bookingDate?: string;
  ticketIssueDate?: string;
  ticketNumber?: string;
  frequentFlyerNumber?: string;
  baggageAllowance?: string;
  cabinBaggage?: string;
  meal?: string;
  duration?: string;
}

interface HotelStay {
  name: string;
  image?: string;
  stayDates: string;
  roomType: string;
  checkIn: string;
  checkOut: string;
  address: string;
  confirmationCode: string;
  voucherId?: string;
  propertyBrand?: string;
  rating?: number;
  guestCount?: string;
  nights: number;
  roomRate: number;
  taxes: number;
  amenities?: string[];
  cancellationPolicy?: string;
  bookingDate?: string;
  voucherIssuedDate?: string;
}

interface TripItem {
  id: string;
  destination: string;
  dateRange: string;
  travellerCount: string;
  image: string;
  flight: {
    tripType: FlightTripType;
    additionalLegs?: FlightLeg[];
  } & FlightLeg;
  hotel: HotelStay & { additionalStays?: HotelStay[] };
  status: TripStatus;
  policyNote: string;
  amount: string;
}

const upcomingTripsList: TripItem[] = [
  {
    id: "TG264875",
    destination: "Dubai, UAE",
    dateRange: "12 Nov 2026 – 15 Nov 2026",
    travellerCount: "1 Traveller",
    image: dubaiSkyline,
    flight: {
      tripType: "round-trip",
      route: "MCT → DXB",
      date: "12 Nov 2026",
      airline: "Oman Air",
      flightNumber: "WY 611",
      departTime: "10:00 AM (MCT)",
      arriveTime: "11:30 AM (DXB)",
      seat: "12A",
      terminal: "Terminal 1",
      gate: "Gate B14",
      cabin: "Business Class",
      bookingDate: "05 Nov 2026",
      ticketIssueDate: "05 Nov 2026",
      additionalLegs: [
        {
          route: "DXB → MCT",
          date: "15 Nov 2026",
          airline: "Oman Air",
          flightNumber: "WY 612",
          departTime: "06:30 PM (DXB)",
          arriveTime: "07:45 PM (MCT)",
          seat: "12A",
          terminal: "Terminal 1",
          gate: "Gate A06",
          cabin: "Business Class",
        },
      ],
    },
    hotel: {
      name: "Rove Downtown Dubai",
      image: hotelDowntown,
      stayDates: "12 Nov – 15 Nov 2026",
      roomType: "Standard Room (1 King Bed)",
      checkIn: "12 Nov 2026, 3:00 PM",
      checkOut: "15 Nov 2026, 12:00 PM",
      address: "312 Al Mustaqbal Street, Downtown Dubai, Dubai, UAE",
      confirmationCode: "RD-998241",
      voucherId: "HTG24874",
      propertyBrand: "ROVE HOTELS",
      rating: 5,
      guestCount: "1 Adult",
      nights: 3,
      roomRate: 210,
      taxes: 36,
      amenities: ["Free Wi-Fi", "Breakfast", "Fitness Centre", "Swimming Pool", "24/7 Front Desk"],
      cancellationPolicy:
        "Free cancellation until 10 Nov 2026, 3:00 PM (local time). After this time, a one-night charge may apply as per hotel policy.",
      bookingDate: "05 Nov 2026",
      voucherIssuedDate: "05 Nov 2026",
    },
    status: "Confirmed",
    policyNote: "Within Policy — Corporate rate negotiated with Oman Air & Rove Hotels.",
    amount: "USD 442",
  },
  {
    id: "TG264876",
    destination: "Bangalore, India",
    dateRange: "03 Dec 2026 – 06 Dec 2026",
    travellerCount: "1 Traveller",
    image: bangalorePalace,
    flight: {
      tripType: "one-way",
      route: "MCT → BLR",
      date: "03 Dec 2026",
      airline: "Air India",
      flightNumber: "AI 972",
      departTime: "01:45 PM (MCT)",
      arriveTime: "06:50 PM (BLR)",
      seat: "14C",
      terminal: "Terminal 2",
      gate: "Gate C08",
      cabin: "Economy Class",
    },
    hotel: {
      name: "Taj MG Road",
      image: hotelRoom,
      stayDates: "03 Dec – 06 Dec 2026",
      roomType: "Deluxe King Room",
      checkIn: "03 Dec 2026, 2:00 PM",
      checkOut: "06 Dec 2026, 12:00 PM",
      address: "41/3, Mahatma Gandhi Rd, Yellappa Garden, Bengaluru",
      confirmationCode: "TAJ-771249",
      nights: 3,
      roomRate: 145,
      taxes: 42,
    },
    status: "Pending Approval",
    policyNote: "Awaiting Finance Manager sign-off (Exceeds domestic budget threshold).",
    amount: "USD 680",
  },
  {
    id: "TG264877",
    destination: "London, UK",
    dateRange: "10 Jan 2027 – 12 Jan 2027",
    travellerCount: "1 Traveller",
    image: londonBigben,
    flight: {
      tripType: "multi-city",
      route: "MCT → LHR",
      date: "10 Jan 2027",
      airline: "British Airways",
      flightNumber: "BA 124",
      departTime: "08:15 AM (MCT)",
      arriveTime: "01:20 PM (LHR)",
      seat: "22K",
      terminal: "Terminal 5",
      gate: "Gate A10",
      cabin: "Club World",
      additionalLegs: [
        {
          route: "LHR → CDG",
          date: "11 Jan 2027",
          airline: "British Airways",
          flightNumber: "BA 304",
          departTime: "10:30 AM (LHR)",
          arriveTime: "12:50 PM (CDG)",
          seat: "18A",
          terminal: "Terminal 5",
          gate: "Gate B12",
          cabin: "Club Europe",
        },
        {
          route: "CDG → MCT",
          date: "12 Jan 2027",
          airline: "British Airways",
          flightNumber: "BA 78",
          departTime: "03:15 PM (CDG)",
          arriveTime: "12:10 AM (+1) (MCT)",
          seat: "18A",
          terminal: "Terminal 2E",
          gate: "Gate K18",
          cabin: "Club World",
        },
      ],
    },
    hotel: {
      name: "Hilton London",
      image: hotelDowntown,
      stayDates: "10 Jan – 11 Jan 2027",
      roomType: "Executive Queen Room",
      checkIn: "10 Jan 2027, 3:00 PM",
      checkOut: "11 Jan 2027, 11:00 AM",
      address: "22 Park Ln, Mayfair, London W1K 1BE, UK",
      confirmationCode: "HL-443901",
      nights: 1,
      roomRate: 240,
      taxes: 30,
      additionalStays: [
        {
          name: "Hotel Le Marais",
          image: hotelCreek,
          stayDates: "11 Jan – 12 Jan 2027",
          roomType: "Superior Double",
          checkIn: "11 Jan 2027, 3:00 PM",
          checkOut: "12 Jan 2027, 11:00 AM",
          address: "Rue de Turenne, 75003 Paris, France",
          confirmationCode: "HLM-551027",
          nights: 1,
          roomRate: 180,
          taxes: 24,
        },
      ],
    },
    status: "On Hold",
    policyNote: "Held for 24h at locked corporate tariff. Auto-confirms upon ticketing.",
    amount: "USD 1,280",
  },
  {
    id: "TG264878",
    destination: "Singapore",
    dateRange: "18 Feb 2027 – 22 Feb 2027",
    travellerCount: "1 Traveller",
    image: hotelDowntown,
    flight: {
      tripType: "round-trip",
      route: "MCT → SIN",
      date: "18 Feb 2027",
      airline: "Singapore Airlines",
      flightNumber: "SQ 491",
      departTime: "09:20 AM (MCT)",
      arriveTime: "08:15 PM (SIN)",
      seat: "16A",
      terminal: "Terminal 3",
      gate: "Gate B04",
      cabin: "Economy Class",
      additionalLegs: [
        {
          route: "SIN → MCT",
          date: "22 Feb 2027",
          airline: "Singapore Airlines",
          flightNumber: "SQ 492",
          departTime: "10:30 AM (SIN)",
          arriveTime: "01:45 PM (MCT)",
          seat: "16A",
          terminal: "Terminal 3",
          gate: "Gate C12",
          cabin: "Economy Class",
        },
      ],
    },
    hotel: {
      name: "Marina Bay Business Hotel",
      image: hotelDowntown,
      stayDates: "18 Feb – 22 Feb 2027",
      roomType: "Business King Room",
      checkIn: "18 Feb 2027, 3:00 PM",
      checkOut: "22 Feb 2027, 11:00 AM",
      address: "Marina Bay, Singapore",
      confirmationCode: "MBB-202718",
      nights: 4,
      roomRate: 240,
      taxes: 64,
    },
    status: "Confirmed",
    policyNote: "Round-trip flight and hotel stay confirmed within company policy.",
    amount: "USD 1,024",
  },
  {
    id: "TG264879",
    destination: "Abu Dhabi & Bangkok",
    dateRange: "08 Mar 2027 – 14 Mar 2027",
    travellerCount: "1 Traveller",
    image: dubaiSkyline,
    flight: {
      tripType: "multi-city",
      route: "MCT → AUH",
      date: "08 Mar 2027",
      airline: "Etihad Airways",
      flightNumber: "EY 387",
      departTime: "09:00 AM (MCT)",
      arriveTime: "10:10 AM (AUH)",
      seat: "14A",
      terminal: "Terminal 1",
      gate: "Gate A08",
      cabin: "Business Class",
      additionalLegs: [
        {
          route: "AUH → BKK",
          date: "11 Mar 2027",
          airline: "Etihad Airways",
          flightNumber: "EY 406",
          departTime: "09:30 AM (AUH)",
          arriveTime: "06:15 PM (BKK)",
          seat: "14A",
          terminal: "Terminal A",
          gate: "Gate C22",
          cabin: "Business Class",
        },
        {
          route: "BKK → MCT",
          date: "14 Mar 2027",
          airline: "Etihad Airways",
          flightNumber: "EY 405",
          departTime: "08:00 PM (BKK)",
          arriveTime: "11:20 PM (MCT)",
          seat: "14A",
          terminal: "Terminal 1",
          gate: "Gate D11",
          cabin: "Business Class",
        },
      ],
    },
    hotel: {
      name: "Grand Millennium Al Wahda",
      image: hotelRoom,
      stayDates: "08 Mar – 11 Mar 2027",
      roomType: "Club Room",
      checkIn: "08 Mar 2027, 3:00 PM",
      checkOut: "11 Mar 2027, 11:00 AM",
      address: "Hazza Bin Zayed Street, Abu Dhabi, UAE",
      confirmationCode: "GMA-30827",
      nights: 3,
      roomRate: 220,
      taxes: 48,
      additionalStays: [
        {
          name: "Bangkok Marriott Hotel Sukhumvit",
          image: hotelCreek,
          stayDates: "11 Mar – 14 Mar 2027",
          roomType: "Deluxe City View",
          checkIn: "11 Mar 2027, 3:00 PM",
          checkOut: "14 Mar 2027, 11:00 AM",
          address: "Sukhumvit Road, Bangkok, Thailand",
          confirmationCode: "BMS-31127",
          nights: 3,
          roomRate: 190,
          taxes: 42,
        },
      ],
    },
    status: "Confirmed",
    policyNote: "Multi-city itinerary with two hotel stays confirmed within policy.",
    amount: "USD 1,400",
  },
];

const pastTripsList: TripItem[] = [
  {
    id: "TG264850",
    destination: "Singapore",
    dateRange: "14 Aug 2026 – 18 Aug 2026",
    travellerCount: "1 Traveller",
    image: hotelDowntown,
    flight: {
      tripType: "round-trip",
      route: "MCT → SIN",
      date: "14 Aug 2026",
      airline: "Singapore Airlines",
      flightNumber: "SQ 491",
      departTime: "09:20 AM (MCT)",
      arriveTime: "08:15 PM (SIN)",
      seat: "16A",
      terminal: "Terminal 3",
      gate: "Gate B04",
      cabin: "Economy Class",
    },
    hotel: {
      name: "Marina Bay Sands",
      image: hotelDowntown,
      stayDates: "14 Aug – 18 Aug 2026",
      roomType: "Deluxe King Bay View",
      checkIn: "14 Aug 2026, 3:00 PM",
      checkOut: "18 Aug 2026, 11:00 AM",
      address: "10 Bayfront Ave, Singapore 018956",
      confirmationCode: "MBS-893120",
      nights: 4,
      roomRate: 300,
      taxes: 80,
    },
    status: "Completed",
    policyNote: "Completed successfully. Expense report reconciled.",
    amount: "USD 1,450",
  },
  {
    id: "TG264842",
    destination: "Paris, France",
    dateRange: "02 Jul 2026 – 07 Jul 2026",
    travellerCount: "1 Traveller",
    image: hotelCreek,
    flight: {
      tripType: "one-way",
      route: "MCT → CDG",
      date: "02 Jul 2026",
      airline: "Air France",
      flightNumber: "AF 663",
      departTime: "11:00 PM (MCT)",
      arriveTime: "05:40 AM (CDG)",
      seat: "11B",
      terminal: "Terminal 2E",
      gate: "Gate K32",
      cabin: "Premium Economy",
    },
    hotel: {
      name: "Hotel Le Marais",
      image: hotelCreek,
      stayDates: "02 Jul – 07 Jul 2026",
      roomType: "Superior Double",
      checkIn: "03 Jul 2026, 2:00 PM",
      checkOut: "07 Jul 2026, 12:00 PM",
      address: "Rue de Turenne, 75003 Paris, France",
      confirmationCode: "HLM-31902",
      nights: 5,
      roomRate: 150,
      taxes: 50,
    },
    status: "Completed",
    policyNote: "Completed successfully.",
    amount: "USD 980",
  },
];

const cancelledTripsList: TripItem[] = [
  {
    id: "TG264830",
    destination: "Doha, Qatar",
    dateRange: "15 Sep 2026 – 18 Sep 2026",
    travellerCount: "1 Traveller",
    image: hotelRoom,
    flight: {
      tripType: "one-way",
      route: "MCT → DOH",
      date: "15 Sep 2026",
      airline: "Qatar Airways",
      flightNumber: "QR 1125",
      departTime: "07:30 AM (MCT)",
      arriveTime: "08:10 AM (DOH)",
      seat: "08C",
      terminal: "Terminal 1",
      gate: "Gate 12",
      cabin: "Business Class",
    },
    hotel: {
      name: "W Doha",
      image: hotelRoom,
      stayDates: "15 Sep – 18 Sep 2026",
      roomType: "Spectacular Room",
      checkIn: "15 Sep 2026, 3:00 PM",
      checkOut: "18 Sep 2026, 12:00 PM",
      address: "West Bay, Doha, Qatar",
      confirmationCode: "WD-110294",
      nights: 3,
      roomRate: 80,
      taxes: 45,
    },
    status: "Cancelled",
    policyNote: "Meeting rescheduled by client. Full credit voucher issued.",
    amount: "USD 320",
  },
];

function getFlightCardSummary(flight: TripItem["flight"]) {
  const routes = [flight.route, ...(flight.additionalLegs ?? []).map((leg) => leg.route)];
  const stops = routes.map((route) => route.split(" → "));
  const cities = stops.length
    ? [stops[0][0], ...stops.map((route) => route[1])].filter((city): city is string =>
        Boolean(city),
      )
    : [];

  return {
    label:
      flight.tripType === "round-trip"
        ? "Round Trip"
        : flight.tripType === "multi-city"
          ? `Multi-city · ${routes.length} flights`
          : "One Way",
    route:
      flight.tripType === "round-trip" && cities.length > 1
        ? `${cities[0]} ↔ ${cities[1]}`
        : flight.tripType === "multi-city"
          ? cities.join(" → ")
          : flight.route,
  };
}

export function MyTripsPage() {
  const { ticket, view } = Route.useSearch();
  const [activeTab, setActiveTab] = useState<"upcoming" | "past" | "cancelled">("upcoming");
  const [isNewBookingOpen, setIsNewBookingOpen] = useState(false);
  const [layout, setLayout] = useState<"list" | "grid">("list");
  const [searchText, setSearchText] = useState("");
  const [typeFilter, setTypeFilter] = useState<"all" | FlightTripType>("all");
  const navigate = useNavigate();
  const allTrips = [...upcomingTripsList, ...pastTripsList, ...cancelledTripsList];
  const selectedTrip = allTrips.find((trip) => trip.id === ticket);

  if (ticket) {
    return selectedTrip ? (
      <TripDetailsPage
        trip={selectedTrip}
        view={view}
        onViewChange={(nextView) =>
          navigate({ to: "/trips", search: { ticket: selectedTrip.id, view: nextView } })
        }
        onBack={() => navigate({ to: "/trips", search: { ticket: undefined, view: "flight" } })}
      />
    ) : (
      <main className="flex min-h-screen flex-col items-center justify-center gap-4 bg-canvas p-6 text-center">
        <h1 className="font-display text-[34px] leading-none text-ink">Trip not found</h1>
        <p className="text-sm text-secondary-foreground">
          This trip may have been removed or the link is invalid.
        </p>
        <button
          onClick={() => navigate({ to: "/trips", search: { ticket: undefined, view: "flight" } })}
          className="rounded-full bg-brand px-5 py-2.5 text-sm font-semibold text-white hover:bg-brand-2"
        >
          Back to My Trips
        </button>
      </main>
    );
  }

  const trips =
    activeTab === "upcoming"
      ? upcomingTripsList
      : activeTab === "past"
        ? pastTripsList
        : cancelledTripsList;

  const query = searchText.trim().toLowerCase();
  const visibleTrips = trips.filter(
    (t) =>
      (typeFilter === "all" || t.flight.tripType === typeFilter) &&
      (!query ||
        [t.destination, t.id, t.hotel.name, t.flight.route, t.flight.airline]
          .join(" ")
          .toLowerCase()
          .includes(query)),
  );
  const nextTrip = upcomingTripsList[0]!;
  const upcomingNights = upcomingTripsList.reduce(
    (s, t) => s + t.hotel.nights + (t.hotel.additionalStays ?? []).reduce((a, h) => a + h.nights, 0),
    0,
  );
  const upcomingSpend = upcomingTripsList.reduce((s, t) => s + parseAmount(t.amount), 0);
  const upcomingFlights = upcomingTripsList.reduce((s, t) => s + 1 + (t.flight.additionalLegs?.length ?? 0), 0);
  const tabs = [
    { key: "upcoming" as const, label: "Upcoming Trips", count: upcomingTripsList.length },
    { key: "past" as const, label: "Past Trips", count: 12 },
    { key: "cancelled" as const, label: "Cancelled Trips", count: 2 },
  ];
  const openTrip = (id: string, nextView: "flight" | "hotel" = "flight") =>
    navigate({ to: "/trips", search: { ticket: id, view: nextView } });

  return (
    <AppShell active="trips">
      {/* ---------------------------------------------------------- header */}
      <header className="flex flex-wrap items-end justify-between gap-5 pt-2 fade-up">
        <div>
          <h1 className="font-display text-[24px] leading-tight text-ink sm:text-[26px]">
            My <em className="text-ink">Trips</em>
          </h1>
          <p className="mt-1 text-[14px] text-secondary-foreground">Manage all your business trips in one place.</p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={() => openTrip(nextTrip.id)}
            className="flex h-11 items-center gap-2 rounded-full border border-border bg-card px-4 text-[13px] font-bold transition-colors hover:border-brand"
          >
            <Ticket className="size-4" /> Next E-ticket
          </button>
          <button
            onClick={() => setIsNewBookingOpen(true)}
            className="flex h-11 items-center gap-2 rounded-full bg-brand px-5 text-[13px] font-bold text-white transition-colors hover:bg-brand-2"
          >
            <Plus className="size-4 text-lime-400" strokeWidth={2.5} /> New Booking
          </button>
        </div>
      </header>

      {/* ----------------------------------------------------------- stats */}
      <section className="mt-6 grid grid-cols-2 gap-3 lg:grid-cols-4">
        {[
          { icon: Luggage, label: "Upcoming trips", value: String(upcomingTripsList.length), sub: "Next on 12 Nov", lime: true },
          { icon: Plane, label: "Flights booked", value: String(upcomingFlights), sub: "Across 5 airlines" },
          { icon: Moon, label: "Hotel nights", value: String(upcomingNights), sub: "7 hotel stays" },
          { icon: Wallet, label: "Upcoming spend", value: `USD ${upcomingSpend.toLocaleString()}`, sub: "1 trip awaiting approval" },
        ].map((s, i) => (
          <div
            key={s.label}
            className={cn(
              "group flex flex-col items-start gap-3 rounded-[14px] border p-4 fade-up lift sm:flex-row sm:items-center sm:gap-4",
              s.lime ? "border-lime-400 bg-lime-400" : "border-border bg-card",
            )}
            style={{ animationDelay: `${60 + i * 50}ms` }}
          >
            <span
              className={cn(
                "flex size-11 shrink-0 items-center justify-center rounded-2xl",
                s.lime ? "bg-brand text-lime-400" : "bg-muted text-ink transition-colors group-hover:bg-lime-400",
              )}
            >
              <s.icon className="size-5" />
            </span>
            <span className="min-w-0">
              <span className={cn("block text-[12px] font-semibold", s.lime ? "text-ink/70" : "text-secondary-foreground")}>
                {s.label}
              </span>
              <span className="block text-[22px] leading-tight sm:text-[24px] font-extrabold tracking-[-0.04em] text-ink">
                {s.value}
              </span>
              <span className={cn("block text-[11px]", s.lime ? "text-ink/60" : "text-muted-foreground")}>{s.sub}</span>
            </span>
          </div>
        ))}
      </section>

      {/* ---------------------------------------------------- next departure */}
      <NextDepartureCard trip={nextTrip} onOpen={openTrip} />

      {/* -------------------------------------------------------- main grid */}
      <div className="mt-6 grid gap-5 lg:grid-cols-12">
        <section className="min-w-0 lg:col-span-8">
          {/* toolbar */}
          <div className="rounded-[16px] border border-border bg-card p-3">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="no-scrollbar flex max-w-full gap-1 overflow-x-auto rounded-full bg-muted p-1">
                {tabs.map((t) => (
                  <button
                    key={t.key}
                    onClick={() => setActiveTab(t.key)}
                    aria-pressed={activeTab === t.key}
                    className={cn(
                      "flex shrink-0 items-center gap-2 rounded-full px-4 py-2 text-[13px] font-bold whitespace-nowrap transition-colors",
                      activeTab === t.key ? "bg-brand text-white" : "text-secondary-foreground hover:text-ink",
                    )}
                  >
                    {t.label}
                    <span
                      className={cn(
                        "rounded-full px-1.5 py-px text-[10.5px] font-extrabold",
                        activeTab === t.key ? "bg-lime-400 text-ink" : "bg-card text-secondary-foreground",
                      )}
                    >
                      {t.count}
                    </span>
                  </button>
                ))}
              </div>
              <div className="flex items-center gap-1 rounded-full bg-muted p-1">
                {(
                  [
                    { key: "list", icon: List, label: "List view" },
                    { key: "grid", icon: LayoutGrid, label: "Grid view" },
                  ] as const
                ).map((v) => (
                  <button
                    key={v.key}
                    aria-label={v.label}
                    aria-pressed={layout === v.key}
                    onClick={() => setLayout(v.key)}
                    className={cn(
                      "flex size-8 items-center justify-center rounded-full transition-colors",
                      layout === v.key ? "bg-card text-ink shadow-sm" : "text-secondary-foreground hover:text-ink",
                    )}
                  >
                    <v.icon className="size-4" />
                  </button>
                ))}
              </div>
            </div>
            <div className="mt-3 flex flex-wrap items-center gap-2 border-t border-dashed border-border pt-3">
              <label className="flex h-10 min-w-[220px] flex-1 items-center gap-2 rounded-full border border-border bg-surface px-4 transition-colors focus-within:border-brand">
                <Search className="size-4 text-muted-foreground" />
                <input
                  value={searchText}
                  onChange={(e) => setSearchText(e.target.value)}
                  placeholder="Search by destination, booking ID, hotel or airline"
                  className="w-full bg-transparent text-[13px] outline-none placeholder:text-muted-foreground"
                />
                {searchText ? (
                  <button aria-label="Clear search" onClick={() => setSearchText("")}>
                    <X className="size-3.5 text-muted-foreground hover:text-ink" />
                  </button>
                ) : null}
              </label>
              {(
                [
                  ["all", "All"],
                  ["one-way", "One Way"],
                  ["round-trip", "Round Trip"],
                  ["multi-city", "Multi-city"],
                ] as const
              ).map(([k, label]) => (
                <button
                  key={k}
                  onClick={() => setTypeFilter(k)}
                  className={cn(
                    "h-10 rounded-full border px-3.5 text-[12.5px] font-bold transition-colors",
                    typeFilter === k
                      ? "border-brand bg-brand text-white"
                      : "border-border bg-card text-secondary-foreground hover:border-brand hover:text-ink",
                  )}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          {/* list */}
          {visibleTrips.length === 0 ? (
            <div className="mt-4 flex flex-col items-center gap-3 rounded-[16px] border border-dashed border-border bg-card px-6 py-16 text-center">
              <span className="flex size-12 items-center justify-center rounded-2xl bg-muted">
                <Luggage className="size-5" />
              </span>
              <p className="text-[16px] text-secondary-foreground">No trips found in this category.</p>
              {searchText || typeFilter !== "all" ? (
                <button
                  onClick={() => {
                    setSearchText("");
                    setTypeFilter("all");
                  }}
                  className="rounded-full border border-border px-4 py-2 text-[12.5px] font-bold hover:border-brand"
                >
                  Clear filters
                </button>
              ) : null}
            </div>
          ) : (
            <div className={cn("mt-4 grid gap-3", layout === "grid" && "sm:grid-cols-2")}>
              {visibleTrips.map((trip, idx) =>
                layout === "grid" ? (
                  <TripGridCard key={trip.id} trip={trip} index={idx} onOpen={openTrip} />
                ) : (
                  <TripListCard key={trip.id} trip={trip} index={idx} onOpen={openTrip} />
                ),
              )}
            </div>
          )}
        </section>

        {/* ------------------------------------------------------ side rail */}
        <aside className="flex min-w-0 flex-col gap-5 lg:col-span-4">
          <ChecklistCard />
          <DocumentsCard trip={nextTrip} onOpen={openTrip} />
          <LoyaltyCard />
          <ExpenseCard />
          <SupportCard />
        </aside>
      </div>

      {/* ---------------------------------------------------- year in travel */}
      <YearInTravel />

      {/* 5. MODAL: NEW BOOKING CHOICE */}
      {isNewBookingOpen && (
        <NewBookingModal
          onClose={() => setIsNewBookingOpen(false)}
          onSelectFlight={() => {
            setIsNewBookingOpen(false);
            navigate({ to: "/flights" });
          }}
          onSelectHotel={() => {
            setIsNewBookingOpen(false);
            navigate({ to: "/hotels" });
          }}
        />
      )}
    </AppShell>
  );
}

/* ====================================================================== */
/*                         My Trips — list sections                       */
/* ====================================================================== */

type OpenTrip = (id: string, view?: "flight" | "hotel") => void;

const parseAmount = (s: string) => Number(s.replace(/[^\d.]/g, "")) || 0;

const airportCode = (s: string) => s.match(/\(([A-Z]{3})\)/)?.[1] ?? "";
const clockTime = (s: string) => s.replace(/\s*\([A-Z]{3}\)/, "");

function hotelSummary(trip: TripItem) {
  const stays = trip.hotel.additionalStays?.length ?? 0;
  return stays
    ? { name: `${stays + 1} Hotel Stays`, dates: trip.dateRange }
    : { name: trip.hotel.name, dates: trip.hotel.stayDates };
}

function PolicyLine({ note }: { note: string }) {
  const warn = /awaiting|exceeds|held/i.test(note);
  return (
    <p
      className={cn(
        "flex items-start gap-1.5 text-[11.5px] leading-snug",
        warn ? "text-warning" : "text-success-text",
      )}
    >
      {warn ? <Info className="mt-px size-3.5 shrink-0" /> : <ShieldCheck className="mt-px size-3.5 shrink-0" />}
      <span className="line-clamp-1">{note}</span>
    </p>
  );
}

function NextDepartureCard({ trip, onOpen }: { trip: TripItem; onOpen: OpenTrip }) {
  const from = airportCode(trip.flight.departTime) || trip.flight.route.split(" → ")[0];
  const to = airportCode(trip.flight.arriveTime) || trip.flight.route.split(" → ")[1];
  return (
    <section
      className="group relative mt-5 overflow-hidden rounded-[20px] bg-brand text-white fade-up"
      style={{ animationDelay: "260ms" }}
    >
      <img
        src={trip.image}
        alt={trip.destination}
        className="absolute inset-y-0 right-0 h-full w-full object-cover opacity-60 transition-transform duration-[1.2s] ease-out group-hover:scale-105 lg:w-[58%] lg:opacity-100"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-brand via-brand/90 to-brand/15 lg:via-45%" />
      <div className="pointer-events-none absolute inset-0 bg-grid [mask-image:linear-gradient(to_right,black,transparent_55%)]" />

      <div className="relative grid gap-6 p-6 sm:p-8 lg:grid-cols-[1.25fr_1fr]">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="eyebrow text-white/55">Next Departure</span>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-lime-400 px-2.5 py-0.5 text-[11px] font-extrabold text-ink">
              <span className="relative flex size-1.5">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-brand opacity-50" />
                <span className="relative inline-flex size-1.5 rounded-full bg-brand" />
              </span>
              Check-in open
            </span>
            <span className="rounded-full bg-white/10 px-2.5 py-0.5 font-mono text-[11px] text-white/70">{trip.id}</span>
          </div>
          <h2 className="mt-4 font-display text-[34px] leading-[1.05] sm:text-[42px]">{trip.destination}</h2>
          <p className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-[13px] text-white/65">
            <span className="flex items-center gap-1.5">
              <CalendarDays className="size-3.5" /> {trip.dateRange}
            </span>
            <span className="flex items-center gap-1.5">
              <User className="size-3.5" /> {trip.travellerCount}
            </span>
          </p>

          <div className="mt-6 flex max-w-[520px] items-center gap-4 rounded-[14px] border border-white/10 bg-white/[0.06] p-4 backdrop-blur-md">
            <div>
              <p className="text-[30px] leading-none font-extrabold tracking-[-0.03em]">{from}</p>
              <p className="mt-1 text-[11.5px] text-white/55">{clockTime(trip.flight.departTime)}</p>
            </div>
            <div className="flex flex-1 flex-col items-center gap-1">
              <span className="text-[10.5px] font-semibold text-white/50">
                {trip.flight.airline} · {trip.flight.flightNumber}
              </span>
              <span className="relative flex w-full items-center">
                <span className="h-0 flex-1 border-t-2 border-dashed border-white/25" />
                <span className="mx-1 flex size-7 items-center justify-center rounded-full bg-lime-400 text-ink transition-transform duration-500 group-hover:translate-x-2">
                  <Plane className="size-3.5 rotate-45" />
                </span>
                <span className="h-0 flex-1 border-t-2 border-dashed border-white/25" />
              </span>
              <span className="text-[10.5px] font-semibold text-lime-400">{trip.flight.cabin}</span>
            </div>
            <div className="text-right">
              <p className="text-[30px] leading-none font-extrabold tracking-[-0.03em]">{to}</p>
              <p className="mt-1 text-[11.5px] text-white/55">{clockTime(trip.flight.arriveTime)}</p>
            </div>
          </div>

          <div className="mt-5 flex flex-wrap gap-2">
            <button
              onClick={() => onOpen(trip.id, "flight")}
              className="flex h-10 items-center gap-2 rounded-full bg-lime-400 px-4 text-[12.5px] font-extrabold text-ink transition-colors hover:bg-lime-300"
            >
              <Ticket className="size-4" /> Flight E-ticket
            </button>
            <button
              onClick={() => onOpen(trip.id, "hotel")}
              className="flex h-10 items-center gap-2 rounded-full border border-white/20 bg-white/5 px-4 text-[12.5px] font-bold backdrop-blur transition-colors hover:bg-white hover:text-ink"
            >
              <Hotel className="size-4" /> Hotel Voucher
            </button>
            <button className="flex h-10 items-center gap-2 rounded-full border border-white/20 bg-white/5 px-4 text-[12.5px] font-bold backdrop-blur transition-colors hover:bg-white hover:text-ink">
              <CalendarDays className="size-4" /> Add to Calendar
            </button>
          </div>
        </div>

        <div className="grid grid-cols-2 content-end gap-2">
          {[
            { k: "Seat", v: trip.flight.seat, icon: Ticket },
            { k: "Gate", v: trip.flight.gate.replace("Gate ", ""), icon: MapPin },
            { k: "Terminal", v: trip.flight.terminal.replace("Terminal ", "T"), icon: Building2 },
            { k: "Return", v: trip.flight.additionalLegs?.[0]?.date ?? "—", icon: CalendarDays },
          ].map((d) => (
            <div key={d.k} className="rounded-2xl border border-white/10 bg-white/10 p-3 backdrop-blur-md">
              <p className="flex items-center gap-1.5 text-[10px] font-bold tracking-[0.12em] text-white/45 uppercase">
                <d.icon className="size-3" /> {d.k}
              </p>
              <p className="mt-1 text-[17px] font-extrabold tracking-[-0.02em]">{d.v}</p>
            </div>
          ))}
          <div className="rounded-2xl border border-white/10 bg-white/10 p-3 backdrop-blur-md col-span-2">
            <p className="flex items-center gap-1.5 text-[10px] font-bold tracking-[0.12em] text-white/45 uppercase">
              <Hotel className="size-3" /> Stay
            </p>
            <p className="mt-1 truncate text-[15px] font-extrabold">{trip.hotel.name}</p>
            <p className="truncate text-[11.5px] text-white/55">
              {trip.hotel.roomType} · {trip.hotel.nights} nights
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

function TripActions({ trip, onOpen }: { trip: TripItem; onOpen: OpenTrip }) {
  return (
    <div className="flex items-center gap-1.5">
      <button
        aria-label={`Flight e-ticket for ${trip.id}`}
        title="Flight E-ticket"
        onClick={() => onOpen(trip.id, "flight")}
        className="flex size-9 items-center justify-center rounded-full border border-border text-secondary-foreground transition-colors hover:border-brand hover:text-ink"
      >
        <Ticket className="size-4" />
      </button>
      <button
        aria-label={`Hotel voucher for ${trip.id}`}
        title="Hotel Voucher"
        onClick={() => onOpen(trip.id, "hotel")}
        className="flex size-9 items-center justify-center rounded-full border border-border text-secondary-foreground transition-colors hover:border-brand hover:text-ink"
      >
        <Hotel className="size-4" />
      </button>
      <button
        onClick={() => onOpen(trip.id, "flight")}
        className="group/btn inline-flex h-9 items-center gap-1.5 rounded-full bg-brand px-4 text-[12.5px] font-bold text-white transition-colors hover:bg-brand-2"
      >
        View Details
        <ArrowRight className="size-3.5 transition-transform duration-200 group-hover/btn:translate-x-0.5" />
      </button>
    </div>
  );
}

function TripListCard({ trip, index, onOpen }: { trip: TripItem; index: number; onOpen: OpenTrip }) {
  const flight = getFlightCardSummary(trip.flight);
  const hotel = hotelSummary(trip);
  return (
    <article
      className="group grid gap-4 rounded-[16px] border border-border bg-card p-3 transition-all duration-300 fade-up hover:border-ink/20 hover:shadow-card-hover sm:grid-cols-[168px_1fr]"
      style={{ animationDelay: `${index * 60}ms` }}
    >
      <div className="relative h-40 overflow-hidden rounded-[12px] bg-muted sm:h-auto">
        <img
          src={trip.image}
          alt={trip.destination}
          onError={(event) => {
            event.currentTarget.onerror = null;
            event.currentTarget.src = hotelRoom;
          }}
          className="absolute inset-0 size-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
        />
        <span className="absolute top-2 left-2 rounded-full bg-ink/70 px-2 py-0.5 font-mono text-[10px] font-semibold text-white backdrop-blur">
          {trip.id}
        </span>
      </div>

      <div className="flex min-w-0 flex-col gap-3 py-1 pr-1">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="min-w-0">
            <p className="eyebrow text-[10px] text-muted-foreground">{flight.label}</p>
            <h2 className="mt-1 truncate font-display text-[22px] leading-none text-ink">{trip.destination}</h2>
            <p className="mt-1.5 flex flex-wrap items-center gap-x-3 text-[12.5px] text-secondary-foreground">
              <span className="flex items-center gap-1.5">
                <CalendarDays className="size-3.5" /> {trip.dateRange}
              </span>
              <span className="flex items-center gap-1.5">
                <User className="size-3.5" /> {trip.travellerCount}
              </span>
            </p>
          </div>
          <div className="flex flex-col items-end gap-1.5">
            <StatusBadge status={trip.status} />
            <span className="text-[18px] font-extrabold tracking-[-0.03em] text-ink">{trip.amount}</span>
          </div>
        </div>

        <div className="grid gap-2 md:grid-cols-2">
          <div className="flex items-center gap-3 rounded-2xl bg-surface p-2.5 transition-colors group-hover:bg-muted">
            <span className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-card text-ink transition-colors group-hover:bg-lime-400">
              <Plane className="size-4 -rotate-45" />
            </span>
            <span className="min-w-0 leading-tight">
              <span className="block truncate text-[13px] font-extrabold text-ink">{flight.route}</span>
              <span className="block truncate text-[11.5px] text-muted-foreground">
                {trip.flight.airline} · {trip.flight.flightNumber} · {trip.flight.date}
              </span>
            </span>
          </div>
          <div className="flex items-center gap-3 rounded-2xl bg-surface p-2.5 transition-colors group-hover:bg-muted">
            <span className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-card text-ink transition-colors group-hover:bg-lime-400">
              <Hotel className="size-4" />
            </span>
            <span className="min-w-0 leading-tight">
              <span className="block truncate text-[13px] font-extrabold text-ink">{hotel.name}</span>
              <span className="block truncate text-[11.5px] text-muted-foreground">{hotel.dates}</span>
            </span>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-dashed border-border pt-3">
          <div className="min-w-0 flex-1">
            <PolicyLine note={trip.policyNote} />
          </div>
          <TripActions trip={trip} onOpen={onOpen} />
        </div>
      </div>
    </article>
  );
}

function TripGridCard({ trip, index, onOpen }: { trip: TripItem; index: number; onOpen: OpenTrip }) {
  const flight = getFlightCardSummary(trip.flight);
  const hotel = hotelSummary(trip);
  return (
    <article
      className="group flex flex-col overflow-hidden rounded-[16px] border border-border bg-card transition-all duration-300 fade-up hover:border-ink/20 hover:shadow-card-hover"
      style={{ animationDelay: `${index * 60}ms` }}
    >
      <div className="relative h-44 overflow-hidden">
        <img
          src={trip.image}
          alt={trip.destination}
          onError={(event) => {
            event.currentTarget.onerror = null;
            event.currentTarget.src = hotelRoom;
          }}
          className="absolute inset-0 size-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/30 to-transparent" />
        <div className="absolute top-3 right-3 left-3 flex items-center justify-between">
          <span className="rounded-full bg-ink/70 px-2 py-0.5 font-mono text-[10px] font-semibold text-white backdrop-blur">
            {trip.id}
          </span>
          <StatusBadge status={trip.status} />
        </div>
        <div className="absolute right-4 bottom-3 left-4 text-white">
          <p className="eyebrow text-[10px] text-white/60">{flight.label}</p>
          <h2 className="truncate font-display text-[24px] leading-none">{trip.destination}</h2>
        </div>
      </div>
      <div className="flex flex-1 flex-col gap-3 p-4">
        <p className="flex items-center gap-1.5 text-[12.5px] text-secondary-foreground">
          <CalendarDays className="size-3.5" /> {trip.dateRange}
        </p>
        <ul className="space-y-2 text-[12.5px]">
          <li className="flex items-center gap-2.5">
            <Plane className="size-3.5 shrink-0 -rotate-45 text-muted-foreground" />
            <span className="truncate font-bold">{flight.route}</span>
            <span className="ml-auto shrink-0 text-[11px] text-muted-foreground">{trip.flight.flightNumber}</span>
          </li>
          <li className="flex items-center gap-2.5">
            <Hotel className="size-3.5 shrink-0 text-muted-foreground" />
            <span className="truncate font-bold">{hotel.name}</span>
          </li>
        </ul>
        <PolicyLine note={trip.policyNote} />
        <div className="mt-auto flex items-center justify-between gap-2 border-t border-dashed border-border pt-3">
          <span className="text-[18px] font-extrabold tracking-[-0.03em]">{trip.amount}</span>
          <button
            onClick={() => onOpen(trip.id)}
            className="group/btn inline-flex h-9 items-center gap-1.5 rounded-full bg-brand px-4 text-[12.5px] font-bold text-white transition-colors hover:bg-brand-2"
          >
            View Details
            <ArrowRight className="size-3.5 transition-transform group-hover/btn:translate-x-0.5" />
          </button>
        </div>
      </div>
    </article>
  );
}

function RailCard({
  title,
  icon,
  action,
  children,
  className,
}: {
  title: string;
  icon: ReactNode;
  action?: ReactNode;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section className={cn("rounded-[16px] border border-border bg-card p-5 fade-up", className)}>
      <div className="mb-4 flex items-center justify-between gap-3">
        <h3 className="flex items-center gap-2 text-[15px] font-extrabold tracking-[-0.02em]">
          <span className="flex size-7 items-center justify-center rounded-lg bg-muted [&>svg]:size-3.5">{icon}</span>
          {title}
        </h3>
        {action}
      </div>
      {children}
    </section>
  );
}

const checklistSeed = [
  { id: "passport", label: "Passport valid for 6+ months", done: true },
  { id: "visa", label: "UAE visa on arrival confirmed", done: true },
  { id: "checkin", label: "Online check-in (opens 48h before)", done: false },
  { id: "insurance", label: "Corporate travel insurance", done: true },
  { id: "forex", label: "Forex card / per-diem loaded", done: false },
];

function ChecklistCard() {
  const [items, setItems] = useState(checklistSeed);
  const done = items.filter((i) => i.done).length;
  const pct = Math.round((done / items.length) * 100);
  return (
    <RailCard
      title="Pre-trip Checklist"
      icon={<CheckCircle2 />}
      action={<span className="text-[11.5px] font-bold text-muted-foreground">Dubai · 12 Nov</span>}
    >
      <div className="mb-4 flex items-center gap-3">
        <span className="h-2 flex-1 overflow-hidden rounded-full bg-muted">
          <span className="block h-full rounded-full bg-lime-500 transition-all duration-500" style={{ width: `${pct}%` }} />
        </span>
        <span className="text-[12px] font-extrabold">
          {done}/{items.length}
        </span>
      </div>
      <ul className="space-y-1">
        {items.map((i) => (
          <li key={i.id}>
            <button
              onClick={() => setItems((prev) => prev.map((p) => (p.id === i.id ? { ...p, done: !p.done } : p)))}
              className="flex w-full items-center gap-3 rounded-xl px-2 py-2 text-left transition-colors hover:bg-surface"
            >
              <span
                className={cn(
                  "flex size-5 shrink-0 items-center justify-center rounded-md border-2 transition-colors",
                  i.done ? "border-brand bg-brand text-lime-400" : "border-border",
                )}
              >
                {i.done ? <CircleCheck className="size-3" strokeWidth={3} /> : null}
              </span>
              <span className={cn("text-[12.5px] font-semibold", i.done && "text-muted-foreground line-through")}>
                {i.label}
              </span>
            </button>
          </li>
        ))}
      </ul>
    </RailCard>
  );
}

function DocumentsCard({ trip, onOpen }: { trip: TripItem; onOpen: OpenTrip }) {
  const docs = [
    { icon: Ticket, name: `E-ticket · ${trip.flight.flightNumber}`, meta: "PDF · Issued 05 Nov", view: "flight" as const },
    { icon: Hotel, name: `Hotel voucher · ${trip.hotel.voucherId}`, meta: "PDF · Issued 05 Nov", view: "hotel" as const },
    { icon: Receipt, name: "Tax invoice · INV-26-4875", meta: "PDF · 182 KB" },
    { icon: ShieldCheck, name: "Travel insurance certificate", meta: "PDF · 96 KB" },
  ];
  return (
    <RailCard title="Travel Documents" icon={<FileText />} action={<span className="text-[11.5px] font-bold text-muted-foreground">{trip.id}</span>}>
      <ul className="space-y-2">
        {docs.map((d) => (
          <li key={d.name}>
            <button
              onClick={() => (d.view ? onOpen(trip.id, d.view) : undefined)}
              className="group flex w-full items-center gap-3 rounded-2xl border border-border p-2.5 text-left transition-colors hover:border-ink/30 hover:bg-surface"
            >
              <span className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-muted transition-colors group-hover:bg-lime-400">
                <d.icon className="size-4" />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block truncate text-[12.5px] font-extrabold">{d.name}</span>
                <span className="block text-[11px] text-muted-foreground">{d.meta}</span>
              </span>
              <Download className="size-4 text-muted-foreground transition-colors group-hover:text-ink" />
            </button>
          </li>
        ))}
      </ul>
    </RailCard>
  );
}

function LoyaltyCard() {
  const programs = [
    { name: "Oman Air Sindbad", tier: "Gold", points: 42180, unit: "miles", next: "Platinum", target: 60000 },
    { name: "Rove Rewards", tier: "Member", points: 1240, unit: "points", next: "Silver", target: 2500 },
    { name: "Emirates Skywards", tier: "Silver", points: 18650, unit: "miles", next: "Gold", target: 50000 },
  ];
  return (
    <section className="rounded-[16px] bg-brand p-5 text-white fade-up">
      <div className="mb-4 flex items-center justify-between">
        <h3 className="flex items-center gap-2 text-[15px] font-extrabold tracking-[-0.02em]">
          <span className="flex size-7 items-center justify-center rounded-lg bg-white/10 text-lime-400">
            <Award className="size-3.5" />
          </span>
          Loyalty & Rewards
        </h3>
        <span className="text-[11px] font-bold text-white/50">3 programmes</span>
      </div>
      <ul className="space-y-4">
        {programs.map((p) => {
          const pct = Math.min(100, Math.round((p.points / p.target) * 100));
          return (
            <li key={p.name}>
              <div className="flex items-baseline justify-between gap-2">
                <span className="text-[13px] font-extrabold">{p.name}</span>
                <span className="rounded-full bg-lime-400 px-2 py-px text-[10px] font-extrabold text-ink">{p.tier}</span>
              </div>
              <p className="mt-0.5 text-[20px] font-extrabold tracking-[-0.03em]">
                {p.points.toLocaleString()} <span className="text-[11px] font-semibold text-white/45">{p.unit}</span>
              </p>
              <span className="mt-1.5 block h-1.5 overflow-hidden rounded-full bg-white/10">
                <span className="block h-full rounded-full bg-lime-400" style={{ width: `${pct}%` }} />
              </span>
              <p className="mt-1 text-[10.5px] text-white/45">
                {(p.target - p.points).toLocaleString()} {p.unit} to {p.next}
              </p>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

function ExpenseCard() {
  const rows = [
    { label: "Approved", value: 2140, color: "bg-success" },
    { label: "In review", value: 860, color: "bg-warning" },
    { label: "To submit", value: 420, color: "bg-brand" },
  ];
  const total = rows.reduce((s, r) => s + r.value, 0);
  return (
    <RailCard
      title="Expense Claims"
      icon={<Wallet />}
      action={
        <button className="rounded-full border border-border px-2.5 py-1 text-[11.5px] font-bold transition-colors hover:border-brand hover:bg-brand hover:text-white">
          + New claim
        </button>
      }
    >
      <p className="text-[12px] font-semibold text-secondary-foreground">Total claimed this quarter</p>
      <p className="text-[28px] leading-tight font-extrabold tracking-[-0.04em]">USD {total.toLocaleString()}</p>
      <span className="mt-3 flex h-2.5 gap-1 overflow-hidden rounded-full">
        {rows.map((r) => (
          <span key={r.label} className={cn("rounded-full", r.color)} style={{ width: `${(r.value / total) * 100}%` }} />
        ))}
      </span>
      <ul className="mt-3 space-y-1.5 text-[12.5px]">
        {rows.map((r) => (
          <li key={r.label} className="flex items-center justify-between">
            <span className="flex items-center gap-2 text-secondary-foreground">
              <span className={cn("size-2.5 rounded-full", r.color)} /> {r.label}
            </span>
            <span className="font-extrabold">USD {r.value.toLocaleString()}</span>
          </li>
        ))}
      </ul>
    </RailCard>
  );
}

function SupportCard() {
  return (
    <section className="relative overflow-hidden rounded-[16px] border border-lime-400 bg-lime-400 p-5 fade-up">
      <Headphones className="absolute -right-4 -bottom-4 size-28 text-ink/10" strokeWidth={1.5} />
      <p className="eyebrow text-[10px] text-ink/60">24/7 Travel Desk</p>
      <p className="mt-2 font-display text-[22px] leading-[1] text-ink">Need to change a trip?</p>
      <p className="mt-2 max-w-[240px] text-[12.5px] text-ink/70">
        Reschedule, cancel or add services — our corporate travel desk is always on.
      </p>
      <div className="relative mt-4 flex flex-wrap gap-2">
        <button className="flex h-9 items-center gap-1.5 rounded-full bg-brand px-4 text-[12.5px] font-bold text-white transition-colors hover:bg-brand-2">
          <PhoneCall className="size-3.5 text-lime-400" /> Call support
        </button>
        <button className="flex h-9 items-center gap-1.5 rounded-full border border-ink/20 px-4 text-[12.5px] font-bold text-ink transition-colors hover:bg-brand hover:text-white">
          Live chat
        </button>
      </div>
    </section>
  );
}

function YearInTravel() {
  const stats = [
    { icon: Luggage, value: "19", label: "Trips taken" },
    { icon: Globe2, value: "8", label: "Countries" },
    { icon: Clock, value: "64h", label: "In the air" },
    { icon: Moon, value: "41", label: "Hotel nights" },
    { icon: Leaf, value: "2.4t", label: "CO₂e offset-ready" },
  ];
  const places = [
    { city: "Dubai", img: dubaiSkyline, trips: 9 },
    { city: "London", img: londonBigben, trips: 3 },
    { city: "Bangalore", img: bangalorePalace, trips: 3 },
    { city: "Singapore", img: hotelDowntown, trips: 2 },
    { city: "Paris", img: hotelCreek, trips: 1 },
    { city: "Doha", img: hotelRoom, trips: 1 },
  ];
  return (
    <section className="mt-8 rounded-[20px] border border-border bg-card p-6 fade-up sm:p-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="eyebrow inline-flex items-center gap-2 text-muted-foreground">
            <Sparkles className="size-3.5 text-lime-600" /> 2026 Recap
          </p>
          <h2 className="mt-2 font-display text-[30px] leading-[1.05] tracking-[-0.02em] sm:text-[34px]">
            Your year in <em className="text-ink">travel</em>
          </h2>
        </div>
        <button className="flex h-10 items-center gap-2 rounded-full border border-border px-4 text-[12.5px] font-bold transition-colors hover:border-brand">
          <FileDown className="size-4" /> Download travel report
        </button>
      </div>

      <div className="mt-6 grid grid-cols-2 gap-px overflow-hidden rounded-[14px] border border-border bg-border sm:grid-cols-3 lg:grid-cols-5">
        {stats.map((s) => (
          <div key={s.label} className="group bg-card p-4 transition-colors hover:bg-surface">
            <s.icon className="size-4 text-muted-foreground transition-colors group-hover:text-ink" />
            <p className="mt-3 text-[30px] leading-none font-extrabold tracking-[-0.04em]">{s.value}</p>
            <p className="mt-1 text-[12px] font-semibold text-secondary-foreground">{s.label}</p>
          </div>
        ))}
      </div>

      <p className="mt-7 mb-3 text-[13px] font-extrabold">Places you've been</p>
      <div className="no-scrollbar -mx-1 flex gap-3 overflow-x-auto px-1 pb-1">
        {places.map((p) => (
          <div key={p.city} className="group relative h-40 w-36 shrink-0 overflow-hidden rounded-[14px] sm:w-44">
            <img
              src={p.img}
              alt={p.city}
              loading="lazy"
              className="absolute inset-0 size-full object-cover transition-transform duration-700 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/10 to-transparent" />
            <span className="absolute top-2.5 right-2.5 rounded-full bg-lime-400 px-2 py-px text-[10.5px] font-extrabold text-ink">
              {p.trips} {p.trips === 1 ? "trip" : "trips"}
            </span>
            <p className="absolute bottom-3 left-3 font-display text-[20px] leading-none text-white">{p.city}</p>
          </div>
        ))}
        <button className="flex h-40 w-36 shrink-0 flex-col items-center justify-center gap-2 rounded-[14px] border-2 border-dashed border-border text-secondary-foreground transition-colors hover:border-brand hover:text-ink sm:w-44">
          <ArrowUpRight className="size-5" />
          <span className="text-[12.5px] font-bold">Plan a new trip</span>
        </button>
      </div>
    </section>
  );
}

/** Status Badge helper matching the exact styles from reference image */
function StatusBadge({ status }: { status: TripStatus }) {
  switch (status) {
    case "Confirmed":
      return (
        <span className="inline-flex items-center gap-1.5 rounded-full bg-success-bg px-3 py-1 text-[12px] font-bold text-success-text">
          <CheckCircle2 className="size-3.5 text-success-text stroke-[2.5]" />
          <span>Confirmed</span>
        </span>
      );
    case "Pending Approval":
      return (
        <span className="inline-flex items-center gap-1.5 rounded-full bg-warning-bg px-3 py-1 text-[12px] font-bold text-warning">
          <span className="flex size-2 rounded-full bg-warning" />
          <span>Pending Approval</span>
        </span>
      );
    case "On Hold":
      return (
        <span className="inline-flex items-center gap-1.5 rounded-full bg-cobalt-50 px-3 py-1 text-[12px] font-bold text-cobalt">
          <Clock4 className="size-3.5 text-cobalt" />
          <span>On Hold</span>
        </span>
      );
    case "Completed":
      return (
        <span className="inline-flex items-center gap-1.5 rounded-full bg-muted px-3 py-1 text-[12px] font-bold text-secondary-foreground">
          <CheckCircle2 className="size-3.5 text-secondary-foreground" />
          <span>Completed</span>
        </span>
      );
    case "Cancelled":
      return (
        <span className="inline-flex items-center gap-1.5 rounded-full bg-danger-bg px-3 py-1 text-[12px] font-bold text-destructive">
          <X className="size-3.5 text-destructive" />
          <span>Cancelled</span>
        </span>
      );
  }
}

/** Standalone page for a trip itinerary and hotel voucher. */
function TripDetailsPage({
  trip,
  view,
  onBack,
  onViewChange,
}: {
  trip: TripItem;
  view: "flight" | "hotel";
  onBack: () => void;
  onViewChange: (view: "flight" | "hotel") => void;
}) {
  const tripTypeLabel =
    trip.flight.tripType === "one-way"
      ? "One Way"
      : trip.flight.tripType === "round-trip"
        ? "Round Trip"
        : "Multi-city";
  const flightSegments = [
    {
      ...trip.flight,
      label:
        trip.flight.tripType === "one-way"
          ? "One Way"
          : trip.flight.tripType === "round-trip"
            ? "Outbound"
            : "Segment 1",
    },
    ...(trip.flight.additionalLegs ?? []).map((segment, index) => ({
      ...segment,
      label: trip.flight.tripType === "round-trip" ? "Return" : `Segment ${index + 2}`,
    })),
  ];
  const handleDownload = () => {
    const previousTitle = document.title;
    const cleanup = () => {
      document.body.classList.remove("trip-voucher-printing");
      document.title = previousTitle;
    };

    document.title = `TravGenie-${trip.id}-${view === "flight" ? "E-Ticket" : "Hotel-Voucher"}`;
    document.body.classList.add("trip-voucher-printing");
    window.addEventListener("afterprint", cleanup, { once: true });
    window.print();
  };

  return (
    <AppShell active="trips">
      <div className="mx-auto max-w-5xl pt-2">
        <div className="not-print mb-4 flex flex-wrap items-center justify-between gap-3">
          <button
            onClick={onBack}
            className="rounded-full border border-border bg-white px-4 py-2 text-sm font-semibold text-ink transition-colors hover:border-brand"
          >
            ← Back to My Trips
          </button>
          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={() => onViewChange("flight")}
              aria-pressed={view === "flight"}
              className={cn(
                "rounded-full px-4 py-2 text-sm font-semibold transition-colors",
                view === "flight"
                  ? "bg-brand text-white"
                  : "border border-border bg-white text-ink hover:border-brand",
              )}
            >
              Flight E-ticket
            </button>
            <button
              onClick={() => onViewChange("hotel")}
              aria-pressed={view === "hotel"}
              className={cn(
                "rounded-full px-4 py-2 text-sm font-semibold transition-colors",
                view === "hotel"
                  ? "bg-brand text-white"
                  : "border border-border bg-white text-ink hover:border-brand",
              )}
            >
              Hotel Voucher
            </button>
            <button
              onClick={handleDownload}
              className="inline-flex items-center gap-2 rounded-full bg-lime-400 px-4 py-2 text-sm font-bold text-ink transition-colors hover:bg-lime-300"
            >
              <FileDown className="size-4" />
              <span>Download / Save PDF</span>
            </button>
          </div>
        </div>

        <article className="trip-ticket-print mx-auto max-w-4xl overflow-hidden rounded-[16px] border border-border bg-white text-ink shadow-float">
          {view === "flight" ? (
            <FlightVoucher
              trip={trip}
              flightSegments={flightSegments}
              tripTypeLabel={tripTypeLabel}
            />
          ) : (
            <HotelVoucher trip={trip} />
          )}
        </article>
      </div>
    </AppShell>
  );
}

const airportDetails: Record<
  string,
  { city: string; country: string; airport: string; image?: string }
> = {
  AUH: { city: "Abu Dhabi", country: "UAE", airport: "Zayed International Airport" },
  BKK: { city: "Bangkok", country: "Thailand", airport: "Suvarnabhumi Airport" },
  CDG: { city: "Paris", country: "France", airport: "Charles de Gaulle Airport" },
  DOH: { city: "Doha", country: "Qatar", airport: "Hamad International Airport" },
  BLR: {
    city: "Bangalore",
    country: "India",
    airport: "Kempegowda International Airport",
    image: bangalorePalace,
  },
  DXB: {
    city: "Dubai",
    country: "UAE",
    airport: "Dubai International Airport",
    image: dubaiSkyline,
  },
  LHR: {
    city: "London",
    country: "United Kingdom",
    airport: "Heathrow Airport",
    image: londonBigben,
  },
  MCT: { city: "Muscat", country: "Oman", airport: "Muscat International Airport" },
  SIN: { city: "Singapore", country: "Singapore", airport: "Singapore Changi Airport" },
};

function FlightVoucher({
  trip,
  flightSegments,
  tripTypeLabel,
}: {
  trip: TripItem;
  flightSegments: Array<FlightLeg & { label: string }>;
  tripTypeLabel: string;
}) {
  const [bookingUrl, setBookingUrl] = useState(trip.id);
  const firstSegment = flightSegments[0];
  const seats = flightSegments.map((segment) => segment.seat).join(" / ");

  useEffect(() => {
    const bookingPath = `/trips?ticket=${encodeURIComponent(trip.id)}&view=flight`;
    setBookingUrl(new URL(bookingPath, window.location.origin).toString());
  }, [trip.id]);

  return (
    <>
      <header className="flex items-center justify-between gap-3 border-b border-border px-4 py-2.5 sm:px-8">
        <Logo width={150} />
      </header>

      <section className="relative flex min-h-[135px] items-center overflow-hidden bg-brand px-5 py-4 sm:min-h-[160px] sm:px-8">
        <img
          src={airplaneSunset}
          alt=""
          className="absolute inset-0 size-full object-cover object-center opacity-75"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-ink/90 via-ink/55 to-transparent" />
        <div className="relative z-10">
          <h1 className="font-display text-[30px] leading-none tracking-[-0.01em] text-lime-400 sm:text-[36px]">
            E-TICKET
          </h1>
          <p className="mt-0.5 text-2xl font-bold leading-tight text-white sm:text-3xl">
            {tripTypeLabel}
          </p>
          <p className="mt-1 text-xs text-white/90 sm:text-sm">
            {trip.flight.tripType === "round-trip"
              ? "Two Ways. One Seamless Journey."
              : trip.flight.tripType === "multi-city"
                ? "Multiple Destinations. One Booking."
                : "Your Journey. Our Support."}
          </p>
        </div>
      </section>

      <div className="space-y-2 px-3 py-2 sm:space-y-2.5 sm:px-6 sm:py-3">
        <section className="grid grid-cols-2 gap-px overflow-hidden rounded-lg border border-border bg-surface sm:grid-cols-4">
          {[
            { label: "Booking ID", value: trip.id, icon: <Building2 className="size-5" /> },
            {
              label: "Booking Date",
              value: firstSegment.bookingDate ?? "Not provided",
              icon: <CalendarDays className="size-5" />,
            },
            {
              label: "Booking Status",
              value: trip.status,
              icon: <CheckCircle2 className="size-5 text-success-text" />,
            },
            {
              label: "Ticket Issue Date",
              value: firstSegment.ticketIssueDate ?? "Not provided",
              icon: <TicketCheck className="size-5" />,
            },
          ].map(({ label, value, icon }) => (
            <div key={label} className="flex items-center gap-2 bg-white px-2 py-2 sm:px-3">
              <span className="shrink-0 text-ink">{icon}</span>
              <div className="min-w-0">
                <p className="text-[9px] text-secondary-foreground">{label}</p>
                <p className="truncate text-[11px] font-bold text-ink sm:text-xs">{value}</p>
              </div>
            </div>
          ))}
        </section>

        <section>
          <TicketSectionHeading icon={<User className="size-4" />} title="Traveller Details" />
          <div className="mt-1 grid grid-cols-2 gap-px overflow-hidden rounded-md border border-border bg-surface sm:grid-cols-5">
            {[
              ["Name", "Ayush Robario"],
              ["Employee ID", "EMP001"],
              ["Department", "Management"],
              ["Company", "DCB Bank"],
              ["Traveller Type", "Adult"],
            ].map(([label, value]) => (
              <div key={label} className="bg-surface px-2.5 py-1.5">
                <p className="text-[9px] text-secondary-foreground">{label}</p>
                <p className="mt-0.5 text-[10px] font-semibold text-ink">{value}</p>
              </div>
            ))}
          </div>
        </section>

        <section>
          <TicketSectionHeading
            icon={<Plane className="size-4 -rotate-45" />}
            title={trip.flight.tripType === "one-way" ? "Flight Details" : "Flight Itinerary"}
          />
          <div className="mt-1 space-y-2">
            {flightSegments.map((segment, index) => {
              const [originCode, destinationCode] = segment.route.split(" → ");
              const origin = airportDetails[originCode] ?? {
                city: originCode,
                country: "",
                airport: `${originCode} Airport`,
              };
              const destination = airportDetails[destinationCode] ?? {
                city: destinationCode,
                country: "",
                airport: `${destinationCode} Airport`,
              };
              return (
                <div
                  key={`${segment.flightNumber}-${segment.date}`}
                  className="overflow-hidden rounded-md border border-border"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 bg-cobalt-50 px-2 py-1.5">
                    <div className="flex min-w-0 items-center gap-1.5 text-[10px] font-bold text-ink sm:text-xs">
                      <span className="inline-flex size-6 shrink-0 items-center justify-center rounded-sm bg-brand text-white">
                        {index + 1}
                      </span>
                      <span className="rounded-sm bg-brand px-2 py-1 text-white">
                        {segment.label}
                      </span>
                      <span className="truncate">
                        {origin.city} ({originCode}) <span className="px-1">→</span>
                        {destination.city} ({destinationCode})
                      </span>
                    </div>
                    <span className="text-[9px] font-medium text-secondary-foreground">{segment.date}</span>
                  </div>
                  <div className="grid grid-cols-[1fr_0.7fr_1fr] gap-2 p-2 sm:grid-cols-[1fr_0.7fr_1fr_0.9fr] sm:gap-3">
                    <FlightVoucherAirport
                      code={originCode}
                      city={origin.city}
                      country={origin.country}
                      airport={origin.airport}
                      time={segment.departTime}
                      terminal={segment.terminal}
                      image={origin.image}
                    />
                    <div className="flex flex-col items-center justify-center text-center text-secondary-foreground">
                      <div className="flex w-full items-center gap-1">
                        <span className="h-px flex-1 border-t border-dotted border-ink/30" />
                        <Plane className="size-5 -rotate-45 text-ink" />
                        <span className="h-px flex-1 border-t border-dotted border-ink/30" />
                      </div>
                      <p className="mt-1 text-[9px] font-semibold">
                        {segment.duration ?? "Duration not listed"}
                      </p>
                      <p className="text-[8px]">Stops not listed</p>
                    </div>
                    <FlightVoucherAirport
                      code={destinationCode}
                      city={destination.city}
                      country={destination.country}
                      airport={destination.airport}
                      time={segment.arriveTime}
                      terminal={segment.terminal}
                      image={destination.image}
                    />
                    <div className="col-span-3 border-t border-border pt-2 text-[9px] leading-relaxed text-secondary-foreground sm:col-span-1 sm:border-l sm:border-t-0 sm:pl-3 sm:pt-0">
                      <p className="text-center text-xs font-bold text-destructive sm:mb-1">
                        {segment.airline}
                      </p>
                      <p>Flight No: {segment.flightNumber}</p>
                      <p>Class: {segment.cabin}</p>
                      <p>Seat: {segment.seat}</p>
                      <p>PNR: {trip.id}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        <section className="grid grid-cols-2 gap-1 sm:grid-cols-4">
          {[
            {
              icon: <BriefcaseBusiness className="size-5" />,
              title: "Baggage Allowance",
              detail: `${firstSegment.baggageAllowance ?? "Check-in: As per airline"}${firstSegment.cabinBaggage ? ` · Cabin: ${firstSegment.cabinBaggage}` : ""}`,
            },
            {
              icon: <Utensils className="size-5" />,
              title: "Meal",
              detail: firstSegment.meal ?? "As per airline",
            },
            {
              icon: <TicketCheck className="size-5" />,
              title: flightSegments.length > 1 ? "Seats" : "Seat",
              detail: `${seats} (Confirmed)`,
            },
            {
              icon: <Timer className="size-5" />,
              title:
                trip.flight.tripType === "round-trip" ? "Total Journey Time" : "Flight Duration",
              detail: firstSegment.duration ?? "Refer to airline itinerary",
            },
          ].map(({ icon, title, detail }) => (
            <div
              key={title}
              className="flex min-h-14 items-center gap-2 rounded-md border border-border bg-surface px-2 py-2"
            >
              <span className="shrink-0 text-ink">{icon}</span>
              <span className="min-w-0">
                <strong className="block text-[9px] text-secondary-foreground">{title}</strong>
                <span className="block text-[9px] font-semibold leading-tight text-ink">
                  {detail}
                </span>
              </span>
            </div>
          ))}
        </section>

        <section>
          <TicketSectionHeading icon={<User className="size-4" />} title="Passenger(s)" />
          <div className="mt-1 overflow-x-auto rounded-md border border-border">
            <table className="w-full min-w-[540px] text-left text-[9px]">
              <thead className="bg-surface text-secondary-foreground">
                <tr>
                  {["#", "Name", "Type", "Ticket Number", "Frequent Flyer No.", "Seat"].map(
                    (heading) => (
                      <th key={heading} className="px-2 py-1.5 font-semibold">
                        {heading}
                      </th>
                    ),
                  )}
                </tr>
              </thead>
              <tbody>
                <tr className="border-t border-border text-ink">
                  <td className="px-2 py-1.5">1</td>
                  <td className="px-2 py-1.5 font-semibold">Ayush Robario</td>
                  <td className="px-2 py-1.5">Adult</td>
                  <td className="px-2 py-1.5">{firstSegment.ticketNumber ?? "Not provided"}</td>
                  <td className="px-2 py-1.5">
                    {firstSegment.frequentFlyerNumber ?? "Not provided"}
                  </td>
                  <td className="px-2 py-1.5">{seats}</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        <section>
          <TicketSectionHeading
            icon={<BriefcaseBusiness className="size-4" />}
            title={
              flightSegments.length > 1
                ? "Fare Details (Separate Fares for Each Sector)"
                : `Fare Details (${tripTypeLabel})`
            }
          />
          <div className="mt-1 overflow-x-auto rounded-md border border-border">
            <table className="w-full min-w-[600px] text-left text-[9px]">
              <thead className="bg-surface text-secondary-foreground">
                <tr>
                  {[
                    "Sector",
                    "Base Fare",
                    "Fuel Surcharge",
                    "Taxes & Charges",
                    "Other Charges",
                    "Total (USD)",
                  ].map((heading) => (
                    <th key={heading} className="px-2 py-1.5 font-semibold">
                      {heading}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {flightSegments.map((segment) => (
                  <tr
                    key={`${segment.flightNumber}-fare`}
                    className="border-t border-border text-secondary-foreground"
                  >
                    <td className="px-2 py-1.5">{segment.route}</td>
                    <td className="px-2 py-1.5">—</td>
                    <td className="px-2 py-1.5">—</td>
                    <td className="px-2 py-1.5">—</td>
                    <td className="px-2 py-1.5">—</td>
                    <td className="px-2 py-1.5 font-bold">—</td>
                  </tr>
                ))}
              </tbody>
              <tfoot className="border-t border-border bg-lime-100 text-lime-800">
                <tr>
                  <td colSpan={5} className="px-2 py-1.5 text-xs font-bold">
                    Total Amount
                  </td>
                  <td className="px-2 py-1.5 text-right text-xs font-extrabold">{trip.amount}</td>
                </tr>
              </tfoot>
            </table>
          </div>
          <p className="mt-1 text-[8px] text-secondary-foreground">
            Sector-level fare components are not supplied with this trip.
          </p>
        </section>

        <section className="grid items-center gap-3 px-2 py-1 sm:grid-cols-[1fr_auto]">
          <div className="max-w-[280px]">
            <VoucherBarcode value={trip.id} />
            <p className="mt-1 text-[9px] font-semibold text-secondary-foreground">Booking ID: {trip.id}</p>
          </div>
          <div className="flex items-center gap-2">
            <QRCodeSVG
              value={bookingUrl}
              size={64}
              level="M"
              title={`Flight booking ${trip.id}`}
              className="size-16 shrink-0"
            />
            <p className="max-w-32 text-[9px] leading-tight text-secondary-foreground">
              Scan QR Code to view / manage booking on TRAVGENIE.com
            </p>
          </div>
        </section>

        <section className="grid grid-cols-2 gap-px overflow-hidden rounded-md border border-border bg-surface sm:grid-cols-4">
          {[
            {
              icon: <Headphones className="size-5" />,
              title: "24/7 Support",
              detail: "Always here to help",
            },
            {
              icon: <ShieldCheck className="size-5" />,
              title: "Best Fares",
              detail: "Exclusive corporate rates",
            },
            {
              icon: <CalendarDays className="size-5" />,
              title: "Flexible Changes",
              detail: "As per airline policy",
            },
            {
              icon: <Plane className="size-5" />,
              title: "Trusted Partner",
              detail: "Global network",
            },
          ].map(({ icon, title, detail }) => (
            <div
              key={title}
              className="flex items-center justify-center gap-2 bg-surface px-2 py-2"
            >
              <span className="shrink-0 text-lime-700">{icon}</span>
              <span>
                <strong className="block text-[9px] text-ink">{title}</strong>
                <span className="block text-[8px] text-secondary-foreground">{detail}</span>
              </span>
            </div>
          ))}
        </section>

        <footer className="flex items-center justify-between gap-2 bg-brand px-4 py-2.5 text-white">
          <Logo width={110} tone="white" />
          <p className="text-center text-[9px] text-white/85">Corporate Travel Made Simple</p>
        </footer>
      </div>
    </>
  );
}

function FlightVoucherAirport({
  code,
  city,
  country,
  airport,
  time,
  terminal,
  image,
}: {
  code: string;
  city: string;
  country: string;
  airport: string;
  time: string;
  terminal: string;
  image?: string;
}) {
  const displayTime = time.replace(/\s*\([^)]+\)/, "");

  return (
    <div className="flex min-w-0 items-start gap-2">
      {image ? (
        <img
          src={image}
          alt={`${city} skyline`}
          className="size-14 shrink-0 rounded-md object-cover sm:size-[68px]"
        />
      ) : (
        <div className="flex size-14 shrink-0 items-center justify-center rounded-md bg-muted text-xs font-extrabold text-ink sm:size-[68px]">
          {code}
        </div>
      )}
      <div className="min-w-0">
        <p className="text-sm font-extrabold text-ink sm:text-base">{code}</p>
        <p className="text-[9px] font-semibold text-ink">{city}</p>
        <p className="text-[8px] text-secondary-foreground">{country}</p>
        <p className="mt-1 text-sm font-bold text-ink">{displayTime}</p>
        <p className="line-clamp-2 text-[8px] leading-tight text-secondary-foreground">{airport}</p>
        <p className="text-[8px] text-secondary-foreground">{terminal}</p>
      </div>
    </div>
  );
}

function HotelVoucher({ trip }: { trip: TripItem }) {
  const stays = [trip.hotel, ...(trip.hotel.additionalStays ?? [])];
  const totalAmount = stays.reduce((total, stay) => total + stay.roomRate + stay.taxes, 0);
  const voucherReference = trip.hotel.voucherId ?? `HTG${trip.id.replace(/^TG/i, "")}`;
  const [bookingUrl, setBookingUrl] = useState(trip.id);
  const formatUsd = (amount: number) =>
    new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(amount);
  const amenities = [
    { label: "Free Wi-Fi", icon: <Wifi className="size-4" /> },
    { label: "Breakfast", icon: <Coffee className="size-4" /> },
    { label: "Fitness centre", icon: <Dumbbell className="size-4" /> },
    { label: "Swimming pool", icon: <Waves className="size-4" /> },
    { label: "24/7 reception", icon: <BadgeCheck className="size-4" /> },
  ];
  const metadata = [
    {
      label: "Booking ID",
      value: voucherReference,
      icon: <Building2 className="size-5" />,
    },
    {
      label: "Booking Date",
      value: trip.hotel.bookingDate ?? "Not provided",
      icon: <CalendarDays className="size-5" />,
    },
    {
      label: "Booking Status",
      value: trip.status,
      icon: <CheckCircle2 className="size-5 text-success-text" />,
    },
    {
      label: "Voucher Issue Date",
      value: trip.hotel.voucherIssuedDate ?? "Not provided",
      icon: <TicketCheck className="size-5" />,
    },
  ];

  useEffect(() => {
    const bookingPath = `/trips?ticket=${encodeURIComponent(trip.id)}&view=hotel`;
    setBookingUrl(new URL(bookingPath, window.location.origin).toString());
  }, [trip.id]);

  return (
    <>
      <header className="flex items-center justify-between gap-3 border-b border-border px-4 py-3 sm:px-8">
        <Logo width={140} />
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 rounded-l-lg bg-brand px-3 py-2 text-white sm:px-5">
            <Hotel className="size-5 shrink-0" />
            <div>
              <p className="text-[11px] font-extrabold uppercase tracking-wide sm:text-sm">
                Hotel Voucher
              </p>
              <p className="text-[10px] text-white/80">
                {trip.status === "Confirmed" ? "Confirmed Booking" : trip.status}
              </p>
            </div>
          </div>
        </div>
      </header>

      <section className="grid grid-cols-2 gap-px border-b border-border bg-surface sm:grid-cols-4">
        {metadata.map(({ label, value, icon }) => (
          <div key={label} className="flex items-center gap-2 bg-surface px-3 py-2.5 sm:px-4">
            <span className="shrink-0 text-ink">{icon}</span>
            <div className="min-w-0">
              <p className="text-[10px] text-secondary-foreground">{label}</p>
              <p className="mt-0.5 truncate text-xs font-bold text-ink sm:text-sm">{value}</p>
            </div>
          </div>
        ))}
      </section>

      <section className="relative flex min-h-[145px] items-center overflow-hidden bg-brand px-5 py-4 sm:min-h-[170px] sm:px-8">
        <img
          src={hotelRoom}
          alt=""
          className="absolute inset-0 size-full object-cover object-center opacity-65"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-ink/95 via-ink/65 to-transparent" />
        <div className="relative z-10 max-w-lg">
          <h1 className="mt-1 font-display text-[30px] leading-none tracking-[-0.01em] text-lime-400 sm:text-[36px]">
            Hotel Voucher
          </h1>
          <span className="mt-2 inline-flex rounded-md bg-lime-100 px-3 py-1 text-xs font-bold text-ink sm:text-sm">
            {stays.length === 1 ? "Single Stay" : `${stays.length} Hotel Stays`}
          </span>
          <p className="mt-2 text-xs text-white/90 sm:text-sm">
            Your Stay. Our Support.
            <br />
            Business Travel Made Simple.
          </p>
        </div>
      </section>

      <div className="space-y-2 px-4 py-2 sm:space-y-2 sm:px-8 sm:py-2">
        <section>
          <TicketSectionHeading icon={<User className="size-4" />} title="Guest Details" />
          <div className="mt-2 grid grid-cols-2 gap-px overflow-hidden rounded-lg border border-border bg-surface sm:grid-cols-5">
            {[
              ["Guest Name", "Ayush Robario"],
              ["Employee ID", "EMP001"],
              ["Department", "Management"],
              ["Company", "DCB Bank"],
              ["Booking Type", "Business"],
            ].map(([label, value]) => (
              <div key={label} className="bg-surface px-2 py-1.5">
                <p className="text-[9px] text-secondary-foreground">{label}</p>
                <p className="mt-0.5 text-[10px] font-semibold text-ink">{value}</p>
              </div>
            ))}
          </div>
        </section>

        <section>
          <TicketSectionHeading icon={<Plane className="size-4" />} title="Hotel Details" />
          <div className="mt-2 space-y-3">
            {stays.map((stay, index) => (
              <div
                key={stay.confirmationCode}
                className="overflow-hidden rounded-lg border border-border bg-white"
              >
                {stays.length > 1 ? (
                  <div className="flex items-center justify-between gap-2 bg-cobalt-50 px-3 py-2 text-xs font-bold text-ink sm:px-4">
                    <span>
                      Hotel Stay {index + 1} of {stays.length}
                    </span>
                    <span>
                      {stay.stayDates} · {stay.nights} {stay.nights === 1 ? "night" : "nights"}
                    </span>
                  </div>
                ) : null}
                <div className="grid gap-3 p-2 sm:grid-cols-[220px_1fr]">
                  <img
                    src={stay.image ?? hotelRoom}
                    alt={`${stay.name} hotel`}
                    className="h-32 w-full rounded-md object-cover sm:h-full sm:min-h-[134px]"
                  />
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <div>
                        <h3 className="text-sm font-bold text-ink sm:text-base">
                          {stay.name}
                        </h3>
                        <div
                          className="mt-0.5 flex items-center gap-1"
                          aria-label={`${stay.rating ?? 0} out of 5 stars`}
                        >
                          {Array.from({ length: stay.rating ?? 0 }, (_, starIndex) => (
                            <Star
                              key={starIndex}
                              className="size-3 fill-lime-500 text-lime-500"
                            />
                          ))}
                        </div>
                        <p className="mt-1 flex items-start gap-1.5 text-[10px] text-secondary-foreground">
                          <MapPin className="mt-0.5 size-3.5 shrink-0" />
                          {stay.address}
                        </p>
                      </div>
                      <p className="pt-1 text-xs font-semibold tracking-[0.28em] text-secondary-foreground">
                        {stay.propertyBrand ?? "HOTEL"}
                      </p>
                    </div>
                    <div className="mt-2 grid grid-cols-2 gap-x-1 gap-y-1 border-t border-border pt-2 sm:grid-cols-5">
                      {[
                        {
                          label: "Check-in",
                          value: stay.checkIn,
                          icon: <CalendarDays className="size-3.5" />,
                        },
                        {
                          label: "Check-out",
                          value: stay.checkOut,
                          icon: <CalendarDays className="size-3.5" />,
                        },
                        {
                          label: "Stay Duration",
                          value: `${stay.nights} ${stay.nights === 1 ? "Night" : "Nights"}`,
                          icon: <Clock4 className="size-3.5" />,
                        },
                        {
                          label: "Room Type",
                          value: stay.roomType,
                          icon: <Hotel className="size-3.5" />,
                        },
                        {
                          label: "Guests",
                          value: stay.guestCount ?? "1 Adult",
                          icon: <User className="size-3.5" />,
                        },
                      ].map(({ label, value, icon }) => (
                        <div key={label}>
                          <p className="flex items-center gap-1 text-[9px] text-secondary-foreground">
                            <span className="text-ink">{icon}</span>
                            {label}
                          </p>
                          <p className="mt-0.5 text-[9px] font-semibold leading-tight text-ink">
                            {value}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
                <div className="grid grid-cols-3 gap-y-1 border-t border-border bg-surface px-2 py-2 sm:grid-cols-5">
                  {(stay.amenities ?? ["Check with the hotel for available amenities"]).map(
                    (label, amenityIndex) => (
                      <span
                        key={label}
                        className="flex items-center gap-1.5 text-[9px] font-medium text-secondary-foreground"
                      >
                        <span className="text-lime-700">
                          {stay.amenities ? (
                            (amenities[amenityIndex]?.icon ?? <Info className="size-4" />)
                          ) : (
                            <Info className="size-4" />
                          )}
                        </span>
                        {label}
                      </span>
                    ),
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section>
          <TicketSectionHeading
            icon={<FileText className="size-4" />}
            title="Room & Rate Details"
          />
          <div className="mt-2 overflow-x-auto rounded-lg border border-border">
            <table className="w-full min-w-[680px] text-left text-[10px]">
              <thead className="bg-surface text-secondary-foreground">
                <tr>
                  <th className="px-2 py-1">#</th>
                  <th className="px-2 py-1">Room Type</th>
                  <th className="px-2 py-1">No. of Guests</th>
                  <th className="px-2 py-1">Nights</th>
                  <th className="px-2 py-1">Room Rate (USD)</th>
                  <th className="px-2 py-1">Taxes &amp; Fees (USD)</th>
                  <th className="px-2 py-1 text-right">Total (USD)</th>
                </tr>
              </thead>
              <tbody>
                {stays.map((stay, index) => (
                  <tr
                    key={stay.confirmationCode}
                    className="border-t border-border text-ink"
                  >
                    <td className="px-2 py-1">{index + 1}</td>
                    <td className="px-2 py-1">{stay.roomType}</td>
                    <td className="px-2 py-1">{stay.guestCount ?? "1 Adult"}</td>
                    <td className="px-2 py-1">{stay.nights}</td>
                    <td className="px-2 py-1">{formatUsd(stay.roomRate)}</td>
                    <td className="px-2 py-1">{formatUsd(stay.taxes)}</td>
                    <td className="px-2 py-1 text-right font-bold">
                      {formatUsd(stay.roomRate + stay.taxes)}
                    </td>
                  </tr>
                ))}
              </tbody>
              <tfoot className="border-t border-border bg-lime-100 text-lime-800">
                <tr>
                  <td colSpan={6} className="px-3 py-1.5 font-bold">
                    Total Paid
                  </td>
                  <td className="px-3 py-1.5 text-right text-sm font-extrabold">
                    USD {totalAmount.toFixed(2)}
                  </td>
                </tr>
              </tfoot>
            </table>
          </div>
        </section>

        <section className="grid gap-3 sm:grid-cols-[1fr_1.1fr]">
          <div className="rounded-lg border border-border bg-surface p-2.5 sm:p-3">
            <TicketSectionHeading
              icon={<Info className="size-4" />}
              title="Important Information"
              compact
            />
            <ul className="mt-1.5 list-disc space-y-0.5 pl-4 text-[8px] leading-[1.3] text-secondary-foreground">
              <li>Check-in time is 3:00 PM and check-out time is 12:00 PM.</li>
              <li>Early check-in or late check-out is subject to availability.</li>
              <li>Please present a valid ID at check-in.</li>
              <li>Room rates include taxes and service charges.</li>
              <li>Cancellation and amendments are as per hotel policy.</li>
              <li>For changes or cancellations, please contact TravGenie support.</li>
              <li>Hotel contact: +971 4 435 0000.</li>
            </ul>
          </div>
          <div className="rounded-lg border border-border bg-white p-2.5 sm:p-3">
            <TicketSectionHeading
              icon={<Calendar className="size-4 text-destructive" />}
              title="Cancellation Policy"
              compact
            />
            <div className="mt-1.5 space-y-1 text-[8px] leading-[1.3] text-secondary-foreground">
              {stays.map((stay) => (
                <p key={stay.confirmationCode}>
                  {stay.cancellationPolicy ??
                    "Cancellation and amendment terms are set by the property. Please check the original booking confirmation before making changes."}
                </p>
              ))}
            </div>
            <div className="mt-3 grid grid-cols-[1fr_auto] items-end gap-3 border-t border-border pt-3">
              <div>
                <VoucherBarcode value={voucherReference} />
                <p className="mt-1 text-[9px] font-semibold text-secondary-foreground">
                  Voucher Number: {voucherReference}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <QRCodeSVG
                  value={bookingUrl}
                  size={56}
                  level="M"
                  title={`Hotel booking ${trip.id}`}
                  className="size-14 shrink-0"
                />
                <p className="max-w-24 text-[8px] leading-tight text-secondary-foreground">
                  Scan QR Code to view / manage booking on TRAVGENIE.com
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="grid grid-cols-2 gap-px overflow-hidden rounded-lg border border-border bg-surface sm:grid-cols-4">
          {[
            {
              icon: <Headphones className="size-5" />,
              label: "24/7 Support",
              detail: "Always here to help",
            },
            {
              icon: <ShieldCheck className="size-5" />,
              label: "Best Fares",
              detail: "Exclusive corporate rates",
            },
            {
              icon: <CalendarDays className="size-5" />,
              label: "Flexible Changes",
              detail: "As per hotel policy",
            },
            {
              icon: <Plane className="size-5" />,
              label: "Trusted Partner",
              detail: "Global network",
            },
          ].map((benefit) => (
            <div
              key={benefit.label}
              className="flex items-center justify-center gap-2 bg-surface px-2 py-3"
            >
              <span className="shrink-0 text-lime-700">{benefit.icon}</span>
              <span>
                <strong className="block text-[9px] text-ink">{benefit.label}</strong>
                <span className="block text-[8px] text-secondary-foreground">{benefit.detail}</span>
              </span>
            </div>
          ))}
        </section>

        <footer className="flex flex-wrap items-center justify-between gap-3 border-t-2 border-brand bg-brand px-4 py-3 text-white sm:px-5">
          <Logo width={124} tone="white" />
          <p className="hidden text-center text-[10px] text-white/80 sm:block">
            Corporate Travel Made Simple
          </p>
          <p className="text-right text-[9px] leading-relaxed text-white/80">
            Hotel voucher reference
            <br />
            <strong className="text-white">{voucherReference}</strong>
          </p>
        </footer>
      </div>
    </>
  );
}

const code39Patterns: Record<string, string> = {
  "0": "nnnwwnwnn",
  "1": "wnnwnnnnw",
  "2": "nnwwnnnnw",
  "3": "wnwwnnnnn",
  "4": "nnnwwnnnw",
  "5": "wnnwwnnnn",
  "6": "nnwnnwwnn",
  "7": "nnnwnnwnw",
  "8": "wnnwnnwnn",
  "9": "nnwwnnwnn",
  A: "wnnnnwnnw",
  B: "nnwnnwnnw",
  C: "wnwnnwnnn",
  D: "nnnnwwnnw",
  E: "wnnnwwnnn",
  F: "nnwnwwnnn",
  G: "nnnnnwwnw",
  H: "wnnnnwwnn",
  I: "nnwnnwwnn",
  J: "nnnnwwwnn",
  K: "wnnnnnnww",
  L: "nnwnnnnww",
  M: "wnwnnnnwn",
  N: "nnnnwnnww",
  O: "wnnnwnnwn",
  P: "nnwnwnnwn",
  Q: "nnnnnnwww",
  R: "wnnnnnwwn",
  S: "nnwnnnwwn",
  T: "nnnnwnwwn",
  U: "wwnnnnnnw",
  V: "nwwnnnnnw",
  W: "wwwnnnnnn",
  X: "nwnnwnnnw",
  Y: "wwnnwnnnn",
  Z: "nwwnwnnnn",
  "*": "nwnnwnwnn",
};

function VoucherBarcode({ value }: { value: string }) {
  const encodedValue = `*${value.toUpperCase()}*`;
  const height = 36;
  let x = 0;
  const bars: Array<{ x: number; width: number }> = [];

  for (const [characterIndex, character] of [...encodedValue].entries()) {
    const pattern = code39Patterns[character];
    if (!pattern) {
      throw new Error(`Unsupported Code 39 character in voucher reference: ${character}`);
    }

    for (const [elementIndex, element] of [...pattern].entries()) {
      const width = element === "w" ? 3 : 1;
      if (elementIndex % 2 === 0) bars.push({ x, width });
      x += width;
    }
    if (characterIndex < encodedValue.length - 1) x += 1;
  }

  return (
    <svg
      role="img"
      aria-label={`Code 39 barcode for ${value}`}
      viewBox={`0 0 ${x} ${height}`}
      className="h-9 w-full"
      preserveAspectRatio="none"
    >
      <rect width={x} height={height} fill="white" />
      {bars.map((bar, index) => (
        <rect key={index} x={bar.x} y="0" width={bar.width} height={height} fill="#13294B" />
      ))}
    </svg>
  );
}

function TicketSectionHeading({
  icon,
  title,
  compact = false,
}: {
  icon: React.ReactNode;
  title: string;
  compact?: boolean;
}) {
  return (
    <h2
      className={cn(
        "flex items-center gap-2 font-bold text-ink",
        compact ? "px-3 pt-3 text-xs" : "text-sm sm:text-base",
      )}
    >
      <span className="text-lime-700">{icon}</span>
      {title}
    </h2>
  );
}

/** Quick New Booking Modal */
function NewBookingModal({
  onClose,
  onSelectFlight,
  onSelectHotel,
}: {
  onClose: () => void;
  onSelectFlight: () => void;
  onSelectHotel: () => void;
}) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-ink/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="relative w-full max-w-md rounded-[18px] bg-white shadow-float p-6 sm:p-7 animate-in zoom-in-95 duration-200">
        <button
          onClick={onClose}
          className="absolute top-5 right-5 flex size-8 items-center justify-center rounded-full bg-muted text-secondary-foreground hover:bg-brand hover:text-white transition-colors"
        >
          <X className="size-4" />
        </button>

        <h2 className="font-display text-[25px] leading-none font-medium text-ink">Start a New Booking</h2>
        <p className="mt-1 text-[13px] text-secondary-foreground">
          Choose what you want to book for your next corporate business trip:
        </p>

        <div className="mt-5 space-y-3">
          <button
            onClick={onSelectFlight}
            className="group flex w-full items-center gap-4 rounded-xl border border-border p-4 text-left transition-all hover:border-brand hover:bg-lime-50 hover:shadow-sm"
          >
            <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-brand text-lime-400">
              <Plane className="size-5 -rotate-45" />
            </div>
            <div className="flex-1">
              <h3 className="text-[15px] font-bold text-ink group-hover:text-lime-800 transition-colors">
                Book a Flight
              </h3>
              <p className="text-[12px] text-secondary-foreground">
                Domestic & international corporate flights with policy-checked fares.
              </p>
            </div>
            <ArrowRight className="size-4 text-muted-foreground group-hover:translate-x-1 group-hover:text-lime-700 transition-all" />
          </button>

          <button
            onClick={onSelectHotel}
            className="group flex w-full items-center gap-4 rounded-xl border border-border p-4 text-left transition-all hover:border-brand hover:bg-lime-50 hover:shadow-sm"
          >
            <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-brand text-lime-400">
              <Hotel className="size-5" />
            </div>
            <div className="flex-1">
              <h3 className="text-[15px] font-bold text-ink group-hover:text-lime-800 transition-colors">
                Book a Hotel
              </h3>
              <p className="text-[12px] text-secondary-foreground">
                Preferred company rates, luxury suites & business-ready amenities.
              </p>
            </div>
            <ArrowRight className="size-4 text-muted-foreground group-hover:translate-x-1 group-hover:text-lime-700 transition-all" />
          </button>
        </div>
      </div>
    </div>
  );
}
