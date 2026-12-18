/* BooyahGo admin portal — mock data. All names, suppliers and APIs are fictional. */

let seed = 20261219;
const rnd = () => {
  seed = (seed * 1664525 + 1013904223) % 4294967296;
  return seed / 4294967296;
};
const pick = <T,>(arr: readonly T[]): T => arr[Math.floor(rnd() * arr.length)]!;
const int = (a: number, b: number) => Math.floor(a + rnd() * (b - a + 1));
const pad = (n: number, l = 2) => String(n).padStart(l, "0");

export type Product = "Hotel" | "Activity";
export type Channel = "Web" | "iOS" | "Android" | "Call centre";

export const destinations = ["Dubai", "Abu Dhabi", "Muscat", "Doha", "Bali", "Bangkok", "Singapore", "Istanbul", "London", "Maldives"] as const;
export const channels: Channel[] = ["Web", "iOS", "Android", "Call centre"];

/* ------------------------------------------------------------------ suppliers */

export type Supplier = {
  id: string;
  name: string;
  type: "Hotel" | "Activity" | "Both";
  model: "API" | "Extranet" | "Direct contract";
  region: string;
  contact: string;
  email: string;
  currency: string;
  credit: number;
  used: number;
  commission: number;
  bookings: number;
  revenue: number;
  rating: number;
  fulfilment: number;
  status: "Active" | "Inactive" | "Suspended";
  contractEnds: string;
};

export const suppliers: Supplier[] = [
  { id: "SUP-101", name: "StayLink XML", type: "Hotel", model: "API", region: "Global", contact: "Maya Feld", email: "partners@staylink.example", currency: "USD", credit: 250000, used: 162400, commission: 12, bookings: 3842, revenue: 1284000, rating: 4.6, fulfilment: 99.2, status: "Active", contractEnds: "2027-06-30" },
  { id: "SUP-102", name: "GlobeBeds Network", type: "Hotel", model: "API", region: "EMEA", contact: "Omar Haddad", email: "ops@globebeds.example", currency: "USD", credit: 180000, used: 141900, commission: 10, bookings: 2911, revenue: 948500, rating: 4.4, fulfilment: 98.7, status: "Active", contractEnds: "2027-03-31" },
  { id: "SUP-103", name: "RoomNest Direct", type: "Hotel", model: "API", region: "APAC", contact: "Lin Wei", email: "connect@roomnest.example", currency: "SGD", credit: 120000, used: 38200, commission: 14, bookings: 1204, revenue: 402300, rating: 4.2, fulfilment: 97.9, status: "Active", contractEnds: "2026-12-31" },
  { id: "SUP-104", name: "TripVerse Activities", type: "Activity", model: "API", region: "Global", contact: "Sara Ortiz", email: "b2b@tripverse.example", currency: "USD", credit: 90000, used: 51800, commission: 18, bookings: 4120, revenue: 386900, rating: 4.7, fulfilment: 99.5, status: "Active", contractEnds: "2027-09-30" },
  { id: "SUP-105", name: "Funtastic Tours Hub", type: "Activity", model: "API", region: "MENA", contact: "Rami Saleh", email: "api@funtastic.example", currency: "AED", credit: 60000, used: 57100, commission: 20, bookings: 2378, revenue: 211400, rating: 4.1, fulfilment: 96.4, status: "Active", contractEnds: "2027-01-31" },
  { id: "SUP-106", name: "Arabian Nights DMC", type: "Both", model: "Direct contract", region: "UAE & Oman", contact: "Fatima Noor", email: "contracts@andmc.example", currency: "AED", credit: 75000, used: 22800, commission: 16, bookings: 861, revenue: 274600, rating: 4.8, fulfilment: 99.8, status: "Active", contractEnds: "2027-12-31" },
  { id: "SUP-107", name: "IslandHop Excursions", type: "Activity", model: "Extranet", region: "Maldives & Bali", contact: "Dewi Putri", email: "hello@islandhop.example", currency: "USD", credit: 30000, used: 4100, commission: 22, bookings: 412, revenue: 58200, rating: 4.5, fulfilment: 98.1, status: "Inactive", contractEnds: "2026-10-31" },
  { id: "SUP-108", name: "EuroStay Connect", type: "Hotel", model: "API", region: "Europe", contact: "Lukas Brandt", email: "it@eurostay.example", currency: "EUR", credit: 140000, used: 139200, commission: 9, bookings: 1566, revenue: 512700, rating: 3.9, fulfilment: 95.2, status: "Suspended", contractEnds: "2027-02-28" },
];

/* ------------------------------------------------------------------ inventory */

export type HotelInv = {
  id: string;
  name: string;
  city: string;
  stars: number;
  supplier: string;
  rooms: number;
  allotment: number;
  sold: number;
  rate: number;
  markup: number;
  rating: number;
  active: boolean;
  featured: boolean;
  refundable: boolean;
};

const hotelNames = [
  "Marina Pearl Resort", "Desert Rose Suites", "Azure Bay Hotel", "Old Town Courtyard", "Skyline Grand", "Palm Crescent Villas",
  "Corniche Harbour Inn", "Lotus Garden Retreat", "Sapphire Lagoon Resort", "Golden Dune Lodge", "Harbourfront Plaza", "Bosphorus View Hotel",
  "Coral Reef Water Villas", "Mandarin Court Hotel", "Royal Souk Residence", "Cedar Hill Boutique", "Seaside Breeze Hotel", "Twin Towers Suites",
];

export const hotelInventory: HotelInv[] = hotelNames.map((name, i) => {
  const rooms = int(60, 420);
  const allotment = Math.round(rooms * (0.25 + rnd() * 0.4));
  return {
    id: `HTL-${2001 + i}`,
    name,
    city: destinations[i % destinations.length]!,
    stars: pick([3, 4, 4, 5, 5]),
    supplier: pick(["StayLink XML", "GlobeBeds Network", "RoomNest Direct", "Arabian Nights DMC", "EuroStay Connect"]),
    rooms,
    allotment,
    sold: Math.round(allotment * (0.3 + rnd() * 0.65)),
    rate: int(68, 640),
    markup: pick([8, 10, 12, 15, 18]),
    rating: Math.round((3.8 + rnd() * 1.2) * 10) / 10,
    active: rnd() > 0.15,
    featured: rnd() > 0.7,
    refundable: rnd() > 0.35,
  };
});

export type ActivityInv = {
  id: string;
  name: string;
  city: string;
  category: string;
  duration: string;
  supplier: string;
  price: number;
  capacity: number;
  booked: number;
  rating: number;
  active: boolean;
  instant: boolean;
  pickup: boolean;
};

const acts: [string, string, string][] = [
  ["Evening Desert Safari with BBQ", "Adventure", "6h"], ["Skyline Observation Deck Pass", "Attractions", "2h"], ["Dhow Cruise Dinner", "Cruises", "3h"],
  ["Old Souk Walking Tour", "Culture", "3h"], ["Hot Air Balloon at Sunrise", "Adventure", "4h"], ["Mangrove Kayak Tour", "Nature", "2h"],
  ["Wadi & Mountain 4x4 Day Trip", "Adventure", "9h"], ["Floating Market Day Tour", "Culture", "8h"], ["Night Safari Park Entry", "Attractions", "4h"],
  ["Snorkelling Sandbank Trip", "Water sports", "5h"], ["Temple & Rice Terrace Tour", "Culture", "10h"], ["Bosphorus Sunset Cruise", "Cruises", "2.5h"],
  ["Thames River Hop-on Pass", "Cruises", "1 day"], ["Theme Park Day Ticket", "Theme parks", "1 day"], ["Pearl Diving Experience", "Water sports", "4h"],
  ["Street Food Tasting Walk", "Food & drink", "3h"], ["Aquarium & Underwater Zoo", "Attractions", "2h"], ["Seaplane Scenic Flight", "Adventure", "1h"],
];

export const activityInventory: ActivityInv[] = acts.map(([name, category, duration], i) => {
  const capacity = int(20, 200);
  return {
    id: `ACT-${3001 + i}`,
    name,
    city: destinations[(i * 3) % destinations.length]!,
    category,
    duration,
    supplier: pick(["TripVerse Activities", "Funtastic Tours Hub", "Arabian Nights DMC", "IslandHop Excursions"]),
    price: int(25, 420),
    capacity,
    booked: Math.round(capacity * (0.2 + rnd() * 0.75)),
    rating: Math.round((4 + rnd()) * 10) / 10,
    active: rnd() > 0.12,
    instant: rnd() > 0.3,
    pickup: rnd() > 0.45,
  };
});

/* ------------------------------------------------------------------ customers */

const firsts = ["Aisha", "Rahul", "Emma", "Yusuf", "Sofia", "Daniel", "Noura", "Arjun", "Chloe", "Hamza", "Priya", "Lucas", "Mariam", "Ethan", "Leila", "Karan", "Zara", "Oliver", "Huda", "Ravi", "Grace", "Tariq", "Meera", "Adam"];
const lasts = ["Khan", "Sharma", "Wilson", "Al Mansoori", "Rossi", "Lee", "Haddad", "Patel", "Martin", "Qureshi", "Nair", "Silva", "Farouk", "Brown", "Nasser", "Mehta", "Ali", "Taylor", "Saeed", "Iyer"];
export const tiers = ["Explorer", "Silver", "Gold", "Platinum"] as const;
export type Tier = (typeof tiers)[number];

export type Customer = {
  id: string;
  name: string;
  initials: string;
  email: string;
  country: string;
  joined: string;
  bookings: number;
  spend: number;
  points: number;
  tier: Tier;
  status: "Active" | "Blocked";
  channel: Channel;
};

export const customers: Customer[] = Array.from({ length: 48 }, (_, i) => {
  const f = pick(firsts);
  const l = pick(lasts);
  const bookings = int(1, 34);
  const spend = bookings * int(180, 1400);
  const tier: Tier = spend > 26000 ? "Platinum" : spend > 12000 ? "Gold" : spend > 4000 ? "Silver" : "Explorer";
  return {
    id: `CUS-${10421 + i}`,
    name: `${f} ${l}`,
    initials: `${f[0]}${l[0]}`,
    email: `${f.toLowerCase()}.${l.toLowerCase().replace(/\s/g, "")}@mail.example`,
    country: pick(["UAE", "Oman", "India", "UK", "Saudi Arabia", "Qatar", "Germany", "Singapore"]),
    joined: `202${int(3, 6)}-${pad(int(1, 12))}-${pad(int(1, 28))}`,
    bookings,
    spend,
    points: Math.round(spend * 1.5),
    tier,
    status: rnd() > 0.06 ? "Active" : "Blocked",
    channel: pick(channels),
  };
});

/* ------------------------------------------------------------------ bookings */

export type BookingStatus = "Confirmed" | "Pending" | "Cancelled" | "Completed" | "On hold" | "Failed";
export type Booking = {
  ref: string;
  product: Product;
  item: string;
  city: string;
  customer: string;
  customerId: string;
  supplier: string;
  bookedOn: string;
  travelDate: string;
  guests: number;
  nights: number;
  net: number;
  markup: number;
  discount: number;
  total: number;
  status: BookingStatus;
  payment: "Paid" | "Pending" | "Refunded" | "Partial";
  channel: Channel;
  supplierRef: string;
};

export const bookings: Booking[] = Array.from({ length: 64 }, (_, i) => {
  const isHotel = rnd() > 0.42;
  const cust = pick(customers);
  const h = pick(hotelInventory);
  const a = pick(activityInventory);
  const nights = isHotel ? int(1, 7) : 0;
  const guests = int(1, 5);
  const net = isHotel ? h.rate * nights * Math.ceil(guests / 2) * 0.85 : a.price * guests * 0.8;
  const markup = net * (isHotel ? h.markup : 18) / 100;
  const discount = rnd() > 0.7 ? Math.round((net + markup) * 0.08) : 0;
  const status: BookingStatus = pick(["Confirmed", "Confirmed", "Confirmed", "Completed", "Completed", "Pending", "Cancelled", "On hold", "Failed"]);
  const m = int(7, 12);
  const d = int(1, 28);
  const tm = Math.min(12, m + int(0, 2));
  const td = tm === m ? int(d, 28) : int(1, 28);
  return {
    ref: `BG${isHotel ? "H" : "A"}${pad(240000 + i * 137, 6)}`,
    product: isHotel ? "Hotel" : "Activity",
    item: isHotel ? h.name : a.name,
    city: isHotel ? h.city : a.city,
    customer: cust.name,
    customerId: cust.id,
    supplier: isHotel ? h.supplier : a.supplier,
    bookedOn: `2026-${pad(m)}-${pad(d)}`,
    travelDate: `2026-${pad(tm)}-${pad(td)}`,
    guests,
    nights,
    net: Math.round(net),
    markup: Math.round(markup),
    discount,
    total: Math.round(net + markup - discount),
    status,
    payment: status === "Cancelled" ? "Refunded" : status === "Pending" || status === "Failed" ? "Pending" : rnd() > 0.9 ? "Partial" : "Paid",
    channel: pick(channels),
    supplierRef: `${isHotel ? "SL" : "TV"}-${int(100000, 999999)}`,
  };
});

/* ------------------------------------------------------------------ cancellations & amendments */

export type Cancellation = {
  id: string;
  ref: string;
  product: Product;
  item: string;
  customer: string;
  requested: string;
  reason: string;
  amount: number;
  fee: number;
  refund: number;
  policy: "Free cancellation" | "Partial refund" | "Non-refundable";
  supplierStatus: "Confirmed" | "Pending" | "Rejected";
  status: "Requested" | "Approved" | "Refunded" | "Rejected" | "Processing";
};

const reasons = ["Change of plans", "Medical emergency", "Flight cancelled", "Found better price", "Visa rejected", "Duplicate booking", "Weather disruption", "Supplier no-show"];

export const cancellations: Cancellation[] = bookings.slice(0, 18).map((b, i) => {
  const policy = pick(["Free cancellation", "Free cancellation", "Partial refund", "Non-refundable"] as const);
  const fee = policy === "Free cancellation" ? 0 : policy === "Partial refund" ? Math.round(b.total * 0.25) : b.total;
  return {
    id: `CXL-${5101 + i}`,
    ref: b.ref,
    product: b.product,
    item: b.item,
    customer: b.customer,
    requested: `2026-12-${pad(int(1, 18))} ${pad(int(8, 22))}:${pad(int(0, 59))}`,
    reason: pick(reasons),
    amount: b.total,
    fee,
    refund: b.total - fee,
    policy,
    supplierStatus: pick(["Confirmed", "Confirmed", "Pending", "Rejected"] as const),
    status: i < 6 ? "Requested" : pick(["Approved", "Refunded", "Refunded", "Rejected", "Processing"] as const),
  };
});

export const amendmentTypes = ["Date change", "Guest name change", "Add guest", "Room upgrade", "Board upgrade", "Time slot change", "Pickup location change", "Special request"] as const;
export type Amendment = {
  id: string;
  ref: string;
  product: Product;
  item: string;
  customer: string;
  type: (typeof amendmentTypes)[number];
  from: string;
  to: string;
  priceDiff: number;
  fee: number;
  requested: string;
  status: "Requested" | "Approved" | "Rejected" | "Processing" | "Completed";
  channel: Channel;
};

export const amendments: Amendment[] = bookings.slice(18, 34).map((b, i) => {
  const type = b.product === "Hotel"
    ? pick(["Date change", "Guest name change", "Add guest", "Room upgrade", "Board upgrade", "Special request"] as const)
    : pick(["Date change", "Guest name change", "Add guest", "Time slot change", "Pickup location change"] as const);
  const map: Record<string, [string, string]> = {
    "Date change": [b.travelDate, `2026-12-${pad(int(20, 31))}`],
    "Guest name change": ["J. Smith", "John A. Smith"],
    "Add guest": [`${b.guests} guests`, `${b.guests + 1} guests`],
    "Room upgrade": ["Deluxe King", "Junior Suite"],
    "Board upgrade": ["Room only", "Half board"],
    "Time slot change": ["09:00", "15:30"],
    "Pickup location change": ["Hotel lobby", "Marina Mall Gate 3"],
    "Special request": ["—", "Late check-out 2 pm"],
  };
  const [from, to] = map[type]!;
  const priceDiff = ["Room upgrade", "Board upgrade", "Add guest"].includes(type) ? int(40, 380) : type === "Date change" ? int(-60, 140) : 0;
  return {
    id: `AMD-${7201 + i}`,
    ref: b.ref,
    product: b.product,
    item: b.item,
    customer: b.customer,
    type,
    from,
    to,
    priceDiff,
    fee: priceDiff === 0 && type !== "Special request" ? 15 : type === "Special request" ? 0 : 25,
    requested: `2026-12-${pad(int(1, 18))} ${pad(int(8, 22))}:${pad(int(0, 59))}`,
    status: i < 4 ? "Requested" : pick(["Approved", "Completed", "Completed", "Rejected", "Processing"] as const),
    channel: b.channel,
  };
});

/* ------------------------------------------------------------------ revenue rules */

export type Markup = {
  id: string;
  name: string;
  product: Product | "All";
  scope: string;
  supplier: string;
  channel: Channel | "All";
  type: "Percentage" | "Fixed";
  value: number;
  priority: number;
  validFrom: string;
  validTo: string;
  active: boolean;
};

export const markups: Markup[] = [
  { id: "MK-01", name: "Default hotel markup", product: "Hotel", scope: "All destinations", supplier: "All", channel: "All", type: "Percentage", value: 12, priority: 10, validFrom: "2026-01-01", validTo: "2027-12-31", active: true },
  { id: "MK-02", name: "Default activity markup", product: "Activity", scope: "All destinations", supplier: "All", channel: "All", type: "Percentage", value: 18, priority: 10, validFrom: "2026-01-01", validTo: "2027-12-31", active: true },
  { id: "MK-03", name: "Dubai peak season", product: "Hotel", scope: "Dubai", supplier: "All", channel: "All", type: "Percentage", value: 16, priority: 40, validFrom: "2026-11-15", validTo: "2027-03-31", active: true },
  { id: "MK-04", name: "Mobile app incentive", product: "All", scope: "All destinations", supplier: "All", channel: "iOS", type: "Percentage", value: 9, priority: 50, validFrom: "2026-06-01", validTo: "2026-12-31", active: true },
  { id: "MK-05", name: "Desert safari flat fee", product: "Activity", scope: "Dubai", supplier: "Funtastic Tours Hub", channel: "All", type: "Fixed", value: 12, priority: 60, validFrom: "2026-01-01", validTo: "2027-06-30", active: true },
  { id: "MK-06", name: "Maldives luxury", product: "Hotel", scope: "Maldives", supplier: "StayLink XML", channel: "All", type: "Percentage", value: 20, priority: 45, validFrom: "2026-09-01", validTo: "2027-04-30", active: false },
  { id: "MK-07", name: "Call centre service fee", product: "All", scope: "All destinations", supplier: "All", channel: "Call centre", type: "Fixed", value: 8, priority: 70, validFrom: "2026-01-01", validTo: "2027-12-31", active: true },
  { id: "MK-08", name: "EuroStay margin cap", product: "Hotel", scope: "London", supplier: "EuroStay Connect", channel: "All", type: "Percentage", value: 7, priority: 55, validFrom: "2026-01-01", validTo: "2026-12-31", active: false },
];

export type Discount = {
  id: string;
  code: string;
  title: string;
  product: Product | "All";
  type: "Percentage" | "Fixed";
  value: number;
  minSpend: number;
  maxDiscount: number;
  used: number;
  limit: number;
  validFrom: string;
  validTo: string;
  audience: "Everyone" | "New customers" | "Gold+" | "App users";
  status: "Active" | "Scheduled" | "Expired" | "Inactive";
  revenue: number;
};

export const discounts: Discount[] = [
  { id: "DC-01", code: "WINTER15", title: "Winter escapes 15% off", product: "Hotel", type: "Percentage", value: 15, minSpend: 300, maxDiscount: 150, used: 842, limit: 2000, validFrom: "2026-12-01", validTo: "2027-02-28", audience: "Everyone", status: "Active", revenue: 312400 },
  { id: "DC-02", code: "FIRSTGO", title: "First booking USD 25 off", product: "All", type: "Fixed", value: 25, minSpend: 100, maxDiscount: 25, used: 1930, limit: 5000, validFrom: "2026-01-01", validTo: "2027-12-31", audience: "New customers", status: "Active", revenue: 401800 },
  { id: "DC-03", code: "SAFARI10", title: "10% off desert adventures", product: "Activity", type: "Percentage", value: 10, minSpend: 80, maxDiscount: 40, used: 611, limit: 1000, validFrom: "2026-10-01", validTo: "2027-01-31", audience: "Everyone", status: "Active", revenue: 58200 },
  { id: "DC-04", code: "APPONLY", title: "App-exclusive 8%", product: "All", type: "Percentage", value: 8, minSpend: 0, maxDiscount: 60, used: 2204, limit: 0, validFrom: "2026-06-01", validTo: "2026-12-31", audience: "App users", status: "Active", revenue: 266900 },
  { id: "DC-05", code: "GOLDNIGHT", title: "Gold members free night", product: "Hotel", type: "Fixed", value: 120, minSpend: 600, maxDiscount: 120, used: 148, limit: 500, validFrom: "2027-01-10", validTo: "2027-03-31", audience: "Gold+", status: "Scheduled", revenue: 0 },
  { id: "DC-06", code: "SUMMER20", title: "Summer sale 20%", product: "Hotel", type: "Percentage", value: 20, minSpend: 400, maxDiscount: 200, used: 3000, limit: 3000, validFrom: "2026-06-01", validTo: "2026-08-31", audience: "Everyone", status: "Expired", revenue: 588100 },
  { id: "DC-07", code: "CRUISE5", title: "USD 5 off cruises", product: "Activity", type: "Fixed", value: 5, minSpend: 40, maxDiscount: 5, used: 77, limit: 1000, validFrom: "2026-09-01", validTo: "2027-09-01", audience: "Everyone", status: "Inactive", revenue: 6100 },
];

/* ------------------------------------------------------------------ rewards */

export const rewardTiers = [
  { tier: "Explorer" as Tier, min: 0, earn: 1, perks: ["Member-only prices", "Birthday bonus 200 pts"], members: 18420, color: "bg-muted" },
  { tier: "Silver" as Tier, min: 4000, earn: 1.25, perks: ["Early check-in requests", "5% off activities"], members: 6210, color: "bg-brand-100" },
  { tier: "Gold" as Tier, min: 12000, earn: 1.5, perks: ["Free room upgrade (subject to availability)", "Priority support"], members: 1984, color: "bg-lime-200" },
  { tier: "Platinum" as Tier, min: 26000, earn: 2, perks: ["Free cancellation on all stays", "Dedicated travel concierge", "Airport lounge pass"], members: 412, color: "bg-brand" },
];

export type EarnRule = { id: string; name: string; trigger: string; points: string; active: boolean };
export const earnRules: EarnRule[] = [
  { id: "ER-1", name: "Hotel booking", trigger: "Per USD 1 spent on hotels", points: "1 pt × tier multiplier", active: true },
  { id: "ER-2", name: "Activity booking", trigger: "Per USD 1 spent on activities", points: "2 pts × tier multiplier", active: true },
  { id: "ER-3", name: "App booking bonus", trigger: "Booking made in iOS/Android app", points: "+150 pts", active: true },
  { id: "ER-4", name: "Review written", trigger: "Verified review after stay", points: "+50 pts", active: true },
  { id: "ER-5", name: "Referral", trigger: "Friend completes first booking", points: "+500 pts", active: true },
  { id: "ER-6", name: "Weekend double points", trigger: "Bookings Fri–Sun", points: "2× points", active: false },
];

export const redemptions = [
  { id: "RD-9012", customer: "Aisha Khan", reward: "USD 50 booking credit", points: 5000, date: "2026-12-17", status: "Completed" },
  { id: "RD-9011", customer: "Daniel Lee", reward: "Free desert safari", points: 9000, date: "2026-12-16", status: "Completed" },
  { id: "RD-9010", customer: "Priya Nair", reward: "Room upgrade voucher", points: 6500, date: "2026-12-15", status: "Pending" },
  { id: "RD-9009", customer: "Hamza Qureshi", reward: "USD 100 booking credit", points: 10000, date: "2026-12-14", status: "Completed" },
  { id: "RD-9008", customer: "Emma Wilson", reward: "Airport lounge pass", points: 4000, date: "2026-12-12", status: "Cancelled" },
  { id: "RD-9007", customer: "Ravi Iyer", reward: "USD 25 booking credit", points: 2500, date: "2026-12-11", status: "Completed" },
];

export const rewardsCatalog = [
  { id: "RW-1", name: "USD 25 booking credit", points: 2500, stock: "Unlimited", redeemed: 1840, active: true },
  { id: "RW-2", name: "USD 50 booking credit", points: 5000, stock: "Unlimited", redeemed: 922, active: true },
  { id: "RW-3", name: "Free desert safari", points: 9000, stock: "120 left", redeemed: 214, active: true },
  { id: "RW-4", name: "Room upgrade voucher", points: 6500, stock: "Unlimited", redeemed: 388, active: true },
  { id: "RW-5", name: "Airport lounge pass", points: 4000, stock: "40 left", redeemed: 96, active: false },
];

/* ------------------------------------------------------------------ API hub */

export type ApiConn = {
  id: string;
  name: string;
  provider: string;
  product: Product;
  protocol: "REST/JSON" | "SOAP/XML" | "GraphQL";
  env: "Production" | "Sandbox";
  endpoint: string;
  key: string;
  active: boolean;
  health: "Healthy" | "Degraded" | "Down";
  latency: number;
  success: number;
  calls24h: number;
  errors24h: number;
  rateLimit: string;
  priority: number;
  timeout: number;
  lastSync: string;
  services: { search: boolean; book: boolean; cancel: boolean; amend: boolean; content: boolean };
};

export const apiConnections: ApiConn[] = [
  { id: "API-H1", name: "StayLink Availability v4", provider: "StayLink XML", product: "Hotel", protocol: "SOAP/XML", env: "Production", endpoint: "https://api.staylink.example/v4", key: "sl_live_••••••••3f9a", active: true, health: "Healthy", latency: 412, success: 99.4, calls24h: 184220, errors24h: 1102, rateLimit: "60 req/s", priority: 1, timeout: 8, lastSync: "2 min ago", services: { search: true, book: true, cancel: true, amend: true, content: true } },
  { id: "API-H2", name: "GlobeBeds REST", provider: "GlobeBeds Network", product: "Hotel", protocol: "REST/JSON", env: "Production", endpoint: "https://rest.globebeds.example/v2", key: "gb_prod_••••••••a12c", active: true, health: "Healthy", latency: 538, success: 98.9, calls24h: 142880, errors24h: 1571, rateLimit: "40 req/s", priority: 2, timeout: 10, lastSync: "4 min ago", services: { search: true, book: true, cancel: true, amend: false, content: true } },
  { id: "API-H3", name: "RoomNest GraphQL", provider: "RoomNest Direct", product: "Hotel", protocol: "GraphQL", env: "Production", endpoint: "https://gql.roomnest.example", key: "rn_••••••••77de", active: true, health: "Degraded", latency: 1290, success: 94.1, calls24h: 61410, errors24h: 3623, rateLimit: "25 req/s", priority: 3, timeout: 12, lastSync: "9 min ago", services: { search: true, book: true, cancel: true, amend: false, content: false } },
  { id: "API-H4", name: "EuroStay Connect", provider: "EuroStay Connect", product: "Hotel", protocol: "SOAP/XML", env: "Production", endpoint: "https://xml.eurostay.example/ota", key: "es_••••••••0b44", active: false, health: "Down", latency: 0, success: 0, calls24h: 0, errors24h: 0, rateLimit: "20 req/s", priority: 5, timeout: 15, lastSync: "3 days ago", services: { search: true, book: true, cancel: true, amend: true, content: true } },
  { id: "API-H5", name: "Arabian Nights Extranet", provider: "Arabian Nights DMC", product: "Hotel", protocol: "REST/JSON", env: "Production", endpoint: "https://extranet.andmc.example/api", key: "an_••••••••c3e1", active: true, health: "Healthy", latency: 286, success: 99.8, calls24h: 22140, errors24h: 44, rateLimit: "15 req/s", priority: 4, timeout: 8, lastSync: "1 min ago", services: { search: true, book: true, cancel: true, amend: true, content: true } },
  { id: "API-H6", name: "StayLink Sandbox", provider: "StayLink XML", product: "Hotel", protocol: "SOAP/XML", env: "Sandbox", endpoint: "https://sandbox.staylink.example/v4", key: "sl_test_••••••••91b0", active: true, health: "Healthy", latency: 640, success: 97.2, calls24h: 3120, errors24h: 87, rateLimit: "5 req/s", priority: 9, timeout: 20, lastSync: "12 min ago", services: { search: true, book: true, cancel: true, amend: true, content: true } },
  { id: "API-A1", name: "TripVerse Products API", provider: "TripVerse Activities", product: "Activity", protocol: "REST/JSON", env: "Production", endpoint: "https://api.tripverse.example/v3", key: "tv_live_••••••••5d2e", active: true, health: "Healthy", latency: 322, success: 99.6, calls24h: 96410, errors24h: 386, rateLimit: "50 req/s", priority: 1, timeout: 8, lastSync: "1 min ago", services: { search: true, book: true, cancel: true, amend: true, content: true } },
  { id: "API-A2", name: "Funtastic Tours Hub", provider: "Funtastic Tours Hub", product: "Activity", protocol: "REST/JSON", env: "Production", endpoint: "https://hub.funtastic.example/api", key: "ft_••••••••e8a7", active: true, health: "Degraded", latency: 980, success: 96.3, calls24h: 41220, errors24h: 1525, rateLimit: "20 req/s", priority: 2, timeout: 10, lastSync: "6 min ago", services: { search: true, book: true, cancel: true, amend: false, content: true } },
  { id: "API-A3", name: "IslandHop Extranet Feed", provider: "IslandHop Excursions", product: "Activity", protocol: "REST/JSON", env: "Production", endpoint: "https://feed.islandhop.example", key: "ih_••••••••2c5f", active: false, health: "Down", latency: 0, success: 0, calls24h: 0, errors24h: 0, rateLimit: "10 req/s", priority: 4, timeout: 12, lastSync: "11 days ago", services: { search: true, book: false, cancel: false, amend: false, content: true } },
  { id: "API-A4", name: "Arabian Nights Tours", provider: "Arabian Nights DMC", product: "Activity", protocol: "REST/JSON", env: "Production", endpoint: "https://extranet.andmc.example/tours", key: "an_••••••••f001", active: true, health: "Healthy", latency: 301, success: 99.7, calls24h: 9830, errors24h: 29, rateLimit: "15 req/s", priority: 3, timeout: 8, lastSync: "3 min ago", services: { search: true, book: true, cancel: true, amend: true, content: true } },
];

/* ------------------------------------------------------------------ logs */

export type LogLevel = "INFO" | "WARN" | "ERROR" | "DEBUG";
export type LogEntry = {
  id: string;
  time: string;
  level: LogLevel;
  source: "API" | "Booking" | "Payment" | "Auth" | "Admin" | "Scheduler";
  service: string;
  message: string;
  status: number;
  duration: number;
  traceId: string;
  user: string;
};

const logMsgs: [LogLevel, LogEntry["source"], string, string, number][] = [
  ["INFO", "API", "StayLink XML", "HotelAvail search returned 214 results", 200],
  ["INFO", "Booking", "booking-svc", "Booking confirmed with supplier", 201],
  ["WARN", "API", "RoomNest Direct", "Response exceeded 1000 ms latency budget", 200],
  ["ERROR", "API", "Funtastic Tours Hub", "Upstream timeout after 10 s on /availability", 504],
  ["INFO", "Payment", "payment-gw", "Card payment captured", 200],
  ["ERROR", "Payment", "payment-gw", "3-D Secure challenge failed", 402],
  ["WARN", "Booking", "booking-svc", "Price changed at book step (+4.2%)", 409],
  ["INFO", "Auth", "auth-svc", "Admin signed in", 200],
  ["INFO", "Admin", "admin-portal", "Markup rule MK-03 updated", 200],
  ["DEBUG", "Scheduler", "content-sync", "Static content sync batch 14/40 complete", 200],
  ["ERROR", "API", "EuroStay Connect", "Connection refused (ECONNREFUSED)", 503],
  ["INFO", "API", "TripVerse Activities", "Product catalogue delta: 38 updated", 200],
  ["WARN", "Auth", "auth-svc", "5 failed OTP attempts for customer", 429],
  ["INFO", "Booking", "booking-svc", "Cancellation accepted by supplier", 200],
  ["INFO", "Scheduler", "cache-svc", "Hotel rates cache warmed (Dubai)", 200],
  ["ERROR", "Booking", "booking-svc", "Supplier returned SOLD_OUT at book step", 410],
];

export const logs: LogEntry[] = Array.from({ length: 90 }, (_, i) => {
  const [level, source, service, message, status] = pick(logMsgs);
  const t = 1439 - i * int(3, 9);
  const hh = Math.floor(((t % 1440) + 1440) % 1440 / 60);
  return {
    id: `LOG-${880000 + i}`,
    time: `2026-12-19 ${pad(hh)}:${pad(((t % 60) + 60) % 60)}:${pad(int(0, 59))}`,
    level,
    source,
    service,
    message,
    status,
    duration: level === "ERROR" && status === 504 ? 10000 : int(40, 1400),
    traceId: Math.floor(rnd() * 1e16).toString(16).padStart(14, "0"),
    user: source === "Admin" || source === "Auth" ? pick(["ayush@booyahgo.com", "ops.lead@booyahgo.com", "CUS-10433"]) : "system",
  };
});

/* ------------------------------------------------------------------ system health */

export const services = [
  { name: "Search API", status: "Operational", uptime: 99.98, latency: 182, version: "v4.12.0", region: "me-central-1" },
  { name: "Booking engine", status: "Operational", uptime: 99.95, latency: 240, version: "v3.8.2", region: "me-central-1" },
  { name: "Payment gateway", status: "Operational", uptime: 99.99, latency: 310, version: "v2.4.1", region: "me-central-1" },
  { name: "Supplier connectors", status: "Degraded", uptime: 99.41, latency: 690, version: "v5.1.0", region: "eu-west-1" },
  { name: "Notifications (email/SMS)", status: "Operational", uptime: 99.97, latency: 95, version: "v1.9.3", region: "me-central-1" },
  { name: "Content & images CDN", status: "Operational", uptime: 100, latency: 38, version: "edge", region: "global" },
  { name: "Rewards engine", status: "Operational", uptime: 99.93, latency: 120, version: "v1.3.0", region: "me-central-1" },
  { name: "Reporting warehouse", status: "Maintenance", uptime: 99.5, latency: 0, version: "v2.0.7", region: "eu-west-1" },
];

export const caches = [
  { key: "hotel-rates", label: "Hotel rates cache", size: "4.2 GB", entries: 1284000, hit: 91.4, ttl: "15 min" },
  { key: "activity-avail", label: "Activity availability", size: "860 MB", entries: 211400, hit: 87.9, ttl: "10 min" },
  { key: "static-content", label: "Static content (hotels, images)", size: "11.8 GB", entries: 96200, hit: 98.6, ttl: "24 h" },
  { key: "search-results", label: "Search results", size: "1.4 GB", entries: 402800, hit: 74.2, ttl: "5 min" },
  { key: "fx-rates", label: "Currency FX rates", size: "2 MB", entries: 168, hit: 99.9, ttl: "1 h" },
  { key: "sessions", label: "Customer sessions", size: "320 MB", entries: 48210, hit: 99.1, ttl: "30 min" },
];

export const queues = [
  { name: "booking-confirmations", depth: 12, consumers: 8, rate: 42 },
  { name: "supplier-cancellations", depth: 3, consumers: 4, rate: 6 },
  { name: "email-notifications", depth: 188, consumers: 6, rate: 120 },
  { name: "content-sync", depth: 2140, consumers: 2, rate: 35 },
  { name: "rewards-ledger", depth: 0, consumers: 2, rate: 18 },
];

export const incidents = [
  { id: "INC-231", title: "RoomNest latency above 1 s", severity: "Warning", started: "2026-12-19 08:42", status: "Investigating" },
  { id: "INC-230", title: "EuroStay connector disabled (supplier suspended)", severity: "Info", started: "2026-12-16 10:05", status: "Resolved" },
  { id: "INC-229", title: "Payment 3DS failures spike", severity: "Critical", started: "2026-12-12 21:14", status: "Resolved" },
];

/* ------------------------------------------------------------------ admin users */

export const permissionAreas = ["Dashboard", "Bookings", "Cancellations", "Amendments", "Inventory", "Suppliers", "API Hub", "Markups", "Discounts", "Rewards", "Customers", "Reports", "Logs", "System", "Users"] as const;

export type Role = { id: string; name: string; description: string; users: number; perms: Record<string, "none" | "view" | "edit"> };

const allPerm = (lvl: "none" | "view" | "edit") => Object.fromEntries(permissionAreas.map((a) => [a, lvl]));
export const roles: Role[] = [
  { id: "R1", name: "Super Admin", description: "Full access to every module and setting", users: 2, perms: allPerm("edit") },
  { id: "R2", name: "Operations", description: "Bookings, cancellations, amendments and itineraries", users: 7, perms: { ...allPerm("view"), Bookings: "edit", Cancellations: "edit", Amendments: "edit", Customers: "edit", Users: "none", System: "none" } },
  { id: "R3", name: "Revenue Manager", description: "Markups, discounts, rewards and reports", users: 3, perms: { ...allPerm("view"), Markups: "edit", Discounts: "edit", Rewards: "edit", Users: "none", Logs: "none" } },
  { id: "R4", name: "Supply & Contracting", description: "Suppliers, inventory and API connections", users: 4, perms: { ...allPerm("view"), Inventory: "edit", Suppliers: "edit", "API Hub": "edit", Users: "none" } },
  { id: "R5", name: "Support Agent", description: "Read-only bookings and customer lookup", users: 12, perms: { ...allPerm("none"), Dashboard: "view", Bookings: "view", Customers: "view", Cancellations: "view", Amendments: "view" } },
];

export const adminUsers = [
  { id: "U1", name: "Ayush Roy", initials: "AR", email: "ayush@booyahgo.com", role: "Super Admin", lastActive: "Now", mfa: true, status: "Active" },
  { id: "U2", name: "Nadia Karim", initials: "NK", email: "nadia@booyahgo.com", role: "Operations", lastActive: "12 min ago", mfa: true, status: "Active" },
  { id: "U3", name: "Vikram Rao", initials: "VR", email: "vikram@booyahgo.com", role: "Revenue Manager", lastActive: "1 h ago", mfa: true, status: "Active" },
  { id: "U4", name: "Hannah Cole", initials: "HC", email: "hannah@booyahgo.com", role: "Supply & Contracting", lastActive: "Yesterday", mfa: false, status: "Active" },
  { id: "U5", name: "Omar Yasin", initials: "OY", email: "omar@booyahgo.com", role: "Support Agent", lastActive: "3 days ago", mfa: true, status: "Active" },
  { id: "U6", name: "Julia Park", initials: "JP", email: "julia@booyahgo.com", role: "Operations", lastActive: "2 weeks ago", mfa: false, status: "Suspended" },
];

/* ------------------------------------------------------------------ analytics series */

export const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
export const revenueSeries = months.map((m, i) => {
  const base = 180000 + i * 14000 + Math.sin(i / 1.6) * 30000;
  const hotel = Math.round(base * 0.68);
  const activity = Math.round(base * 0.32 + (i > 9 ? 20000 : 0));
  return { m, hotel, activity, margin: Math.round((hotel + activity) * 0.142), bookings: Math.round((hotel + activity) / 310) };
});

export const dailyTraffic = Array.from({ length: 30 }, (_, i) => {
  const visits = Math.round(18000 + Math.sin(i / 3) * 3500 + i * 140 + (i % 7 === 5 ? 4200 : 0));
  return { d: `${i + 1}`, visits, searches: Math.round(visits * 0.62), bookings: Math.round(visits * 0.021 + (i % 7 === 5 ? 60 : 0)) };
});

export const funnel = [
  { stage: "Visits", value: 642000 },
  { stage: "Searches", value: 398000 },
  { stage: "Product views", value: 171000 },
  { stage: "Checkout", value: 31600 },
  { stage: "Booked", value: 13480 },
];

export const destinationRevenue = [
  { city: "Dubai", hotel: 612000, activity: 248000 },
  { city: "Maldives", hotel: 488000, activity: 42000 },
  { city: "Bali", hotel: 214000, activity: 96000 },
  { city: "Istanbul", hotel: 198000, activity: 61000 },
  { city: "Muscat", hotel: 166000, activity: 58000 },
  { city: "Bangkok", hotel: 142000, activity: 77000 },
  { city: "London", hotel: 171000, activity: 24000 },
];

export const deviceSplit = [
  { name: "Web", value: 46 },
  { name: "iOS", value: 28 },
  { name: "Android", value: 19 },
  { name: "Call centre", value: 7 },
];

export const activityCategoryRevenue = [
  { name: "Adventure", value: 182000 },
  { name: "Attractions", value: 141000 },
  { name: "Cruises", value: 98000 },
  { name: "Culture", value: 64000 },
  { name: "Water sports", value: 52000 },
  { name: "Theme parks", value: 47000 },
];
