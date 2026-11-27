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
        image: "/home/product/product-4.jpg",
        packages: [
          { label: "Everest Base Camp Trek", href: "/treks/base-camp" },
          {
            label: "Everest Three Passes Trek – 17 Days Complete High Pass",
            href: "/treks/fast-track",
          },
          {
            label: "Pikey Peak Trek: Everest Sunrise from a Hidden Gem",
            href: "/treks/peak-climbing",
          },
          {
            label: "Everest Base Camp with Cho La Pass and Gokyo Lake Trek",
            href: "/treks/8000ers",
          },
        ],
      },
      {
        name: "Annapurna Region Trek",
        href: "/trekking",
        image: "/home/product/product-1.jpg",
        packages: [
          { label: "Annapurna Base Camp (ABC) Sanctuary Trek", href: "/treks/base-camp" },
          { label: "Annapurna Circuit with Thorong La Pass Trek", href: "/treks/fast-track" },
          { label: "Mardi Himal Ridge & Poon Hill Fast-Track", href: "/treks/peak-climbing" },
          { label: "Nar Phu Valley & Kang La Pass Trail", href: "/treks" },
        ],
      },
      {
        name: "Kanchenjunga Region Trek",
        href: "/trekking",
        image: "/home/product/product-2.jpg",
        packages: [
          { label: "Kanchenjunga North & South Base Camp Circuit", href: "/treks/8000ers" },
          { label: "Makalu Base Camp Alpine Wilderness Trek", href: "/treks/base-camp" },
          { label: "Lumba Sumba Pass Trans-Himalayan Traverse", href: "/treks" },
          { label: "Mera & Island Peak Conditioning Route", href: "/treks/peak-climbing" },
        ],
      },
      {
        name: "Manaslu Region Trek",
        href: "/trekking",
        image: "/home/product/product-3.jpg",
        packages: [
          { label: "Manaslu Circuit & Larkya La Pass Trek", href: "/treks/8000ers" },
          { label: "Tsum Valley Sacred Buddhist Trail", href: "/treks" },
          { label: "Manaslu & Annapurna Combined Heritage Trek", href: "/treks/peak-climbing" },
          { label: "Rupina La Off-Route Alpine Crossing", href: "/treks" },
        ],
      },
      {
        name: "Hidden Paradise – Off Beaten Trails",
        href: "/trekking",
        image: "/about/ourstory/story-2.jfif",
        packages: [
          { label: "Upper Mustang Forbidden Kingdom Trail", href: "/treks" },
          { label: "Upper Dolpo & Phoksundo Lake Traverse", href: "/treks" },
          { label: "Ruby Valley Tamang Heritage Trek", href: "/treks/fast-track" },
          { label: "Api Himal & Far-West Wilderness Trail", href: "/treks/8000ers" },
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
        href: "/treks/8000ers",
        image: "/home/product/product-2.jpg",
        packages: [
          { label: "Mt. Everest (8,848.86m) South Col Expedition", href: "/treks/8000ers" },
          { label: "Manaslu (8,163m) Autumn Summit Expedition", href: "/treks/8000ers" },
          { label: "Kanchenjunga (8,586m) High-Altitude Climb", href: "/treks/8000ers" },
          { label: "Lhotse & Cho Oyu Dual 8,000m Ascent", href: "/treks/8000ers" },
        ],
      },
      {
        name: "7000m Alpine Peaks",
        href: "/treks/peak-climbing",
        image: "/about/ourstory/story-1.jfif",
        packages: [
          { label: "Ama Dablam (6,812m) Technical Ridge Climb", href: "/treks/peak-climbing" },
          { label: "Himlung Himal (7,126m) Expedition", href: "/treks/peak-climbing" },
          { label: "Baruntse (7,129m) Khumbu Alpine Ascent", href: "/treks/peak-climbing" },
          { label: "Putha Hiunchuli (7,246m) Dolpo Summit", href: "/treks/peak-climbing" },
        ],
      },
      {
        name: "6000m Peak Climbing",
        href: "/treks/peak-climbing",
        image: "/home/product/product-3.jpg",
        packages: [
          { label: "Island Peak (Imja Tse 6,189m) Climb", href: "/treks/peak-climbing" },
          { label: "Mera Peak (6,476m) High-Camp Expedition", href: "/treks/peak-climbing" },
          { label: "Lobuche East (6,119m) Summit Climb", href: "/treks/peak-climbing" },
          { label: "Chulu West (6,419m) Annapurna Ascent", href: "/treks/peak-climbing" },
        ],
      },
      {
        name: "Fast-Track Ascents",
        href: "/treks/fast-track",
        image: "/home/product/product-1.jpg",
        packages: [
          { label: "Fast-Track Everest Pre-Acclimatised Ascent", href: "/treks/fast-track" },
          { label: "Fast-Track Manaslu 24-Day Summit", href: "/treks/fast-track" },
          { label: "Fast-Track Ama Dablam Express Climb", href: "/treks/fast-track" },
          { label: "Bespoke Private Guide Climbing Programme", href: "/treks/fast-track" },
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
        image: "/home/adventure/rafting.jpg",
        packages: [
          { label: "Trishuli River White-Water Day Rafting", href: "/activities" },
          { label: "Bhotekoshi Gorge Grade IV Rapid Run", href: "/activities" },
          { label: "Sun Koshi Multi-Day Himalayan Expedition", href: "/activities" },
          { label: "Seti River Scenic Family Float & Camp", href: "/activities" },
        ],
      },
      {
        name: "Bungee Jumping",
        href: "/activities",
        image: "/home/adventure/bungee-jumping.jpg",
        packages: [
          { label: "Kushma Cliff Bungee & Canyon Swing (228m)", href: "/activities" },
          { label: "Bhotekoshi Last Resort Gorge Leap (160m)", href: "/activities" },
          { label: "Pokhara Hemja Tower Bungee Experience", href: "/activities" },
          { label: "Tandem Canyon Swing & Zipline Combo", href: "/activities" },
        ],
      },
      {
        name: "Paragliding",
        href: "/activities",
        image: "/home/adventure/para.jpg",
        packages: [
          { label: "Sarangkot Sunrise Tandem Flight over Phewa Lake", href: "/activities" },
          { label: "Extended Himalayan Ridge Thermal Soar", href: "/activities" },
          { label: "Acrobatic Annapurna Valley Tandem Flight", href: "/activities" },
          { label: "Pokhara Ultralight & Mountain Aerial Tour", href: "/activities" },
        ],
      },
      {
        name: "Jungle Safari",
        href: "/activities",
        image: "/home/adventure/jungle.jpg",
        packages: [
          { label: "Chitwan National Park 3-Day Wildlife Safari", href: "/activities" },
          { label: "Bardia Tiger Reserve Wilderness Track", href: "/activities" },
          { label: "Rapti River Canoeing & Birdwatching Morning", href: "/activities" },
          { label: "Tharu Cultural Stay & Evening Jeep Safari", href: "/activities" },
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
