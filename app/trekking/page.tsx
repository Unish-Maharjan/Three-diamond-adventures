import Clouds from "@/components/about/Cta";
import Detailhero from "@/components/details/Hero";
import TrekkingHero from "@/components/trekking/Hero";
import Trekkinggrid from "@/components/trekking/Trekkinggrid";

export default function TrekkingPage() {
  return (
    <main className="w-full min-h-screen bg-white">
      <TrekkingHero />
      {/* <Detailhero/> */}
      <Trekkinggrid />
     <Clouds/>
    </main>
  );
}

