export interface BlogArticle {
  slug: string;
  category: string;
  title: string;
  date: string;
  readTime: string;
  lead: string;
  coverImage: string;
  sideImageOne: string;
  sideCaptionOne: string;
  sectionOneTitle: string;
  sectionOneIntro: string;
  sectionOneBullets: string[];
  sideImageTwo: string;
  sideCaptionTwo: string;
  sectionTwoTitle: string;
  sectionTwoIntro: string;
  sectionTwoBullets: string[];
  quote: string;
  authorName: string;
  authorRole: string;
  authorImage: string;
}

export const BLOG_ARTICLES: BlogArticle[] = [
  {
    slug: "exploring-annapurna",
    category: "Trekking Guide",
    title: "Exploring the Annapurna Circuit: Pace, Passes & Perspectives",
    date: "12 Sep 2024",
    readTime: "5 min read",
    lead: "Walking the Annapurna massif is never just about crossing Thorong La Pass at 5,416m. It requires thoughtful pacing across shifting climatic zones—from terraced subtropical valleys to wind-carved Tibetan plateaus.",
    coverImage: "/about/about.webp",
    sideImageOne: "/home/product/product-1.webp",
    sideCaptionOne: "KHUMBU & ANNAPURNA RIDGES —",
    sectionOneTitle: "Match Your Pace to Shifting Altitudes",
    sectionOneIntro:
      "Start by understanding how elevation gain and valley microclimates change day by day along the trail.",
    sectionOneBullets: [
      "Build gradual elevation steps above 3,000m with an acclimatization day in Manang.",
      "Carry windproof outer shells for afternoon gusts across the Marsyangdi valley.",
      "Plan spring (March–May) for blooming rhododendrons or autumn (Oct–Nov) for crisp skies.",
      "Keep hydration steady at 3–4 liters daily to support altitude adaptation.",
      "Start Thorong La summit day before dawn to cross before midday winds.",
    ],
    sideImageTwo: "/home/countries/nepal.webp",
    sideCaptionTwo: "MORNING PRAYER FLAGS —",
    sectionTwoTitle: "Plan Beyond Gear Weight Alone",
    sectionTwoIntro:
      "True comfort on a two-week Himalayan circuit comes from balanced logistics, local teahouse culture, and experienced Sherpa guidance.",
    sectionTwoBullets: [
      "Book licensed local guides familiar with weather windows and pass conditions.",
      "Break in waterproof ankle-support boots at least four weeks before flying.",
      "Carry cash in Nepalese Rupees for hot showers, Wi-Fi, and trail bakeries.",
      "Leave one to two buffer days in Kathmandu for domestic travel flexibility.",
    ],
    quote:
      "The mountains reward patience—when you slow your stride to match the rhythm of the valley, every pass opens up.",
    authorName: "Unish Maharjan",
    authorRole: "Three Diamond Adventures • Founder & Expedition Lead",
    authorImage: "/team/man.webp",
  },
  {
    slug: "high-altitude-prep",
    category: "Expedition Prep",
    title: "How to Prepare for High-Altitude Treks in Nepal",
    date: "28 Aug 2024",
    readTime: "6 min read",
    lead: "Reaching Everest Base Camp or crossing high Himalayan passes starts months before you lace up at Lukla. Smart cardiovascular conditioning, layering, and hydration turn thin air into an unforgettable journey.",
    coverImage: "/home/product/product-3.webp",
    sideImageOne: "/home/product/product-4.webp",
    sideCaptionOne: "KHUMBU GLACIER TRAIL —",
    sectionOneTitle: "Train Endurance Before You Arrive",
    sectionOneIntro:
      "Consistent aerobic base training helps your body recover faster between consecutive six-hour trekking days.",
    sectionOneBullets: [
      "Complete 8–12 weeks of incline walking, stair climbing, and weekend hikes.",
      "Practice hiking with a 6–8 kg daypack to condition shoulders and knees.",
      "Include downhill leg strength work to protect knees on steep descents.",
      "Schedule two dedicated rest and acclimatization days above 3,400m.",
    ],
    sideImageTwo: "/home/product/product-2.webp",
    sideCaptionTwo: "HIGH CAMP SUNRISE —",
    sectionTwoTitle: "Layering & Recovery Habits",
    sectionTwoIntro:
      "Mountain temperatures swing 25°C between sunlit ridges and shaded teahouse evenings.",
    sectionTwoBullets: [
      "Use merino base layers, a breathable fleece mid-layer, and an insulated down jacket.",
      "Monitor blood oxygen saturation daily with your Sherpa guide.",
      "Prioritize warm soups, garlic broth, and carbohydrate-rich trail meals.",
      "Protect eyes with UV400 glacier sunglasses above the snow line.",
    ],
    quote:
      "Preparation removes worry—so when you stand beneath the Khumbu Icefall, all that remains is the view.",
    authorName: "Suman Gurung",
    authorRole: "Three Diamond Adventures • Head Guide",
    authorImage: "/team/man.webp",
  },
  {
    slug: "himalayan-culture",
    category: "Cultural Trail",
    title: "Cultural Gems of the Himalayas: Villages, Monasteries & Trails",
    date: "15 Jul 2024",
    readTime: "4 min read",
    lead: "Beyond towering 8,000-meter silhouettes, Nepal's trails weave through centuries-old stone villages, prayer-flag passes, and warm teahouse kitchens shaped by Sherpa, Gurung, and Tamang hospitality.",
    coverImage: "/home/countries/nepal.webp",
    sideImageOne: "/about/ourstory/story-2.webp",
    sideCaptionOne: "ANCIENT MONASTERY COURTYARD —",
    sectionOneTitle: "Respectful Trail Etiquette",
    sectionOneIntro:
      "Simple cultural gestures deepen your connection with mountain communities along every route.",
    sectionOneBullets: [
      "Always walk clockwise around mani walls, stupas, and spinning prayer wheels.",
      "Ask permission before photographing monks, ceremonies, or village elders.",
      "Dress modestly inside monasteries and remove shoes before entering prayer halls.",
      "Support local lodges and family-owned bakeries along the trail.",
    ],
    sideImageTwo: "/home/product/product-1.webp",
    sideCaptionTwo: "VALLEY TEAHouses —",
    sectionTwoTitle: "Flavors & Festivals of the High Valleys",
    sectionTwoIntro:
      "Time your journey with seasonal celebrations or savor traditional highland hospitality after long trail days.",
    sectionTwoBullets: [
      "Share butter tea and warm tsampa in high-altitude Sherpa kitchens.",
      "Experience Mani Rimdu at Tengboche Monastery in late autumn.",
      "Visit local museums in Namche Bazaar and Lo Manthang to learn regional history.",
      "Carry reusable bottles to minimize plastic waste in fragile mountain valleys.",
    ],
    quote:
      "Every pass carries a prayer flag, and every village carries a story passed down across generations.",
    authorName: "Riya Shrestha",
    authorRole: "Three Diamond Adventures • Co-Founder & COO",
    authorImage: "/team/women.webp",
  },
];

export function getBlogBySlug(slug: string): BlogArticle {
  return (
    BLOG_ARTICLES.find((post) => post.slug === slug) ?? BLOG_ARTICLES[0]
  );
}
