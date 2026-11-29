import CloudBridge from "@/components/about/CloudBridge";
import Clouds from "@/components/about/Cta";
import Founder from "@/components/about/Founder";
import Hero from "@/components/about/Hero";
import Intro from "@/components/about/Intro";
import OurVision from "@/components/about/Our-vision";
import Story from "@/components/about/Story";
import FinalCta from "@/components/home/Final-cta";
import Guides from "@/components/home/Guides";
import Testimonials from "@/components/home/Testimonials";

export default function AboutPage() {
  return (
    <main className="w-full min-h-screen overflow-x-clip bg-white">
      <Hero />
      <CloudBridge />
      <Intro />
      <Story />
      <OurVision />
      <Guides/>
      {/* <Founder /> */}
      <Testimonials />
      <FinalCta/>
      {/* <Clouds /> */}
    </main>
  );
}
