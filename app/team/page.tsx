import Clouds from "@/components/about/Cta";
import FinalCta from "@/components/home/Final-cta";
import Teamhero from "@/components/team/Hero";
import Teams from "@/components/team/Teams";

export default function team() {
  return (
    <main className="w-full min-h-screen bg-white">
      {/* <Teamhero /> */}
      <Teams />
      <FinalCta/>
    </main>
  );
}