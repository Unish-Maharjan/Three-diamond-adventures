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


export interface DetailedItineraryDay {
  day: number;
  title: string;
  location: string;
  activities: string[];
  description: string;
  meals: string[];
  accommodation: string;
}


export interface FAQ {
  question: string;
  answer: string;
}

export const INCLUDED = [
  "Airport or bus station pickup and drop-off in Bharatpur",
  "Two nights' accommodation at a jungle lodge",
  "Daily breakfast, lunch, and dinner",
  "Ground transportation as mentioned in the itinerary",
  "Guided jeep safari inside Chitwan National Park",
  "Traditional dugout canoe ride",
  "Guided birdwatching and nature walk",
  "Experienced local naturalist or safari guide",
  "National park entry permits and conservation fees",
  "Tharu cultural experience, subject to availability",
  "Applicable government taxes and service charges"
];

export const EXCLUDED = [
  "International and domestic airfare",
  "Transportation between Kathmandu/Pokhara and Chitwan unless specified",
  "Travel and medical insurance",
  "Personal expenses, laundry, and snacks",
  "Alcoholic and additional beverages",
  "Tips and gratuities",
  "Optional activities not mentioned in the itinerary",
  "Extra accommodation or meals due to delays",
  "Emergency evacuation and rescue expenses",
  "Services not specifically mentioned under inclusions"
];


export const CHITWAN_FAQS: FAQ[] = [
  {
    question: "What is the best time to visit Chitwan National Park?",
    answer:
      "Chitwan can be visited throughout the year. October to March is generally ideal for pleasant weather and wildlife activities, while February to April offers good opportunities for wildlife spotting as vegetation becomes thinner."
  },
  {
    question: "How do I get to Chitwan from Kathmandu?",
    answer:
      "You can reach Chitwan by road or by taking a short domestic flight from Kathmandu to Bharatpur Airport. From Bharatpur, a private transfer will take you to your jungle lodge in Sauraha."
  },
  {
    question: "What wildlife can I see during the jungle safari?",
    answer:
      "Chitwan National Park is home to one-horned rhinoceroses, Bengal tigers, sloth bears, wild elephants, deer, gharial crocodiles, and numerous bird species. Wildlife sightings are never guaranteed, as animals roam freely in their natural habitat."
  },
  {
    question: "Is the Chitwan Jungle Safari suitable for beginners?",
    answer:
      "Yes! The Chitwan Jungle Safari is suitable for travelers of different ages and experience levels. Most activities involve gentle nature walks, canoe rides, and guided jeep safaris, making it an accessible wildlife adventure."
  },
  {
    question: "What activities are included in the Chitwan Jungle Safari?",
    answer:
      "The experience typically includes a traditional canoe ride, guided jeep safari, birdwatching walk, nature exploration, and opportunities to experience local Tharu culture. Exact inclusions depend on your selected package."
  },
  {
    question: "What should I pack for the jungle safari?",
    answer:
      "We recommend comfortable clothing in neutral colors, walking shoes, a hat, sunglasses, sunscreen, insect repellent, a reusable water bottle, binoculars, and a camera. Lightweight clothing is ideal for warmer months."
  },
  {
    question: "Are meals and accommodation included?",
    answer:
      "Yes, accommodation and meals can be included as specified in your selected package. Our standard three-day itinerary includes jungle lodge accommodation and meals during the stay. Please check the package inclusions before booking."
  }
];


export const DETAILED_ITINERARY: DetailedItineraryDay[] = [
  {
    day: 1,
    title: "Arrival in Chitwan & Rapti Sunset",
    location: "Kathmandu – Bharatpur – Sauraha",
    activities: [
      "Scenic drive or flight to Bharatpur",
      "Transfer and check-in at jungle lodge",
      "Tharu village and cultural introduction",
      "Evening walk along the Rapti River",
      "Sunset viewing and wildlife spotting"
    ],
    description:
      "Arrive in Chitwan via a scenic drive or short flight from Kathmandu to Bharatpur. Meet our representative and transfer to your jungle lodge. After check-in and lunch, enjoy an introduction to the local Tharu culture. In the evening, take a peaceful walk along the Rapti River, enjoying sunset views and the surrounding natural landscape.",
    meals: ["Lunch", "Dinner"],
    accommodation: "Jungle Lodge"
  },
  {
    day: 2,
    title: "Canoe Ride & Full-Day Jungle Safari",
    location: "Rapti River – Chitwan National Park",
    activities: [
      "Morning breakfast",
      "Traditional dugout canoe ride",
      "Gharial and bird watching",
      "Guided jeep safari",
      "Wildlife and forest exploration"
    ],
    description:
      "Start the day with a traditional dugout canoe ride along the river, offering opportunities to observe gharial crocodiles and colorful birdlife. Afterward, enjoy a guided jeep safari through the sal forests and open grasslands of Chitwan National Park. Explore diverse wildlife habitats with an experienced naturalist and look out for one-horned rhinoceroses, deer, wild boars, and numerous bird species.",
    meals: ["Breakfast", "Lunch", "Dinner"],
    accommodation: "Jungle Lodge"
  },
  {
    day: 3,
    title: "Birdwatching Walk & Return Journey",
    location: "Sauraha – Bharatpur – Kathmandu / Pokhara",
    activities: [
      "Early morning birdwatching walk",
      "Guided nature exploration",
      "Breakfast at the lodge",
      "Hotel checkout",
      "Return transfer to Kathmandu or Pokhara"
    ],
    description:
      "Enjoy an early morning birdwatching walk with a resident naturalist through nearby forest trails and grasslands. Discover native and migratory bird species while experiencing the peaceful atmosphere of the jungle. Return to the lodge for breakfast, check out, and transfer to Bharatpur for your return journey to Kathmandu or Pokhara.",
    meals: ["Breakfast"],
    accommodation: "Not included"
  }
];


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
    heroImage: "/images/elephant.webp",
    overviewImage: "/home/adventure/rafting.webp",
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
      { src: "/home/adventure/jungle.webp", alt: "Lush Terai jungle grasslands in Chitwan" },
      { src: "/home/adventure/rafting.webp", alt: "Quiet river channels along the Himalayan foothills" },
      { src: "/home/adventure/bungee-jumping.webp", alt: "Dramatic river gorge surrounded by forest" },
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
    overviewImage: "/images/activity-hero.webp",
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
      { src: "/images/activity-hero.webp", alt: "Paragliders soaring over Himalayan foothills" },
      { src: "/home/adventure/jungle.webp", alt: "Green forested hills of Nepal" },
      { src: "/home/adventure/rafting.webp", alt: "Mountain river valley" },
    ],
  },
  {
    slug: "trishuli-river-rafting",
    title: "Trishuli River Rafting",
    subtitle:
      "Paddle lively Himalayan rapids through river gorges, with calm stretches to take in the scenery.",
    location: "Trishuli River, Nepal",
    duration: "1 Day",
    difficulty: "Moderate",
    pricePerPerson: "$85",
    availableDates: "Year-round Â· Daily departures",
    heroImage: "/home/adventure/rafting.webp",
    overviewImage: "/home/adventure/rafting.webp",
    overview:
      "Follow the Trishuli River on a guided rafting trip suited to first-time paddlers and adventure travelers. After a safety briefing, navigate a series of exciting rapids with quieter sections for enjoying the river valley.",
    highlights: [
      "Guided rafting with an experienced river crew",
      "Safety briefing and rafting equipment provided",
      "Scenic river valley views between rapids",
    ],
    itinerary: [
      {
        day: 1,
        title: "River Briefing & Rafting",
        description:
          "Meet the river crew, prepare your equipment, and paddle a series of rapids with breaks along the river.",
        meta: "Trishuli River Â· Full day",
      },
    ],
    gallery: [
      { src: "/home/adventure/rafting.webp", alt: "Rafting on a river in Nepal" },
      { src: "/home/adventure/jungle.webp", alt: "Green river valley landscape" },
    ],
  },
  {
    slug: "bungee-jumping-nepal",
    title: "Nepal Bungee Jumping",
    subtitle:
      "Take the leap above a dramatic Himalayan river gorge with a professional adventure crew.",
    location: "Nepal",
    duration: "Half Day",
    difficulty: "Challenging",
    pricePerPerson: "$95",
    availableDates: "Year-round Â· Advance booking recommended",
    heroImage: "/home/adventure/bungee-jumping.webp",
    overviewImage: "/home/adventure/bungee-jumping.webp",
    overview:
      "Experience a supervised bungee jump at a scenic river gorge. The crew provides a detailed safety briefing and all required equipment before your jump.",
    highlights: [
      "Professional jump crew and safety briefing",
      "All required bungee equipment provided",
      "Memorable views over a Himalayan river gorge",
    ],
    itinerary: [
      {
        day: 1,
        title: "Arrival & Bungee Jump",
        description:
          "Check in with the crew, complete your safety briefing, and take your jump when cleared by the team.",
        meta: "River gorge Â· Half day",
      },
    ],
    gallery: [
      { src: "/home/adventure/bungee-jumping.webp", alt: "Bungee jump above a Nepal river gorge" },
      { src: "/home/adventure/rafting.webp", alt: "River landscape in Nepal" },
    ],
  },
];

export function getActivityBySlug(slug: string): ActivityDetail {
  return (
    ACTIVITIES_DATA.find((item) => item.slug === slug) ?? ACTIVITIES_DATA[0]
  );
}
