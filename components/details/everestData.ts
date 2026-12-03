import type { TrekkingPackage } from "@/components/trekking/TrekkingPackageCard";

export interface TripFact {
  label: string;
  value: string;
}

export interface ItineraryDay {
  day: number;
  title: string;
  elevation: string;
  duration: string;
  meals: string;
  accommodation: string;
  description: string;
}

export interface GearCategory {
  title: string;
  items: string[];
}

export interface SeasonInfo {
  season: string;
  months: string;
  rating: string;
  temp: string;
  summary: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface ReviewItem {
  id: string;
  author: string;
  origin: string;
  date: string;
  rating: number;
  headline: string;
  comment: string;
}

export interface ShortItineraryDay {
  day: number;
  title: string;
  description: string;
}

export const TRIP_FACTS: TripFact[] = [
  { label: "Duration", value: "14 Days" },
  { label: "Max Elevation", value: "5,545m (Kala Patthar)" },
  { label: "Difficulty", value: "Moderate – Challenging" },
  { label: "Group Size", value: "2 – 12 Trekkers" },
  { label: "Accommodation", value: "Teahouse Lodges" },
  { label: "Meals", value: "Full Board on Trek" },
  { label: "Best Seasons", value: "Mar–May & Sep–Nov" },
  { label: "Start / End", value: "Kathmandu / Lukla" },
];

export const TRIP_AVAILABILITY = {
  durationDays: 14,
  maxTravelers: 12,
};

export const TRIP_HIGHLIGHTS: string[] = [
  "Scenic mountain flight into Lukla, the gateway to the Khumbu Himalayas.",
  "Two dedicated acclimatization days in Namche Bazaar (3,440m) and Dingboche (4,410m).",
  "Explore ancient Sherpa monasteries in Tengboche and Pangboche beneath Ama Dablam.",
  "Stand at Everest Base Camp (5,364m) beside the Khumbu Icefall.",
  "Sunrise panoramic climb up Kala Patthar (5,545m) facing Mt. Everest, Lhotse, and Nuptse.",
  "Led by licensed Sherpa guides with oximeter checks, first-aid kits, and full permit handling.",
  "Walk across iconic suspension bridges decorated with colorful prayer flags.",
  "Discover Namche Bazaar, the vibrant gateway to the Everest region.",
  "Enjoy spectacular views of Thamserku, Kongde Ri, and Ama Dablam.",
  "Experience authentic Sherpa hospitality in traditional mountain teahouses.",
  "Visit the famous Tengboche Monastery, surrounded by Himalayan peaks.",
  "Follow scenic trails through Sagarmatha National Park, a UNESCO World Heritage Site.",
  "Explore the quiet alpine landscapes of Lobuche and Gorak Shep.",
  "Witness the dramatic glacial terrain of the Khumbu Valley.",
  "Experience unforgettable Himalayan sunrises above the world's highest peaks.",
];

export const GALLERY_IMAGES = [
  {
    src: "/home/product/product-1.webp",
    alt: "Khumbu valley trail leading toward snow-capped Himalayan peaks",
  },
  {
    src: "/about/ourstory/story-1.webp",
    alt: "High-altitude prayer flags along the Everest Base Camp route",
  },
  {
    src: "/home/product/product-2.webp",
    alt: "Panoramic morning light over the Everest massif",
  },
];

export const ITINERARY_DAYS: ItineraryDay[] = [
  {
    day: 1,
    title: "Arrival in Kathmandu & Trip Briefing",
    elevation: "1,400m",
    duration: "Airport Transfer",
    meals: "Welcome Dinner",
    accommodation: "Boutique Hotel in Kathmandu",
    description:
      "Upon arrival at Tribhuvan International Airport, our team transfers you to your hotel. In the evening, meet your Sherpa expedition leader for a gear check, permit verification, and welcome dinner.",
  },
  {
    day: 2,
    title: "Fly to Lukla & Trek to Phakding",
    elevation: "2,610m",
    duration: "3–4 hrs trek",
    meals: "Breakfast, Lunch, Dinner",
    accommodation: "Teahouse Lodge",
    description:
      "Take an early morning mountain flight to Tenzing-Hillary Airport in Lukla (2,860m). After meeting your porters, follow the Dudh Koshi river valley past prayer wheels and suspension bridges to Phakding.",
  },
  {
    day: 3,
    title: "Trek from Phakding to Namche Bazaar",
    elevation: "3,440m",
    duration: "6–7 hrs trek",
    meals: "Breakfast, Lunch, Dinner",
    accommodation: "Teahouse Lodge",
    description:
      "Enter Sagarmatha National Park at Monjo, cross the iconic Hillary Suspension Bridge, and ascend steadily through pine forests for your first glimpse of Mt. Everest before arriving in Namche Bazaar.",
  },
  {
    day: 4,
    title: "Acclimatization Day in Namche Bazaar",
    elevation: "3,880m (hike)",
    duration: "3–4 hrs hike",
    meals: "Breakfast, Lunch, Dinner",
    accommodation: "Teahouse Lodge",
    description:
      "Hike up to the Everest View Hotel (3,880m) for sweeping views of Everest, Ama Dablam, and Thamserku. Visit the Sherpa Culture Museum and return to Namche to rest and hydrate.",
  },
  {
    day: 5,
    title: "Trek from Namche Bazaar to Tengboche",
    elevation: "3,860m",
    duration: "5–6 hrs trek",
    meals: "Breakfast, Lunch, Dinner",
    accommodation: "Teahouse Lodge",
    description:
      "Traverse a scenic ridge trail high above the Dudh Koshi, descend to Phunki Tenga for lunch, and climb through rhododendron forests to Tengboche Monastery, the spiritual heart of the Khumbu.",
  },
  {
    day: 6,
    title: "Trek from Tengboche to Dingboche",
    elevation: "4,410m",
    duration: "5–6 hrs trek",
    meals: "Breakfast, Lunch, Dinner",
    accommodation: "Teahouse Lodge",
    description:
      "Cross the Imja Khola river and pass Pangboche village with close-up views of Ama Dablam. The tree line gives way to alpine yak pastures as you arrive in the stone-walled fields of Dingboche.",
  },
  {
    day: 7,
    title: "Acclimatization Day in Dingboche",
    elevation: "5,083m (hike)",
    duration: "4–5 hrs hike",
    meals: "Breakfast, Lunch, Dinner",
    accommodation: "Teahouse Lodge",
    description:
      "Climb Nagarjun Hill above Dingboche for dramatic views of Makalu (8,485m), Lhotse, and Island Peak, then descend to sleep low and consolidate acclimatization.",
  },
  {
    day: 8,
    title: "Trek from Dingboche to Lobuche",
    elevation: "4,940m",
    duration: "5 hrs trek",
    meals: "Breakfast, Lunch, Dinner",
    accommodation: "Teahouse Lodge",
    description:
      "Follow the glacial moraine up to Dughla, climb past the poignant Everest Memorials at Thukla Pass, and continue along the Khumbu Glacier lateral moraine to Lobuche.",
  },
  {
    day: 9,
    title: "Trek to Gorak Shep & Everest Base Camp",
    elevation: "5,364m",
    duration: "7–8 hrs trek",
    meals: "Breakfast, Lunch, Dinner",
    accommodation: "Teahouse Lodge",
    description:
      "Walk along the rocky glacier trail to Gorak Shep (5,164m), drop your daypacks for lunch, and continue across glacial moraine to reach Everest Base Camp beneath the towering Khumbu Icefall.",
  },
  {
    day: 10,
    title: "Sunrise Climb to Kala Patthar & Descend to Pheriche",
    elevation: "5,545m",
    duration: "7–8 hrs trek",
    meals: "Breakfast, Lunch, Dinner",
    accommodation: "Teahouse Lodge",
    description:
      "Begin before dawn with headlamps to reach the summit of Kala Patthar (5,545m) for an unforgettable 360-degree sunrise over Mt. Everest, Pumori, and Nuptse, then descend to Pheriche (4,280m).",
  },
  {
    day: 11,
    title: "Trek from Pheriche to Namche Bazaar",
    elevation: "3,440m",
    duration: "6–7 hrs trek",
    meals: "Breakfast, Lunch, Dinner",
    accommodation: "Teahouse Lodge",
    description:
      "Retrace your steps down through Pangboche and Tengboche into thicker oxygen-rich pine forests, returning to Namche Bazaar for hot showers and warm bakeries.",
  },
  {
    day: 12,
    title: "Trek from Namche Bazaar to Lukla",
    elevation: "2,860m",
    duration: "6–7 hrs trek",
    meals: "Breakfast, Lunch, Dinner",
    accommodation: "Teahouse Lodge",
    description:
      "Descend steeply down to the Dudh Koshi river crossings and complete the final undulating climb back into Lukla to celebrate the trek with your Sherpa crew.",
  },
  {
    day: 13,
    title: "Fly Back to Kathmandu",
    elevation: "1,400m",
    duration: "35 min flight",
    meals: "Breakfast & Farewell Dinner",
    accommodation: "Boutique Hotel in Kathmandu",
    description:
      "Morning flight back to Kathmandu (or Manthali transfer depending on season). Enjoy a free afternoon in Thamel before a celebratory farewell dinner.",
  },
  {
    day: 14,
    title: "International Departure",
    elevation: "1,400m",
    duration: "Airport Transfer",
    meals: "Breakfast",
    accommodation: "—",
    description:
      "Private transfer to Tribhuvan International Airport three hours prior to your onward flight, or extend your stay with Chitwan or Pokhara.",
  },
];




export const SHORT_ITINERARY: ShortItineraryDay[] = [
  {
    day: 1,
    title: "Arrival in Kathmandu",
    description:
      "Arrive in Kathmandu, transfer to your hotel, and meet your trekking team for a trip briefing.",
  },
  {
    day: 2,
    title: "Fly to Lukla & Trek to Phakding",
    description:
      "Enjoy a scenic mountain flight to Lukla before trekking along the Dudh Koshi River to Phakding.",
  },
  {
    day: 3,
    title: "Trek to Namche Bazaar",
    description:
      "Cross suspension bridges and enter Sagarmatha National Park before ascending to Namche Bazaar.",
  },
  {
    day: 4,
    title: "Acclimatization in Namche",
    description:
      "Explore Namche Bazaar and hike towards Everest View Hotel for spectacular Himalayan scenery.",
  },
  {
    day: 5,
    title: "Trek to Tengboche",
    description:
      "Follow scenic mountain trails through rhododendron forests to the famous Tengboche Monastery.",
  },
  {
    day: 6,
    title: "Trek to Dingboche",
    description:
      "Pass traditional Sherpa villages and enjoy close-up views of Ama Dablam along the way.",
  },
  {
    day: 7,
    title: "Acclimatization in Dingboche",
    description:
      "Hike to Nagarjun Hill for panoramic views of Makalu, Lhotse, and the surrounding peaks.",
  },
  {
    day: 8,
    title: "Trek to Lobuche",
    description:
      "Pass the Everest Memorials at Thukla Pass and follow the Khumbu Glacier towards Lobuche.",
  },
  {
    day: 9,
    title: "Everest Base Camp",
    description:
      "Trek through Gorak Shep and across glacial terrain to reach Everest Base Camp at 5,364m.",
  },
  {
    day: 10,
    title: "Kala Patthar & Trek to Pheriche",
    description:
      "Witness a spectacular Himalayan sunrise from Kala Patthar before descending to Pheriche.",
  },
  {
    day: 11,
    title: "Return to Namche Bazaar",
    description:
      "Retrace the scenic Khumbu trails through Pangboche and Tengboche back to Namche Bazaar.",
  },
  {
    day: 12,
    title: "Trek to Lukla",
    description:
      "Descend through the Dudh Koshi Valley and return to Lukla to celebrate the completion of your trek.",
  },
  {
    day: 13,
    title: "Fly Back to Kathmandu",
    description:
      "Take a scenic flight back to Kathmandu and enjoy a relaxing afternoon in the city.",
  },
  {
    day: 14,
    title: "International Departure",
    description:
      "Transfer to Tribhuvan International Airport for your onward journey.",
  },
];

export const INCLUDED_ITEMS: string[] = [
  "All airport transfers in private air-conditioned vehicle",
  "Kathmandu – Lukla – Kathmandu round-trip domestic flights",
  "3 nights boutique hotel in Kathmandu with daily breakfast",
  "11 nights standard teahouse accommodation during the trek",
  "Full board meals (breakfast, lunch, dinner) on the trail",
  "Government-licensed, English-speaking Sherpa guide",
  "Strong, insured porters (1 porter per 2 trekkers, max 20kg)",
  "Sagarmatha National Park & Khumbu Pasang Lhamu Rural Municipality permits",
  "Daily pulse oximeter monitoring & comprehensive medical kit",
  "Three Diamond Adventures duffel bag, sleeping bag & down jacket (on loan)",
];

export const EXCLUDED_ITEMS: string[] = [
  "International airfare and Nepal tourist entry visa fee",
  "Travel & high-altitude helicopter evacuation insurance (mandatory)",
  "Lunch and dinner in Kathmandu (except welcome/farewell dinners)",
  "Hot showers, battery charging, Wi-Fi & bottled/boiled water on trail",
  "Personal trekking gear, snacks, alcoholic & soft beverages",
  "Tips and gratuities for guides and porters",
];

export const GEAR_CATEGORIES: GearCategory[] = [
  {
    title: "Clothing & Layering",
    items: [
      "Moisture-wicking merino base layers (top & bottom)",
      "Insulated down jacket (-15°C rated)",
      "GORE-TEX or waterproof windproof shell jacket & pants",
      "Fleece mid-layer & 2–3 quick-dry trekking shirts",
      "Warm beanie, sun hat, neck gaiter / Buff",
    ],
  },
  {
    title: "Footwear & Hands",
    items: [
      "Broken-in waterproof trekking boots with ankle support",
      "4–5 pairs merino wool trekking socks + liner socks",
      "Lightweight camp shoes or sandals for teahouses",
      "Thermal liner gloves + waterproof insulated outer gloves",
      "Microspikes (recommended Nov–Mar)",
    ],
  },
  {
    title: "Equipment & Packs",
    items: [
      "30–40L daypack with rain cover",
      "Duffel bag (70–90L, provided on loan for porters)",
      "4-season sleeping bag (-15°C comfort rating)",
      "Adjustable trekking poles (pair)",
      "Headlamp with spare batteries (essential for Kala Patthar)",
    ],
  },
  {
    title: "Personal & Health",
    items: [
      "2x 1L reusable insulated water bottles + purification tablets",
      "UV400 Category 3/4 glacier sunglasses",
      "SPF 50+ sunscreen & SPF lip balm",
      "Personal first-aid kit, blister plasters, Diamox (consult doctor)",
      "Power bank (10,000–20,000 mAh) & wet wipes",
    ],
  },
];

export const SEASONS_INFO: SeasonInfo[] = [
  {
    season: "Spring",
    months: "March – May",
    rating: "Peak Season",
    temp: "12°C day / -8°C night",
    summary:
      "Warming days, blooming rhododendrons below Namche, crisp morning skies, and vibrant expedition energy at Everest Base Camp.",
  },
  {
    season: "Autumn",
    months: "September – November",
    rating: "Best Visibility",
    temp: "15°C day / -10°C night",
    summary:
      "Post-monsoon clarity offers the sharpest Himalayan views, stable Lukla flight schedules, and comfortable daytime trekking temperatures.",
  },
  {
    season: "Winter",
    months: "December – February",
    rating: "Quiet Trails",
    temp: "5°C day / -18°C night",
    summary:
      "Clear blue skies and peaceful teahouses with far fewer crowds, requiring heavier cold-weather layering above 4,000m.",
  },
  {
    season: "Monsoon",
    months: "June – August",
    rating: "Lush Valleys",
    temp: "18°C day / 2°C night",
    summary:
      "Lush green valleys and wildflowers, though afternoon clouds and Lukla flight delays are more frequent.",
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: "How fit do I need to be for Everest Base Camp?",
    answer:
      "You should be comfortable hiking 5–7 hours a day on uneven rocky trails with a light daypack. Prior cardio training (stairs, incline walking, or weekend hikes) for 8–12 weeks before departure makes the trek much more enjoyable.",
  },
  {
    question: "How do you manage altitude sickness (AMS)?",
    answer:
      "Our 14-day schedule includes two dedicated acclimatization days at Namche Bazaar and Dingboche, conservative daily elevation gains above 3,000m, and twice-daily oxygen saturation checks by your Sherpa guide.",
  },
  {
    question: "What happens if Lukla flights are delayed by weather?",
    answer:
      "Lukla flights are weather-dependent. In peak seasons, some flights operate via Manthali (Ramechhap), and we arrange private transfers. We also recommend keeping 1–2 buffer days after Day 14 before your international flight.",
  },
  {
    question: "Are electricity, Wi-Fi, and hot showers available?",
    answer:
      "Yes, teahouses along the entire route offer device charging, Everest Link / lodge Wi-Fi, and hot gas or solar showers for a small local fee (NPR 300–800) paid directly in Nepalese Rupees.",
  },
];

export const REVIEWS: ReviewItem[] = [
  {
    id: "rev-1",
    author: "Daniel Mercer",
    origin: "United Kingdom",
    date: "October 2025",
    rating: 5,
    headline: "Seamless organization and incredible Sherpa care",
    comment:
      "From the early Lukla flight to sunrise on Kala Patthar, every detail was handled calmly. Our guide monitored our oxygen levels every evening and paced the climbs perfectly.",
  },
  {
    id: "rev-2",
    author: "Claire & Thomas Weber",
    origin: "Germany",
    date: "April 2025",
    rating: 5,
    headline: "Unforgettable morning above Everest Base Camp",
    comment:
      "The acclimatization hikes in Namche and Dingboche made all the difference. Teahouses were cozy and clean, and the crew felt like family by the time we walked back into Lukla.",
  },
  {
    id: "rev-3",
    author: "Kenji Takahashi",
    origin: "Japan",
    date: "November 2025",
    rating: 5,
    headline: "Crystal-clear views and zero stress",
    comment:
      "Three Diamond Adventures arranged permits, flights, and warm down gear without a hitch. Standing beside the Khumbu Icefall was a lifelong dream realized.",
  },
];

export const ROUTE_STOPS = [
  { name: "Kathmandu", alt: "1,400m", note: "Arrival & briefing" },
  { name: "Lukla", alt: "2,860m", note: "Mountain flight gateway" },
  { name: "Phakding", alt: "2,610m", note: "Dudh Koshi valley" },
  { name: "Namche Bazaar", alt: "3,440m", note: "Acclimatization hub" },
  { name: "Tengboche", alt: "3,860m", note: "Monastery & Ama Dablam views" },
  { name: "Dingboche", alt: "4,410m", note: "Second acclimatization stop" },
  { name: "Lobuche", alt: "4,940m", note: "Khumbu Glacier moraine" },
  { name: "Everest Base Camp", alt: "5,364m", note: "Khumbu Icefall" },
  { name: "Kala Patthar", alt: "5,545m", note: "Highest panoramic viewpoint" },
];

export const RELATED_TREKS: TrekkingPackage[] = [
  {
    id: "manaslu-circuit",
    title: "Manaslu Circuit & Larkya La Pass",
    location: "Gorkha, Nepal",
    category: "Himalayan Icons",
    difficulty: "Expert",
    image: "/about/ourstory/story-1.webp",
    elevation: "5,106m",
    duration: "14 Days",
    attractions: ["Larkya La Pass", "Samagaon", "Manaslu Base Camp"],
    href: "/trekking/manaslu-circuit",
  },
  {
    id: "annapurna-circuit",
    title: "Annapurna Base Camp Sanctuary",
    location: "Annapurna, Nepal",
    category: "Scenic Escapes",
    difficulty: "Intermediate",
    image: "/home/product/product-4.webp",
    elevation: "4,130m",
    duration: "11 Days",
    attractions: ["Machapuchare Base Camp", "Jhinu Hot Springs"],
    href: "/trekking/annapurna-circuit",
  },
  {
    id: "upper-mustang",
    title: "Upper Mustang Forbidden Kingdom",
    location: "Mustang, Nepal",
    category: "Sacred & Cultural",
    difficulty: "Beginner",
    image: "/home/countries/nepal.webp",
    elevation: "3,840m",
    duration: "14 Days",
    attractions: ["Lo Manthang", "Sky Caves", "Tibetan Monasteries"],
    href: "/trekking/upper-mustang",
  },
];
