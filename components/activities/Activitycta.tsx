import Button from "@/components/ui/Button";

export default function ActivityCTA() {
  return (
    <section
      aria-labelledby="activity-cta-heading"
      className="bg-[#173F32] px-[5%] py-16 text-center text-[#F7F6EF] sm:py-20"
    >
      <div className="mx-auto max-w-2xl">
        <h2
          id="activity-cta-heading"
          className="font-oswald text-3xl font-bold uppercase tracking-tight sm:text-4xl lg:text-5xl"
        >
          Ready to Experience Nepal?
        </h2>
        <p className="mt-4 font-sans text-base leading-relaxed text-[#E9EDE3]/90 sm:text-lg">
          Reserve your preferred dates with our local guides and let us handle
          every detail on the ground.
        </p>
        <div className="mt-8">
          <Button
            href="/booking"
            variant="primary"
            arrow
            className="border border-[#C6A76B]! bg-[#C6A76B]! text-[#173F32]! hover:bg-[#F7F6EF]!"
          >
            Book This Activity
          </Button>
        </div>
      </div>
    </section>
  );
}
