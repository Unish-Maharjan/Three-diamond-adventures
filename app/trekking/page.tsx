import Clouds from "@/components/about/Cta";
import Detailhero from "@/components/details/Hero";
import FinalCta from "@/components/home/Final-cta";
import Selfie from "@/components/home/Selfie";
import TrekkingHero from "@/components/trekking/Hero";
import Trekkinggrid from "@/components/trekking/Trekkinggrid";
import TrekkingIntro from "@/components/trekking/TrekkingIntro";

export default function TrekkingPage() {
  return (
    <main className="w-full min-h-screen bg-white">
      <TrekkingHero />
      {/* <Detailhero/> */}
      <Trekkinggrid />
     <Clouds/>
      <TrekkingIntro/>
    <FinalCta />
      {/* <Selfie/> */}
    </main>
  );
}

