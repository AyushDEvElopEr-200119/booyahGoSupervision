import hotelDowntown from "@/assets/hotel-downtown.jpg";
import hotelCreek from "@/assets/hotel-creek.jpg";
import hotelIbis from "@/assets/hotel-ibis.jpg";

export type PolicyKind = "within" | "approval" | "out";

export type Flight = {
  id: string;
  airline: string;
  code: string;
  depart: string;
  departCode: string;
  arrive: string;
  arriveCode: string;
  duration: string;
  stops: "Direct";
  checkedBag: string;
  cabinBag: string;
  price: number;
};

export const flights: Flight[] = [
  {
    id: "WY611",
    airline: "Oman Air",
    code: "WY",
    depart: "10:00",
    departCode: "MCT",
    arrive: "11:30",
    arriveCode: "DXB",
    duration: "1h 30m",
    stops: "Direct",
    checkedBag: "25 kg",
    cabinBag: "7 kg",
    price: 196,
  },
  {
    id: "EK863",
    airline: "Emirates",
    code: "EK",
    depart: "11:20",
    departCode: "MCT",
    arrive: "12:50",
    arriveCode: "DXB",
    duration: "1h 30m",
    stops: "Direct",
    checkedBag: "30 kg",
    cabinBag: "7 kg",
    price: 224,
  },
  {
    id: "FZ044",
    airline: "flydubai",
    code: "FZ",
    depart: "14:10",
    departCode: "MCT",
    arrive: "15:45",
    arriveCode: "DXB",
    duration: "1h 35m",
    stops: "Direct",
    checkedBag: "20 kg",
    cabinBag: "7 kg",
    price: 168,
  },
  {
    id: "WY615",
    airline: "Oman Air",
    code: "WY",
    depart: "16:45",
    departCode: "MCT",
    arrive: "18:15",
    arriveCode: "DXB",
    duration: "1h 30m",
    stops: "Direct",
    checkedBag: "25 kg",
    cabinBag: "7 kg",
    price: 210,
  },
  {
    id: "EK867",
    airline: "Emirates",
    code: "EK",
    depart: "19:00",
    departCode: "MCT",
    arrive: "20:30",
    arriveCode: "DXB",
    duration: "1h 30m",
    stops: "Direct",
    checkedBag: "30 kg",
    cabinBag: "7 kg",
    price: 245,
  },
];

export const stopFilters = [
  { name: "Direct Flights Only", price: 168 },
  { name: "1 Stop", price: 215 },
  { name: "2+ Stops", price: 340 },
];

export const airlineFilters = [
  { name: "Oman Air", price: 196 },
  { name: "Emirates", price: 224 },
  { name: "flydubai", price: 168 },
  { name: "Etihad Airways", price: 280 },
];

export const flightPolicyFilters = [
  { id: "all", label: "All Flights", count: 48 },
  { id: "within", label: "Within Policy Only", count: 34 },
  { id: "preferred", label: "Preferred Airlines", count: 21 },
  { id: "direct", label: "Direct Only", count: 18 },
];

export const hotelPolicyFilters = [
  { id: "all", label: "All Hotels", count: 124 },
  { id: "within", label: "Within Policy (< USD 300)", count: 96 },
  { id: "preferred", label: "Company Preferred", count: 42 },
];

export const starFilters = [
  { stars: 5, label: "5 Stars", count: 38 },
  { stars: 4, label: "4 Stars", count: 54 },
  { stars: 3, label: "3 Stars", count: 28 },
];

export type Hotel = {
  id: string;
  name: string;
  area: string;
  city: string;
  stars: number;
  rating: number;
  reviews: number;
  price: number;
  preferred?: boolean;
  policy: PolicyKind;
  image: string;
  amenities: string[];
};

export const hotels: Hotel[] = [
  {
    id: "rove-downtown",
    name: "Rove Downtown Dubai",
    area: "Downtown Dubai",
    city: "Dubai",
    stars: 4,
    rating: 8.8,
    reviews: 1420,
    price: 246,
    preferred: true,
    policy: "within",
    image: hotelDowntown,
    amenities: ["Free WiFi", "Breakfast Included", "Gym", "Pool"],
  },
  {
    id: "hyatt-regency",
    name: "Hyatt Regency Dubai Creek",
    area: "Deira / Creek",
    city: "Dubai",
    stars: 5,
    rating: 8.6,
    reviews: 980,
    price: 285,
    preferred: true,
    policy: "within",
    image: hotelCreek,
    amenities: ["Free WiFi", "Meeting Facilities", "Airport Shuttle", "Spa"],
  },
  {
    id: "ibis-one-central",
    name: "ibis One Central",
    area: "Trade Centre",
    city: "Dubai",
    stars: 3,
    rating: 8.1,
    reviews: 640,
    price: 142,
    policy: "within",
    image: hotelIbis,
    amenities: ["Free WiFi", "Restaurant", "Metro Access"],
  },
  {
    id: "address-downtown",
    name: "Address Downtown",
    area: "Downtown Dubai",
    city: "Dubai",
    stars: 5,
    rating: 9.2,
    reviews: 2100,
    price: 490,
    policy: "approval",
    image: hotelDowntown,
    amenities: ["Burj View", "Luxury Spa", "Infinity Pool", "Fine Dining"],
  },
];

export const amenityFilters = [
  { name: "Free WiFi", count: 320 },
  { name: "Breakfast Included", count: 281 },
  { name: "Airport Shuttle", count: 96 },
  { name: "Meeting Facilities", count: 142 },
  { name: "Gym", count: 118 },
];

/* ------------------------------------------------------------- dashboard */

export const spendTrend = [
  { month: "Apr", flights: 15000, hotels: 7000 },
  { month: "May", flights: 16000, hotels: 11000 },
  { month: "Jun", flights: 17000, hotels: 13000 },
  { month: "Jul", flights: 17500, hotels: 14000 },
  { month: "Aug", flights: 18000, hotels: 14500 },
  { month: "Sep", flights: 17500, hotels: 14000 },
];

export const bookingTrend = [
  { month: "Apr", flights: 18, hotels: 10 },
  { month: "May", flights: 22, hotels: 14 },
  { month: "Jun", flights: 26, hotels: 17 },
  { month: "Jul", flights: 29, hotels: 19 },
  { month: "Aug", flights: 34, hotels: 22 },
  { month: "Sep", flights: 31, hotels: 20 },
];

export const spendBreakdown = [
  { name: "Flights", value: 11200, pct: "61%", color: "#121418" },
  { name: "Hotels", value: 7220, pct: "39%", color: "#3B63F3" },
];

export type Booking = {
  id: string;
  type: "Flight" | "Hotel";
  traveller: string;
  route: string;
  date: string;
  amount: string;
  status: "Confirmed" | "Pending Approval" | "On Hold";
};

export const recentBookings: Booking[] = [
  {
    id: "TG264875",
    type: "Flight",
    traveller: "Ayush Robario",
    route: "MCT → DXB",
    date: "12 Nov 2026",
    amount: "USD 420",
    status: "Confirmed",
  },
  {
    id: "TG264874",
    type: "Hotel",
    traveller: "Ayush Robario",
    route: "Rove Downtown Dubai",
    date: "12 Nov – 15 Nov 2026",
    amount: "USD 246",
    status: "Confirmed",
  },
  {
    id: "TG264873",
    type: "Flight",
    traveller: "Team (3)",
    route: "MCT → BLR",
    date: "03 Dec 2026",
    amount: "USD 680",
    status: "Pending Approval",
  },
  {
    id: "TG264872",
    type: "Hotel",
    traveller: "Ayush Robario",
    route: "Hyatt Regency Dubai",
    date: "10 Jan – 12 Jan 2027",
    amount: "USD 1,280",
    status: "On Hold",
  },
  {
    id: "TG264871",
    type: "Flight",
    traveller: "John Mathew",
    route: "DXB → LHR",
    date: "20 Jan 2027",
    amount: "USD 590",
    status: "Confirmed",
  },
];

export const topDestinations = [
  { city: "Dubai, UAE", count: 22, image: hotelDowntown },
  { city: "Bangalore, India", count: 8, image: hotelCreek },
  { city: "London, UK", count: 5, image: hotelIbis },
  { city: "Muscat, Oman", count: 4, image: hotelCreek },
  { city: "Singapore", count: 3, image: hotelDowntown },
];

export const upcomingTrips = [
  {
    kind: "flight" as const,
    date: "12 Nov 2026",
    title: "Dubai, UAE",
    range: "12 Nov – 15 Nov 2026",
    sub: "MCT → DXB | 1 Traveller",
  },
  {
    kind: "hotel" as const,
    date: "12 Nov 2026",
    title: "Rove Downtown Dubai",
    range: "12 Nov – 15 Nov 2026",
    sub: "1 Room | 1 Guest",
  },
  {
    kind: "flight" as const,
    date: "03 Dec 2026",
    title: "Bangalore, India",
    range: "03 Dec – 06 Dec 2026",
    sub: "MCT → BLR | 1 Traveller",
  },
];

export const importantUpdates = [
  {
    icon: "tag" as const,
    title: "Corporate Fare Update",
    body: "New discounted fares available for Dubai and London routes.",
    date: "28 Sep 2026",
  },
  {
    icon: "doc" as const,
    title: "Travel Policy Reminder",
    body: "Advance approval required for business class travel.",
    date: "25 Sep 2026",
  },
  {
    icon: "building" as const,
    title: "Hotel Inventory Update",
    body: "New partner hotels added in Dubai and Singapore.",
    date: "22 Sep 2026",
  },
];

export const kpis = [
  {
    icon: "plane" as const,
    value: "24",
    label: "Flight Bookings",
    trend: "20%",
    up: true,
    spark: [8, 11, 9, 14, 13, 18, 16, 21],
    tone: "gold" as const,
    chart: "area" as const,
  },
  {
    icon: "building" as const,
    value: "18",
    label: "Hotel Bookings",
    trend: "12%",
    up: true,
    spark: [6, 9, 8, 12, 11, 15, 17, 19],
    tone: "blue" as const,
    chart: "area" as const,
  },
  {
    icon: "coins" as const,
    value: "USD 18,420",
    label: "Total Spend",
    trend: "15%",
    up: true,
    spark: [7, 9, 12, 10, 14, 13, 17, 19],
    tone: "grey" as const,
    chart: "bar" as const,
  },
  {
    icon: "hourglass" as const,
    value: "3",
    label: "Pending Approvals",
    trend: "50%",
    up: false,
    spark: [4, 6, 5, 9, 7, 11, 10, 15],
    tone: "red" as const,
    chart: "bar" as const,
  },
];

export const policyCompliance = [
  { name: "Within Policy", value: 42, color: "#16A35A" },
  { name: "Needs Approval", value: 5, color: "#E07B0C" },
  { name: "Out of Policy", value: 1, color: "#E2483D" },
];

/** Event dots in the November 2026 calendar. */
export const calendarEvents: Record<number, "gold" | "blue"> = {
  2: "gold",
  3: "gold",
  14: "gold",
  19: "blue",
  22: "gold",
  23: "gold",
};

/* ------------------------------------------------- dashboard: extra sections */

export const nextTrip = {
  pnr: "TG264875",
  status: "Confirmed",
  date: "Tue, 12 Nov 2026",
  airline: "Oman Air",
  flight: "WY 611",
  cabin: "Economy",
  duration: "1h 30m",
  from: { code: "MCT", city: "Muscat", time: "10:00" },
  to: { code: "DXB", city: "Dubai", time: "11:30" },
  seat: "14A",
  gate: "B7",
  terminal: "T1",
  boarding: "09:20",
  hotel: "Rove Downtown Dubai",
  nights: 3,
};

export type Approval = {
  id: string;
  traveller: string;
  initials: string;
  kind: "Flight" | "Hotel";
  trip: string;
  date: string;
  amount: string;
  reason: string;
};

export const pendingApprovals: Approval[] = [
  {
    id: "TG264873",
    traveller: "Team (3)",
    initials: "T3",
    kind: "Flight",
    trip: "MCT → BLR",
    date: "03 Dec 2026",
    amount: "USD 680",
    reason: "Exceeds domestic budget limit",
  },
  {
    id: "TG264880",
    traveller: "Sara Khan",
    initials: "SK",
    kind: "Hotel",
    trip: "Hyatt Regency Dubai Creek",
    date: "18 Nov 2026",
    amount: "USD 855",
    reason: "Above nightly cap (USD 250)",
  },
  {
    id: "TG264881",
    traveller: "John Mathew",
    initials: "JM",
    kind: "Flight",
    trip: "DXB → LHR · Business",
    date: "20 Jan 2027",
    amount: "USD 2,140",
    reason: "Business class requires approval",
  },
];

export const travelBudget = {
  annual: 60000,
  used: 18420,
  departments: [
    { name: "Management", used: 7850, budget: 15000 },
    { name: "Sales", used: 5420, budget: 18000 },
    { name: "Engineering", used: 3100, budget: 12000 },
    { name: "Finance", used: 2050, budget: 8000 },
  ],
};

export const savings = {
  total: 3240,
  pct: "15%",
  items: [
    { label: "Negotiated airfares", value: 1860 },
    { label: "Preferred hotel rates", value: 1020 },
    { label: "Advance booking", value: 360 },
  ],
};

export const carbon = {
  total: "2.4",
  change: "-8%",
  flights: 2.1,
  hotels: 0.3,
  monthly: [
    { month: "Apr", value: 0.32 },
    { month: "May", value: 0.41 },
    { month: "Jun", value: 0.45 },
    { month: "Jul", value: 0.38 },
    { month: "Aug", value: 0.47 },
    { month: "Sep", value: 0.37 },
  ],
};

export const travelAdvisories = [
  {
    city: "Dubai, UAE",
    type: "Weather",
    text: "Clear skies with highs of 31°C through the week.",
    level: "info" as const,
  },
  {
    city: "London, UK",
    type: "Rail disruption",
    text: "Expect delays on Heathrow Express on 20–21 Jan.",
    level: "warn" as const,
  },
  {
    city: "Bangalore, India",
    type: "Visa",
    text: "e-Visa processing can take up to 72 hours.",
    level: "info" as const,
  },
];

export const teamOnTheMove = [
  { name: "John Mathew", initials: "JM", where: "London, UK", status: "In transit" },
  { name: "Sara Khan", initials: "SK", where: "Dubai, UAE", status: "Checked in" },
  { name: "Ravi Menon", initials: "RM", where: "Singapore", status: "Departs 14:30" },
  { name: "Leena Thomas", initials: "LT", where: "Muscat, Oman", status: "Returning today" },
];
