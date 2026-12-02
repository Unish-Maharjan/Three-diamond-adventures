import ActivityHero from "@/components/activities/Hero";
import Activitygrid from "@/components/activities/Activitygrid";
import ActivityIntro from "@/components/activities/ActivityIntro";
import Clouds from "@/components/about/Cta";
import BunjeeDivider from "@/components/home/Bunjee-divider";
import FinalCta from "@/components/home/Final-cta";
import FeatureGrid from "@/components/activities/Featured-trips";
import AcitivityCta from "@/components/activities/Activitycta";


export default function ActivitiesPage() {
  return (
    <main className="w-full min-h-screen bg-[#F7F6EF]">
      <ActivityHero />
      <ActivityIntro />
      <FeatureGrid/>
      <BunjeeDivider/>
      <Activitygrid />
     <AcitivityCta/>
      {/* <Clouds/> */}
    </main>
  );
}
