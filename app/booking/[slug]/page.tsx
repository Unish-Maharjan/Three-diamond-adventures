import BookingPageClient from "@/components/booking/BookingPageClient";

export default async function TrekBookingPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  return (
    <main>
      <BookingPageClient initialSlug={slug} />
    </main>
  );
}
