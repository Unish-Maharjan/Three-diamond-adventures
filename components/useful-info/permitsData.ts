export interface NationalParkFee {
  destination: string;
  permit: string;
  foreign: string;
  nepali: string;
}

export interface RestrictedPermitFee {
  destination: string;
  season: string;
  fee: string;
}

export interface GarbageDeposit {
  category: string;
  deposit: string;
}

export interface ImportantNote {
  title: string;
  description: string;
}

export interface OfficialSource {
  label: string;
  href: string;
}

export const NATIONAL_PARK_FEES: NationalParkFee[] = [
  { destination: "Everest Base Camp Trek", permit: "Sagarmatha National Park", foreign: "NPR 3,000", nepali: "NPR 100" },
  { destination: "Gokyo Lakes Trek", permit: "Sagarmatha National Park", foreign: "NPR 3,000", nepali: "NPR 100" },
  { destination: "Everest Three Passes Trek", permit: "Sagarmatha National Park", foreign: "NPR 3,000", nepali: "NPR 100" },
  { destination: "Annapurna Base Camp Trek", permit: "Annapurna Conservation Area", foreign: "NPR 3,000", nepali: "NPR 100" },
  { destination: "Annapurna Circuit Trek", permit: "Annapurna Conservation Area", foreign: "NPR 3,000", nepali: "NPR 100" },
  { destination: "Mardi Himal Trek", permit: "Annapurna Conservation Area", foreign: "NPR 3,000", nepali: "NPR 100" },
  { destination: "Ghorepani–Poon Hill Trek", permit: "Annapurna Conservation Area", foreign: "NPR 3,000", nepali: "NPR 100" },
  { destination: "Langtang Valley Trek", permit: "Langtang National Park", foreign: "NPR 3,000", nepali: "NPR 100" },
  { destination: "Gosaikunda Trek", permit: "Langtang National Park", foreign: "NPR 3,000", nepali: "NPR 100" },
  { destination: "Manaslu Circuit Trek", permit: "Manaslu Conservation Area", foreign: "NPR 3,000", nepali: "NPR 100" },
  { destination: "Kanchenjunga Base Camp Trek", permit: "Kanchenjunga Conservation Area", foreign: "NPR 2,000", nepali: "NPR 100" },
  { destination: "Makalu Base Camp Trek", permit: "Makalu-Barun National Park", foreign: "NPR 3,000", nepali: "NPR 100" },
  { destination: "Rara Lake Trek", permit: "Rara National Park", foreign: "NPR 3,000", nepali: "NPR 100" },
  { destination: "Upper & Lower Dolpo Treks", permit: "Shey-Phoksundo National Park", foreign: "NPR 3,000", nepali: "NPR 100" },
];

export const RESTRICTED_AREA_FEES: RestrictedPermitFee[] = [
  { destination: "Upper Mustang Trek", season: "All year", fee: "USD 500 for the first 10 days + USD 50 per additional day" },
  { destination: "Manaslu Circuit Trek", season: "September–November", fee: "USD 100 per person per week + USD 15 per additional day" },
  { destination: "Manaslu Circuit Trek", season: "December–August", fee: "USD 75 per person per week + USD 10 per additional day" },
  { destination: "Tsum Valley Trek", season: "September–November", fee: "USD 40 per person per week + USD 7 per additional day" },
  { destination: "Tsum Valley Trek", season: "December–August", fee: "USD 30 per person per week + USD 7 per additional day" },
  { destination: "Nar Phu Valley Trek", season: "September–November", fee: "USD 100 per person per week + USD 15 per additional day" },
  { destination: "Nar Phu Valley Trek", season: "December–August", fee: "USD 75 per person per week + USD 15 per additional day" },
  { destination: "Upper Dolpo Trek", season: "All year", fee: "USD 500 for the first 10 days + USD 50 per additional day" },
  { destination: "Lower Dolpo Trek", season: "All year", fee: "USD 20 per person per week + USD 5 per additional day" },
];

export const TIMS_ROUTES: string[] = [
  "Everest Base Camp, Gokyo Lakes and Three Passes",
  "Annapurna Circuit, Mardi Himal and Poon Hill–ABC",
  "Langtang Valley and Tamang Heritage",
  "Manaslu Circuit and Tsum Valley",
  "Kanchenjunga and Makalu Base Camp",
  "Upper Mustang, Upper Dolpo and Lower Dolpo",
  "Helambu, Gosaikunda and Panch Pokhari",
];

export const GARBAGE_DEPOSITS: GarbageDeposit[] = [
  { category: "Mount Everest", deposit: "USD 4,000" },
  { category: "Other mountains above 8,001 m", deposit: "USD 3,000" },
  { category: "Mountains between 7,001–8,000 m and Ama Dablam", deposit: "USD 2,000" },
  { category: "Mountains between 6,501–7,000 m", deposit: "USD 1,000" },
  { category: "Mountains below 6,500 m", deposit: "USD 500" },
];

export const IMPORTANT_NOTES: ImportantNote[] = [
  {
    title: "Permit requirements vary by route",
    description:
      "Some treks require only a national park or conservation area entry permit, while restricted destinations require additional permits.",
  },
  {
    title: "Carry your permits",
    description:
      "Keep your permits and identification documents with you throughout the trek, as checkpoints may request them.",
  },
  {
    title: "Restricted-area regulations",
    description:
      "Special permits must be arranged through an authorized, government-registered trekking agency.",
  },
  {
    title: "Additional charges",
    description:
      "Local entry fees, applicable TIMS charges, and other route-specific permits may be required depending on your itinerary.",
  },
  {
    title: "Fee updates",
    description:
      "Government authorities may revise permit fees and regulations. Always confirm the latest rates before departure.",
  },
];

export const OFFICIAL_SOURCES: OfficialSource[] = [
  { label: "Nepal Tourism Board – Park Entry Fees", href: "https://ntb.gov.np" },
  { label: "NTNC – Conservation Area E-Permit", href: "https://ntnc.org.np" },
  { label: "Department of Immigration – Trekking Route and Permit Fees", href: "https://www.immigration.gov.np" },
  { label: "Nepal Tourism Board – TIMS Card", href: "https://ntb.gov.np" },
  { label: "Department of Tourism – Mountaineering Fees and Garbage Deposit", href: "https://www.tourismdepartment.gov.np" },
];
