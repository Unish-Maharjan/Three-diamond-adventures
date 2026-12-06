import Activitycta from "@/components/activities/Activitycta";
import ActivityDetails from "@/components/activities/ActivityDetails";
import ActivityHero from "@/components/activities/ActivityHero";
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
      <ActivityDetails activity={activity} />
      <Activitycta activity={activity} />
    </main>
  );
}
