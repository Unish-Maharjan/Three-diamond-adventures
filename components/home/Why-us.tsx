import { Users, Shield, Map, Star, Heart, Clock } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";

const features = [
  {
    icon: Users,
    title: "LOCAL MOUNTAIN GUIDES",
    description:
      "Explore Nepal with guides who know its trails, mountain communities, and changing conditions firsthand. Our local team brings experience, cultural knowledge, and a genuine passion for sharing the Himalayas.",
  },
  {
    icon: Shield,
    title: "YOUR SAFETY MATTERS",
    description:
      "We carefully plan our itineraries with acclimatization, weather conditions, and trail safety in mind. Our team prioritizes responsible decisions throughout your journey, including when conditions call for a change of plans.",
  },
  {
    icon: Map,
    title: "JOURNEYS THAT FIT YOU",
    description:
      "Whether you are planning your first Himalayan trek or returning for a more challenging route, we help you choose an itinerary that matches your interests, experience, schedule, and pace.",
  },
  {
    icon: Star,
    title: "THOUGHTFULLY PLANNED TREKS",
    description:
      "From trail selection and accommodation to permits and daily logistics, every detail is considered before your journey begins. We aim to make your trekking experience smooth, rewarding, and memorable.",
  },
  {
    icon: Heart,
    title: "ROOTED IN LOCAL COMMUNITIES",
    description:
      "Our journeys connect you with the people, traditions, and landscapes of Nepal. We value local knowledge, respectful travel, and opportunities to support the mountain communities that make these adventures possible.",
  },
  {
    icon: Clock,
    title: "SUPPORT THROUGHOUT",
    description:
      "From your first inquiry to the end of your trek, our team is here to help with planning, travel arrangements, permits, and coordination along the trail, so you can focus on the journey ahead.",
  },
];

export default function WhyUs() {
  return (
    <section
      aria-labelledby="why-us-heading"
      className="w-full bg-white py-16 sm:py-18 md:py-16"
    >
      <div className="mx-auto max-w-[1920px] px-[5%]">
        <SectionHeading
          id="why-us-heading"
          title="Why Choose Us"
          subtitle="Local knowledge, thoughtful planning, and a genuine connection to the mountains."
        />

        <div className="grid grid-cols-1 gap-8 sm:gap-10 md:grid-cols-2 lg:grid-cols-3 lg:gap-12 xl:gap-14">
          {features.map(({ icon: Icon, title, description }) => (
            <div
              key={title}
              className="flex flex-col items-center text-center md:items-start md:text-left"
            >
              <div className="mb-4 flex w-full items-center justify-center text-primary md:w-auto md:justify-start">
                <Icon
                  aria-hidden="true"
                  className="h-7 w-7 sm:h-8 sm:w-8"
                  strokeWidth={1.75}
                />
              </div>

              <h3 className="mb-2 w-full text-center font-oswald text-lg font-bold uppercase tracking-wider text-primary sm:mb-3 sm:text-xl md:text-left">
                {title}
              </h3>

              <p className="text-center font-sans text-sm leading-relaxed text-slate-600 sm:text-[15px] md:text-left">
                {description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
