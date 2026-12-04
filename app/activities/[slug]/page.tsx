import ActivityCostSidebar from "@/components/activities/ActivityCostSidebar";
import ActivityCTA from "@/components/activities/Activitycta";
import ActivityGallery from "@/components/activities/ActivityGallery";
import ActivityHero from "@/components/activities/ActivityHero";
import ActivityOverview from "@/components/activities/ActivityOverview";
import ShortItinerary from "@/components/activities/ShortItinerary";
import {
  ACTIVITIES_DATA,
  getActivityBySlug,
} from "@/components/activities/activityData";

export function generateStaticParams() {
  return ACTIVITIES_DATA.map((activity) => ({ slug: activity.slug }));
}

export default async function ActivityDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const activity = getActivityBySlug(slug);

  return (
    <main className="min-h-screen w-full bg-[#F7F6EF]">
      <ActivityHero activity={activity} />

      <div className="mx-auto max-w-[1440px] px-[5%] py-14 sm:py-20">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-14">
          <div className="space-y-16 lg:col-span-8">
            <ActivityOverview activity={activity} />
            <ShortItinerary items={activity.itinerary} />
            <ActivityGallery images={activity.gallery} />
          </div>

          <ActivityCostSidebar activity={activity} />
        </div>
      </div>

      <ActivityCTA />
    </main>
  );
}
