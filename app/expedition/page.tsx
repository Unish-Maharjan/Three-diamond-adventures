import ExpeditionHero from "@/components/expedition/Hero";
import Expeditiongrid from "@/components/expedition/Expeditiongrid";
import Clouds from "@/components/about/Cta";
import FinalCta from "@/components/home/Final-cta";
import ImageDivider from "@/components/home/ImageDivider";
import ExpeditionIntro from "@/components/expedition/Expeditionintro";

export default function ExpeditionPage() {
  return (
    <main className="w-full min-h-screen bg-white">
      <ExpeditionHero />
      <Expeditiongrid />
      <ImageDivider className="grayscale"/>
      <ExpeditionIntro/>
      <FinalCta/>
    </main>
  );
}
