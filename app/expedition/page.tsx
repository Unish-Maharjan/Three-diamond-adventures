import ExpeditionHero from "@/components/expedition/Hero";
import Expeditiongrid from "@/components/expedition/Expeditiongrid";
import Clouds from "@/components/about/Cta";
import FinalCta from "@/components/home/Final-cta";

export default function ExpeditionPage() {
  return (
    <main className="w-full min-h-screen bg-white">
      <ExpeditionHero />
      <Expeditiongrid />
      <FinalCta/>
    </main>
  );
}
