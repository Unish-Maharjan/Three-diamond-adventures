import CompanyInformation from "@/components/home/Company-information";
import FeatureGrid from "@/components/home/Featured-trips";
import Hero from "@/components/home/Hero";
import BunjeeDivider from "@/components/home/Bunjee-divider";
import Countries from "@/components/home/Countries";
import WhyUs from "@/components/home/Why-us";
import Adventures from "@/components/home/Adventure";
import Guides from "@/components/home/Guides";
import ImageDivider from "@/components/home/ImageDivider";
import FinalCta from "@/components/home/Final-cta";
import Testimonials from "@/components/home/Testimonials";
import Begineer from "@/components/home/Begineer";
import Intermediate from "@/components/home/Intermediate";
import Expert from "@/components/home/Expert";
import Selfie from "@/components/home/Selfie";
import Founder from "@/components/about/Founder";
import Clouds from "@/components/about/Cta";
import Founderhome from "@/components/home/Founder-home";

export default function Home() {
  return (
    <main className="w-full min-h-screen overflow-x-clip">
      <Hero />
      <CompanyInformation />
      <ImageDivider src={"/images/divider.png"} objectPosition="object-center"/>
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
      <ImageDivider src={"/home/divider.png"} objectPosition="object-center grayscale"/>
      {/* <Guides /> */}
     <Founderhome/>
      <Testimonials/>
      <FinalCta />
    </main>
  );
}
