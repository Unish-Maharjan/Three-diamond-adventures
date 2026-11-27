import ActivityHero from "@/components/activities/Hero";
import Activitygrid from "@/components/activities/Activitygrid";
import Clouds from "@/components/about/Cta";

export default function ActivitiesPage() {
  return (
    <main className="w-full min-h-screen bg-white">
      <ActivityHero />
      <Activitygrid />
      <Clouds/>
    </main>
  );
}
