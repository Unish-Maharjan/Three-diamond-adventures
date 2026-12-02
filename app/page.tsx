import dynamic from "next/dynamic";
import CompanyInformation from "@/components/home/Company-information";
import Hero from "@/components/home/Hero";
import Countries from "@/components/home/Countries";
import WhyUs from "@/components/home/Why-us";
import ImageDivider from "@/components/home/ImageDivider";
import FinalCta from "@/components/home/Final-cta";
import Begineer from "@/components/home/Begineer";
import Intermediate from "@/components/home/Intermediate";
import Expert from "@/components/home/Expert";
import Founderhome from "@/components/home/Founder-home";

const Clouds = dynamic(() => import("@/components/about/Cta"));
const Testimonials = dynamic(() => import("@/components/home/Testimonials"));

export default function Home() {
  return (
    <main className="w-full min-h-screen overflow-x-clip">
      <Hero />
      <CompanyInformation />
      <ImageDivider src={"/images/divider.webp"} objectPosition="object-center"/>
      {/* <FeatureGrid /> */}
      <Begineer/>
      <Intermediate/>
      <Expert/>
      <Clouds/>
      {/* <ImageDivider/> */}
      <Countries />
      <WhyUs />
      {/* <Selfie/> */}
      {/* <BunjeeDivider /> */}
      {/* <Adventures/> */}
      <ImageDivider src={"/home/divider.webp"} objectPosition="object-center grayscale"/>
      {/* <Guides /> */}
     <Founderhome/>
      <Testimonials/>
      <FinalCta />
    </main>
  );
}
