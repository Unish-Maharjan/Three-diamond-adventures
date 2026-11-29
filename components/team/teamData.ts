export interface TeamMember {
  id: string;
  name: string;
  role: string;
  image: string;
  bio?: string;
  linkedin?: string;
  email?: string;
}

export const LEADERSHIP_TEAM: TeamMember[] = [
  {
    id: "unish-maharjan",
    name: "Unish Maharjan",
    role: "Founder & CEO",
    image: "/team/man.jpg",
    bio: "With a deep love for the Himalayas, Unish founded Three Diamond Adventures to share the beauty of Nepal with the world.",
    linkedin: "#",
    email: "mailto:info@threediamondadventures.com",
  },
  {
    id: "riya-shrestha",
    name: "Riya Shrestha",
    role: "Co-Founder & COO",
    image: "/team/women.jpg",
    bio: "Riya brings her expertise in travel management and a passion for responsible tourism to our team.",
    linkedin: "#",
    email: "mailto:info@threediamondadventures.com",
  },
  {
    id: "suman-gurung",
    name: "Suman Gurung",
    role: "Head Guide",
    image: "/team/man.jpg",
    bio: "An experienced trekker and licensed guide, Suman leads our expeditions with safety and care.",
    linkedin: "#",
    email: "mailto:info@threediamondadventures.com",
  },
];

export const GUIDES_TEAM: TeamMember[] = [
  {
    id: "mingma-sherpa",
    name: "Mingma Sherpa",
    role: "Senior Guide",
    image: "/team/man.jpg",
  },
  {
    id: "dawa-tamang",
    name: "Dawa Tamang",
    role: "Trekking Guide",
    image: "/team/man.jpg",
  },
  {
    id: "pema-sherpa",
    name: "Pema Sherpa",
    role: "Trekking Guide",
    image: "/team/man.jpg",
  },
  {
    id: "pasang-bhote",
    name: "Pasang Bhote",
    role: "Trekking Guide",
    image: "/team/man.jpg",
  },
];

export const SUPPORT_TEAM: TeamMember[] = [
  {
    id: "sanjay-thapa",
    name: "Sanjay Thapa",
    role: "Operations Manager",
    image: "/team/man.jpg",
  },
  {
    id: "anita-karki",
    name: "Anita Karki",
    role: "Travel Coordinator",
    image: "/team/women.jpg",
  },
  {
    id: "ramesh-gurung",
    name: "Ramesh Gurung",
    role: "Logistics Manager",
    image: "/team/man.jpg",
  },
  {
    id: "kamal-rai",
    name: "Kamal Rai",
    role: "Customer Support",
    image: "/team/man.jpg",
  },
];
