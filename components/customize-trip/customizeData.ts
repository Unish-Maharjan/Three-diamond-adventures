export interface TripFormData {
  travelType: string;
  groupSize: string;
  flexibility: string;
  startDate: string;
  duration: string;
  destination: string;
  accommodation: string;
  budget: string;
  fullName: string;
  email: string;
  phone: string;
  country: string;
  notes: string;
}

export const INITIAL_TRIP_DATA: TripFormData = {
  travelType: "Group",
  groupSize: "2 Persons",
  flexibility: "Flexible (±1 week)",
  startDate: "",
  duration: "12–16 Days",
  destination: "Everest Region",
  accommodation: "Standard Teahouses",
  budget: "$1,500 – $2,500",
  fullName: "",
  email: "",
  phone: "",
  country: "",
  notes: "",
};

export const STEPS = [
  { id: "travelers", label: "Travelers" },
  { id: "dates", label: "Dates" },
  { id: "destination", label: "Destination" },
  { id: "accommodation", label: "Accommodation" },
  { id: "budget", label: "Budget" },
  { id: "contact", label: "Contact" },
] as const;

export const TRAVEL_TYPES = [
  { label: "Solo", desc: "Private 1-on-1 Sherpa guide & flexible pace" },
  { label: "Group", desc: "Friends, family, or private team departure" },
  { label: "Not Sure", desc: "Open to joining a small scheduled group" },
];

export const GROUP_SIZES = [
  "2 Persons",
  "3 Persons",
  "4 Persons",
  "5 Persons",
  "6 Persons",
  "7–8 Persons",
  "9–12 Persons",
  "12+ Persons",
];

export const DATE_FLEXIBILITY = [
  "Exact Dates",
  "Flexible (±1 week)",
  "Flexible (±1 month)",
  "Just Exploring",
];

export const DURATION_OPTIONS = [
  "5–8 Days",
  "9–11 Days",
  "12–16 Days",
  "17–24 Days",
  "25+ Days",
];

export const DESTINATIONS = [
  {
    name: "Everest Region",
    subtitle: "EBC, Gokyo Lakes & Three Passes",
    image: "/home/product/product-4.webp",
  },
  {
    name: "Annapurna Region",
    subtitle: "ABC Sanctuary, Circuit & Mardi Himal",
    image: "/home/product/product-1.webp",
  },
  {
    name: "Manaslu & Tsum",
    subtitle: "Larkya La Pass & Sacred Valleys",
    image: "/about/ourstory/story-1.webp",
  },
  {
    name: "Upper Mustang",
    subtitle: "Lo Manthang & Forbidden Kingdom",
    image: "/home/countries/nepal.webp",
  },
  {
    name: "High-Altitude Peaks",
    subtitle: "6000m–8000m Summit Expeditions",
    image: "/home/product/product-2.webp",
  },
  {
    name: "Adventure Activities",
    subtitle: "Paragliding, Rafting, Bungee & Safari",
    image: "/home/adventure/para.jpg",
  },
];

export const ACCOMMODATIONS = [
  {
    name: "Standard Teahouses",
    desc: "Authentic family-run mountain lodges with warm dining halls.",
  },
  {
    name: "Luxury Mountain Lodges",
    desc: "Upgraded heated rooms, en-suite baths & boutique Kathmandu stays.",
  },
  {
    name: "Expedition Tent Camps",
    desc: "Full base camp tented setup with private dining & mess crew.",
  },
  {
    name: "Mixed Comfort",
    desc: "Luxury lodges where available, teahouses in high-altitude villages.",
  },
];

export const BUDGET_TIERS = [
  {
    range: "$1,000 – $1,500",
    tier: "Essential",
    desc: "Core permits, licensed Sherpa guide, lodges & trail meals.",
  },
  {
    range: "$1,500 – $2,500",
    tier: "Comfort",
    desc: "Domestic flights, boutique Kathmandu hotel & full porter support.",
  },
  {
    range: "$2,500 – $4,000",
    tier: "Premium",
    desc: "Upgraded lodges, private transfers & flexible acclimatization.",
  },
  {
    range: "$4,000+",
    tier: "Bespoke Luxury",
    desc: "Helicopter options, luxury lodges & dedicated expedition crew.",
  },
];
