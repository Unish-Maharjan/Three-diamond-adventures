export interface BookingTrek {
  slug: string;
  title: string;
  region: string;
  duration: string;
  maxAltitude: string;
  difficulty: string;
  pricePerPerson: number;
  image: string;
  highlights: string[];
}

export const BOOKING_TREKS: BookingTrek[] = [
  {
    slug: "upper-mustang-trek",
    title: "Upper Mustang Trek",
    region: "Mustang Region, Nepal",
    duration: "15 Days",
    maxAltitude: "3,840m (Lo Manthang)",
    difficulty: "Moderate",
    pricePerPerson: 1650,
    image: "/home/product/product-1.jpg",
    highlights: [
      "Explore the walled medieval city of Lo Manthang",
      "Ancient sky caves, Tibetan monasteries & red cliffs",
      "Restricted Area Permit (RAP) & ACAP fully arranged",
    ],
  },
  {
    slug: "everest-base-camp",
    title: "Everest Base Camp Trek",
    region: "Khumbu Region, Nepal",
    duration: "14 Days",
    maxAltitude: "5,545m (Kala Patthar)",
    difficulty: "Moderate – Challenging",
    pricePerPerson: 1450,
    image: "/home/product/product-2.jpg",
    highlights: [
      "Scenic mountain flight into Lukla",
      "Stand at Everest Base Camp (5,364m) & Kala Patthar",
      "Licensed Sherpa guide & full permit handling",
    ],
  },
  {
    slug: "annapurna-circuit",
    title: "Annapurna Circuit Trek",
    region: "Annapurna Region, Nepal",
    duration: "16 Days",
    maxAltitude: "5,416m (Thorong La Pass)",
    difficulty: "Challenging",
    pricePerPerson: 1320,
    image: "/home/product/product-3.jpg",
    highlights: [
      "Cross the iconic Thorong La high pass",
      "Diverse landscapes from subtropical valleys to alpine desert",
      "Natural hot springs in Tatopani & Muktinath temple",
    ],
  },
  {
    slug: "manaslu-circuit",
    title: "Manaslu Circuit Trek",
    region: "Gorkha / Manaslu Region, Nepal",
    duration: "14 Days",
    maxAltitude: "5,106m (Larkya La Pass)",
    difficulty: "Challenging",
    pricePerPerson: 1390,
    image: "/home/hero/manaslu.webp",
    highlights: [
      "Remote trails circling the world's 8th highest peak",
      "Cross dramatic Larkya La Pass",
      "Restricted permit & experienced mountain crew included",
    ],
  },
  {
    slug: "langtang-valley",
    title: "Langtang Valley Trek",
    region: "Langtang Region, Nepal",
    duration: "8 Days",
    maxAltitude: "4,984m (Tserko Ri)",
    difficulty: "Easy – Moderate",
    pricePerPerson: 850,
    image: "/about/ourstory/story-2.jfif",
    highlights: [
      "Glacial valley close to Kathmandu",
      "Rich Tamang heritage & Kyanjin Gompa monastery",
      "Panoramic views of Langtang Lirung",
    ],
  },
  {
    slug: "annapurna-base-camp",
    title: "Annapurna Base Camp Trek",
    region: "Annapurna Sanctuary, Nepal",
    duration: "11 Days",
    maxAltitude: "4,130m (ABC)",
    difficulty: "Moderate",
    pricePerPerson: 1050,
    image: "/home/product/product-4.jpg",
    highlights: [
      "Walk into the heart of the Annapurna Sanctuary",
      "Sunrise over Machapuchare & Annapurna I",
      "Comfortable teahouse stays along the Modi Khola",
    ],
  },
];

export const HOTEL_TIERS = [
  { id: "standard", label: "Standard 3-Star Hotel (Kathmandu)", extra: 0 },
  { id: "boutique", label: "Boutique 4-Star Hotel Upgrade", extra: 120 },
  { id: "luxury", label: "Luxury 5-Star Hotel Upgrade", extra: 280 },
] as const;

export const BOOKING_ADDONS = [
  {
    id: "single-room",
    label: "Private Single Room Supplement",
    description: "Guaranteed private room in Kathmandu & teahouses where available",
    price: 180,
  },
  {
    id: "private-porter",
    label: "Dedicated Private Porter",
    description: "One personal porter carrying up to 20 kg throughout the trek",
    price: 240,
  },
  {
    id: "heli-return",
    label: "Helicopter Return Option (Inquiry)",
    description: "Priority quote for scenic helicopter fly-out after summit/base camp",
    price: 0,
  },
] as const;

export const INCLUDED_HIGHLIGHTS = [
  "Licensed English-speaking Sherpa / trekking guide",
  "All trekking permits, conservation fees & TIMS / RAP",
  "Airport pick-up & drop-off in private vehicle",
  "Teahouse lodge accommodation & full-board meals on trek",
  "First-aid medical kit & pulse oximeter safety checks",
  "Government taxes, guide insurance & equipment",
];
