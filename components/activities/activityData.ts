export interface ActivityItineraryItem {
  day: number;
  title: string;
  description: string;
  meta: string;
}

export interface ActivityDetail {
  slug: string;
  title: string;
  subtitle: string;
  location: string;
  duration: string;
  difficulty: string;
  pricePerPerson: string;
  availableDates: string;
  heroImage: string;
  overviewImage: string;
  overview: string;
  highlights: string[];
  itinerary: ActivityItineraryItem[];
  gallery: { src: string; alt: string }[];
}

export const ACTIVITIES_DATA: ActivityDetail[] = [
  {
    slug: "chitwan-safari",
    title: "Chitwan Wildlife Safari",
    subtitle:
      "Track one-horned rhinos, canoe quiet jungle rivers, and experience Tharu hospitality in Nepal's premier lowland reserve.",
    location: "Chitwan, Nepal",
    duration: "3 Days",
    difficulty: "Easy",
    pricePerPerson: "$320",
    availableDates: "Year-round · Daily departures",
    heroImage: "/home/adventure/jungle.jpg",
    overviewImage: "/home/adventure/rafting.jpg",
    overview:
      "Set in the lush subtropical floodplains of southern Nepal, Chitwan National Park offers an intimate look at Himalayan wildlife away from high-altitude trails. Guided by experienced local naturalists, you will explore sal forests, tall elephant-grass meadows, and calm river channels.",
    highlights: [
      "Guided 4x4 jeep safari through Chitwan's core rhino and tiger habitat",
      "Sunrise dugout canoe glide along the Rapti River",
      "Evening Tharu cultural program and riverside lodge stay",
    ],
    itinerary: [
      {
        day: 1,
        title: "Arrival in Chitwan & Rapti Sunset",
        description:
          "Scenic drive or short flight from Kathmandu to Bharatpur, transfer to your jungle lodge, and an evening walk along the Rapti riverbank.",
        meta: "150m · 5–6 hrs travel",
      },
      {
        day: 2,
        title: "Canoe Ride & Full-Day Jungle Safari",
        description:
          "Morning dugout canoe trip to spot gharials and kingfishers, followed by a guided jeep safari deep into grasslands and sal forest.",
        meta: "150m · Full day",
      },
      {
        day: 3,
        title: "Birdwatching Walk & Return",
        description:
          "Early morning nature walk with our resident naturalist before breakfast and your return journey to Kathmandu or Pokhara.",
        meta: "150m · Half day",
      },
    ],
    gallery: [
      { src: "/home/adventure/jungle.jpg", alt: "Lush Terai jungle grasslands in Chitwan" },
      { src: "/home/adventure/rafting.jpg", alt: "Quiet river channels along the Himalayan foothills" },
      { src: "/home/adventure/para.jpg", alt: "Aerial view of green Nepalese valleys" },
      { src: "/home/adventure/bungee-jumping.jpg", alt: "Dramatic river gorge surrounded by forest" },
    ],
  },
  {
    slug: "sarangkot-paragliding",
    title: "Sarangkot Tandem Paragliding",
    subtitle:
      "Soar above Phewa Lake with panoramic views of the Annapurna massif and Machapuchare.",
    location: "Pokhara, Nepal",
    duration: "45 Mins",
    difficulty: "Easy",
    pricePerPerson: "$110",
    availableDates: "Sep – Jun · Morning & afternoon flights",
    heroImage: "/home/adventure/para.jpg",
    overviewImage: "/images/activity-hero.png",
    overview:
      "Launch from the forested ridge of Sarangkot and glide effortlessly over terraced hillsides, traditional villages, and the shimmering waters of Phewa Lake with a certified tandem pilot.",
    highlights: [
      "Certified tandem pilot with full safety briefing and equipment",
      "Unobstructed aerial views of Annapurna South and Machapuchare",
      "Smooth lakeside landing near Pokhara's Lakeside district",
    ],
    itinerary: [
      {
        day: 1,
        title: "Hotel Pickup & Drive to Sarangkot",
        description:
          "Meet your pilot in Lakeside and take a scenic 30-minute drive up to the Sarangkot takeoff ridge.",
        meta: "1,600m · 30 mins",
      },
      {
        day: 2,
        title: "Tandem Flight Over Phewa Lake",
        description:
          "Take off into gentle mountain thermals and soar above the Pokhara valley with optional photos and video.",
        meta: "1,600m · 30–45 mins",
      },
      {
        day: 3,
        title: "Lakeside Landing & Drop-off",
        description:
          "Touch down softly beside Phewa Lake and transfer back to your hotel.",
        meta: "820m · 30 mins",
      },
    ],
    gallery: [
      { src: "/home/adventure/para.jpg", alt: "Tandem paragliding above Pokhara valley" },
      { src: "/images/activity-hero.png", alt: "Paragliders soaring over Himalayan foothills" },
      { src: "/home/adventure/jungle.jpg", alt: "Green forested hills of Nepal" },
      { src: "/home/adventure/rafting.jpg", alt: "Mountain river valley" },
    ],
  },
];

export function getActivityBySlug(slug: string): ActivityDetail {
  return (
    ACTIVITIES_DATA.find((item) => item.slug === slug) ?? ACTIVITIES_DATA[0]
  );
}
