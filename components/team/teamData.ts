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
    id: "daniel-carter",
    name: "Daniel Carter",
    role: "Founder & CEO",
    image: "/team/man.jpg",
    bio: "With a deep love for the Himalayas, Daniel founded Three Diamond Adventures to share the beauty of Nepal with the world.",
    linkedin: "#",
    email: "mailto:info@threediamondadventures.com",
  },
  {
    id: "emma-bennett",
    name: "Emma Bennett",
    role: "Co-Founder & COO",
    image: "/team/women.jpg",
    bio: "Emma brings her expertise in travel management and a passion for responsible tourism to our team.",
    linkedin: "#",
    email: "mailto:info@threediamondadventures.com",
  },
  {
    id: "oliver-hayes",
    name: "Oliver Hayes",
    role: "Head Guide",
    image: "/team/man.jpg",
    bio: "An experienced trekker and licensed guide, Oliver leads our expeditions with safety and care.",
    linkedin: "#",
    email: "mailto:info@threediamondadventures.com",
  },
];

export const GUIDES_TEAM: TeamMember[] = [
  {
    id: "liam-walker",
    name: "Liam Walker",
    role: "Senior Guide",
    image: "/team/man.jpg",
  },
  {
    id: "noah-brooks",
    name: "Noah Brooks",
    role: "Trekking Guide",
    image: "/team/man.jpg",
  },
  {
    id: "ethan-cole",
    name: "Ethan Cole",
    role: "Trekking Guide",
    image: "/team/man.jpg",
  },
  {
    id: "lucas-reed",
    name: "Lucas Reed",
    role: "Trekking Guide",
    image: "/team/man.jpg",
  },
];

export const SUPPORT_TEAM: TeamMember[] = [
  {
    id: "henry-clark",
    name: "Henry Clark",
    role: "Operations Manager",
    image: "/team/man.jpg",
  },
  {
    id: "chloe-foster",
    name: "Chloe Foster",
    role: "Travel Coordinator",
    image: "/team/women.jpg",
  },
  {
    id: "jack-turner",
    name: "Jack Turner",
    role: "Logistics Manager",
    image: "/team/man.jpg",
  },
  {
    id: "mason-grant",
    name: "Mason Grant",
    role: "Customer Support",
    image: "/team/man.jpg",
  },
];
