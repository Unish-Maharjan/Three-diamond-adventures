export interface DropdownItem {
  label: string;
  href: string;
}

export interface MegaMenuCategory {
  name: string;
  href: string;
  image: string;
  packages: DropdownItem[];
}

export interface MegaMenuGroup {
  label: string;
  href: string;
  leftHeading: string;
  rightHeading: string;
  viewAllHref: string;
  categories: MegaMenuCategory[];
}

export const leftNavGroups: MegaMenuGroup[] = [
  {
    label: "Trekking",
    href: "/trekking",
    leftHeading: "Regions",
    rightHeading: "Packages",
    viewAllHref: "/trekking",
    categories: [
      {
        name: "Everest Region Trek",
        href: "/trekking",
        image: "/home/product/product-4.webp",
        packages: [
          { label: "Everest Base Camp Trek", href: "/treks/base-camp" },
          {
            label: "Everest Three Passes Trek – 17 Days Complete High Pass",
            href: "/trekking/everest-three-passes",
          },
          {
            label: "Pikey Peak Trek: Everest Sunrise from a Hidden Gem",
            href: "/trekking/pikey-peak",
          },
          {
            label: "Everest Base Camp with Cho La Pass and Gokyo Lake Trek",
            href: "/trekking/gokyo-lakes-cho-la",
          },
        ],
      },
      {
        name: "Annapurna Region Trek",
        href: "/trekking",
        image: "/home/product/product-1.webp",
        packages: [
          { label: "Annapurna Base Camp (ABC) Sanctuary Trek", href: "/trekking/annapurna-base-camp" },
          { label: "Annapurna Circuit with Thorong La Pass Trek", href: "/trekking/annapurna-circuit" },
          { label: "Mardi Himal Ridge & Poon Hill Fast-Track", href: "/trekking/mardi-himal-ridge" },
          { label: "Nar Phu Valley & Kang La Pass Trail", href: "/trekking/nar-phu-valley" },
        ],
      },
      {
        name: "Kanchenjunga Region Trek",
        href: "/trekking",
        image: "/home/product/product-2.webp",
        packages: [
          { label: "Kanchenjunga North & South Base Camp Circuit", href: "/trekking/kanchenjunga-circuit" },
          { label: "Makalu Base Camp Alpine Wilderness Trek", href: "/trekking/makalu-base-camp" },
          { label: "Lumba Sumba Pass Trans-Himalayan Traverse", href: "/trekking/lumba-sumba" },
          { label: "Mera & Island Peak Conditioning Route", href: "/trekking/mera-island-peak" },
        ],
      },
      {
        name: "Manaslu Region Trek",
        href: "/trekking",
        image: "/home/product/product-3.webp",
        packages: [
          { label: "Manaslu Circuit & Larkya La Pass Trek", href: "/trekking/manaslu-circuit" },
          { label: "Tsum Valley Sacred Buddhist Trail", href: "/trekking/manaslu-tsum-valley" },
          { label: "Manaslu & Annapurna Combined Heritage Trek", href: "/trekking/manaslu-annapurna" },
          { label: "Rupina La Off-Route Alpine Crossing", href: "/trekking/rupina-la" },
        ],
      },
      {
        name: "Hidden Paradise – Off Beaten Trails",
        href: "/trekking",
        image: "/about/ourstory/story-2.webp",
        packages: [
          { label: "Upper Mustang Forbidden Kingdom Trail", href: "/trekking/upper-mustang" },
          { label: "Upper Dolpo & Phoksundo Lake Traverse", href: "/trekking/upper-dolpo" },
          { label: "Ruby Valley Tamang Heritage Trek", href: "/trekking/ruby-valley" },
          { label: "Api Himal & Far-West Wilderness Trail", href: "/trekking/api-himal" },
        ],
      },
    ],
  },
  {
    label: "Expedition",
    href: "/expedition",
    leftHeading: "Categories",
    rightHeading: "Expeditions",
    viewAllHref: "/expedition",
    categories: [
      {
        name: "8000m Expeditions",
        href: "/expedition#8000m-expeditions",
        image: "/home/product/product-2.webp",
        packages: [
          { label: "Mt. Everest (8,848.86m) South Col Expedition", href: "/trekking/everest-south-col" },
          { label: "Manaslu (8,163m) Autumn Summit Expedition", href: "/trekking/manaslu-summit" },
          { label: "Kanchenjunga (8,586m) High-Altitude Climb", href: "/trekking/kanchenjunga-climb" },
          { label: "Lhotse & Cho Oyu Dual 8,000m Ascent", href: "/trekking/lhotse-cho-oyu" },
        ],
      },
      {
        name: "7000m Alpine Peaks",
        href: "/expedition#7000m-alpine-peaks",
        image: "/about/ourstory/story-1.webp",
        packages: [
          { label: "Ama Dablam (6,812m) Technical Ridge Climb", href: "/trekking/ama-dablam-ridge" },
          { label: "Himlung Himal (7,126m) Expedition", href: "/trekking/himlung-himal" },
          { label: "Baruntse (7,129m) Khumbu Alpine Ascent", href: "/trekking/baruntse" },
          { label: "Putha Hiunchuli (7,246m) Dolpo Summit", href: "/trekking/putha-hiunchuli" },
        ],
      },
      {
        name: "6000m Peak Climbing",
        href: "/expedition#6000m-peak-climbing",
        image: "/home/product/product-3.webp",
        packages: [
          { label: "Island Peak (Imja Tse 6,189m) Climb", href: "/trekking/island-peak-climb" },
          { label: "Mera Peak (6,476m) High-Camp Expedition", href: "/trekking/mera-peak-climb" },
          { label: "Lobuche East (6,119m) Summit Climb", href: "/trekking/lobuche-east" },
          { label: "Chulu West (6,419m) Annapurna Ascent", href: "/trekking/chulu-west" },
        ],
      },
      {
        name: "Fast-Track Ascents",
        href: "/expedition#fast-track-ascents",
        image: "/home/product/product-1.webp",
        packages: [
          { label: "Fast-Track Everest Pre-Acclimatised Ascent", href: "/trekking/fast-track-everest" },
          { label: "Fast-Track Manaslu 24-Day Summit", href: "/trekking/fast-track-manaslu" },
          { label: "Fast-Track Ama Dablam Express Climb", href: "/trekking/fast-track-ama-dablam" },
          { label: "Bespoke Private Guide Climbing Programme", href: "/customize-trip" },
        ],
      },
    ],
  },
  {
    label: "Activities",
    href: "/activities",
    leftHeading: "Adventures",
    rightHeading: "Experiences",
    viewAllHref: "/activities",
    categories: [
      {
        name: "Rafting",
        href: "/activities",
        image: "/home/adventure/rafting.webp",
        packages: [
          { label: "Trishuli River White-Water Day Rafting", href: "/activities/trishuli-rafting" },
          { label: "Bhotekoshi Gorge Grade IV Rapid Run", href: "/activities/bhotekoshi-rafting" },
          { label: "Sun Koshi Multi-Day Himalayan Expedition", href: "/activities/sunkoshi-rafting" },
          { label: "Seti River Scenic Family Float & Camp", href: "/activities/setiriver-rafting" },
        ],
      },
      {
        name: "Bungee Jumping",
        href: "/activities",
        image: "/home/adventure/bungee-jumping.webp",
        packages: [
          { label: "Kushma Cliff Bungee & Canyon Swing (228m)", href: "/activities/kushma-bungee" },
          { label: "Bhotekoshi Last Resort Gorge Leap (160m)", href: "/activities/bhotekoshi-bungee" },
          { label: "Pokhara Hemja Tower Bungee Experience", href: "/activities/pokhara-bungee" },
          { label: "Tandem Canyon Swing & Zipline Combo", href: "/activities/tandem-canyon-swing" },
        ],
      },
      {
        name: "Paragliding",
        href: "/activities",
        image: "/home/adventure/para.webp",
        packages: [
          { label: "Sarangkot Sunrise Tandem Flight over Phewa Lake", href: "/activities/sarangkot-paragliding" },
          { label: "Extended Himalayan Ridge Thermal Soar", href: "/activities/extended-himalayan-ridge" },
          { label: "Acrobatic Annapurna Valley Tandem Flight", href: "/activities/annapurna-valley" },
          { label: "Pokhara Ultralight & Mountain Aerial Tour", href: "/activities/pokhara-ultralight" },
        ],
      },
      {
        name: "Jungle Safari",
        href: "/activities",
        image: "/home/adventure/jungle.webp",
        packages: [
          { label: "Chitwan National Park 3-Day Wildlife Safari", href: "/activities/chitwan-safari" },
          { label: "Bardia Tiger Reserve Wilderness Track", href: "/activities/bardia-wilderness" },
          { label: "Rapti River Canoeing & Birdwatching Morning", href: "/activities/rapti-river-canoeing" },
          { label: "Tharu Cultural Stay & Evening Jeep Safari", href: "/activities/tharu-cultural-stay" },
        ],
      },
    ],
  },
];

export const rightNavLinks: DropdownItem[] = [
  { label: "Contact", href: "/contact" },
];

export const usefulInfoNavLinks: DropdownItem[] = [
  { label: "Permits & Conservation Fees", href: "/permit-and-garbage-fee" },
  { label: "Travel Advisory", href: "/travel-advisory" },
  { label: "FAQ", href: "/faq" },
  { label: "Visa & Procedure", href: "/visa-and-procedure" },
];

export const aboutNavLinks: DropdownItem[] = [
  { label: "About Us", href: "/about" },
  { label: "Our Team", href: "/team" },
  { label: "Our Blogs", href: "/blogs" },
];
